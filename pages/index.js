import { useState } from "react";
import axios from "axios";
import Header from ".././components/Header";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [makeQuiz, setMakeQuiz] = useState(true);

  const ask = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAnswer("");
    try {
      const { data } = await axios.post("/api/ask", { question, makeQuiz });
      setAnswer(data.answer);
    } catch (err) {
      setAnswer(err?.response?.data?.error || "Request failed");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex flex-col">
    <Header />

    <main className="flex-1 max-w-5xl mx-auto px-4 py-10 w-full">
      <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-indigo-700 mb-6">
          Ask anything in Urdu or English ✨
        </h2>

        {/* Input Section */}
        <form onSubmit={ask} className="space-y-6">
          <textarea
            className="w-full border rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-400 min-h-[160px]"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="مثال: Photosynthesis kya hai? / What is photosynthesis?"
          />

          {/* Options + Submit */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={makeQuiz}
                onChange={(e) => setMakeQuiz(e.target.checked)}
              />
              Generate 3 MCQs
            </label>

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-md hover:shadow-lg transition disabled:opacity-50"
            >
              {loading ? "Thinking…" : "Ask AI"}
            </button>
          </div>
        </form>

        {/* Answer Section */}
        <div className="mt-10">
          {answer && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* English Answer */}
              <article className="prose max-w-none prose-p:my-2">
                <h3 className="text-lg font-semibold text-indigo-600 mb-2">
                  English Answer
                </h3>
                <pre className="whitespace-pre-wrap break-words bg-white/80 backdrop-blur p-6 rounded-2xl text-base leading-relaxed text-gray-800 shadow-inner">
                  {answer.english}
                </pre>
              </article>

              {/* Urdu Answer */}
              <article className="prose max-w-none prose-p:my-2 text-right">
                <h3 className="text-lg font-semibold text-indigo-600 mb-2">
                  اردو جواب
                </h3>
                <pre className="whitespace-pre-wrap break-words bg-white/80 backdrop-blur p-6 rounded-2xl text-base leading-relaxed text-gray-800 shadow-inner">
                  {answer.urdu}
                </pre>
              </article>
            </div>
          )}
        </div>
      </div>

      {/* Tip */}
      {/* <p className="text-xs text-gray-600 text-center mt-6">
        💡 Tip: Add your OpenAI API key in <code>.env.local</code> as{" "}
        <code>OPENAI_API_KEY</code>.
      </p> */}
    </main>

    {/* Footer */}
    <footer className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-6">
      <div className="max-w-5xl mx-auto text-center px-4">
        <p className="text-sm md:text-base font-medium">
          📚 Built with Next.js + TailwindCSS | Powered by OpenAI  
        </p>
        <p className="text-xs mt-2 opacity-80">
          Made with ❤️ for students of Pakistan 🇵🇰 — Learn. Grow. Lead.
        </p>
      </div>
    </footer>
  </div>
);


}
