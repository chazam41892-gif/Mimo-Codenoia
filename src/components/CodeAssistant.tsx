import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Brain, Send, Bot, Loader2, Copy } from 'lucide-react';

export default function CodeAssistant({ code, context, language, difficulty }: { code: string, context: string, language: string, difficulty: string }) {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

  const askAssistant = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const prompt = `Language: ${language}\nDifficulty: ${difficulty}\nContext: ${context}\n\nCode to analyze:\n${code}\n\nINSTRUCTION: Please explain the provided code snippet first, then address the specific question or issue: ${input}. IMPORTANT: Format any code snippets within your explanations using markdown code blocks (triple backticks) with the correct language identifier for syntax highlighting.`;
      const res = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt
      });
      setResponse(res.text || "No response provided.");
    } catch (e) {
      setResponse("Error analyzing code: " + e);
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(response);
  };

  return (
    <div className="mt-6 border-t border-indigo-500/20 pt-6">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="w-5 h-5 text-indigo-400" />
        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Code Assistant</h3>
      </div>
      
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {['Explain this code', 'What is this error?', 'Suggest a fix'].map((q) => (
            <button
              key={q}
              onClick={() => setInput(q)}
              className="text-[9px] bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-2 py-1 rounded border border-zinc-700 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about the code..."
          className="w-full text-xs bg-zinc-900 border border-zinc-700 rounded-xl p-3 outline-none text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50"
          rows={3}
        />
        
        <button 
          onClick={askAssistant}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-xl text-xs font-bold uppercase transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          Ask Assistant
        </button>

        {response && (
          <div className="relative mt-4 p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
            <button 
              onClick={copyResponse}
              className="absolute top-2 right-2 p-1 text-zinc-500 hover:text-zinc-300 transition-colors"
              title="Copy response"
            >
              <Copy className="w-4 h-4" />
            </button>
            <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap pr-6">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}
