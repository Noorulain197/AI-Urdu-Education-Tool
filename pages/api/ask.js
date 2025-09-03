export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { question, makeQuiz } = req.body || {};
  if (!process.env.OPENAI_API_KEY)
    return res.status(500).json({ error: "Missing OPENAI_API_KEY" });
  if (!question || question.trim().length === 0)
    return res.status(400).json({ error: "Question required" });

  const systemPrompt = `
You are an education assistant for Pakistani students.  
Always respond ONLY in valid JSON like this:
{
  "english": "English explanation here...",
  "urdu": "اردو میں وضاحت یہاں...",
  "quiz": [
    { "q": "Question text", "options": ["A", "B", "C", "D"], "answer": "A" }
  ]
}

Rules:
- Always give both "english" and "urdu".
- If makeQuiz = true, include 3 MCQs in "quiz". If false, quiz can be empty [].
- Do NOT include any extra text outside JSON.
`;

  const userPrompt = JSON.stringify({ question, makeQuiz: !!makeQuiz });

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.3,
      }),
    });

    if (!r.ok) {
      const err = await r.text();
      return res.status(500).json({ error: "OpenAI error", details: err });
    }

    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content || "";

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      parsed = { english: text, urdu: "ترجمہ دستیاب نہیں", quiz: [] };
    }

    return res.status(200).json({ answer: parsed });
  } catch (e) {
    return res.status(500).json({ error: e?.message || "Unknown error" });
  }
}
