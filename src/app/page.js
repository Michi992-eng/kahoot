import { supabaseClient } from "@/lib/supabase-client";
import Link from "next/link";

const Page = async () => {
  const supabase = supabaseClient();

  const response = await supabase.from("quiz").select("*");
  const quiz = response.data || [];

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-100 p-4 sm:p-8 md:p-12 font-sans antialiased relative overflow-hidden selection:bg-pink-500 selection:text-white">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-pink-600/15 via-purple-600/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-rose-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto space-y-10 relative z-10">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-medium mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
              Interactive Platform
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Quiz Hub
            </h1>
            <p className="text-sm text-slate-400 max-w-md">
              Select a quiz to play, create a new one, or manage your account.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-slate-200 text-xs font-semibold transition-all shadow-sm hover:border-slate-600 active:scale-95"
            >
              Log in / Sign up
            </Link>
            <Link
              href="/create-quiz"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-xs font-semibold transition-all shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 active:scale-95 flex items-center gap-1.5"
            >
              <span className="text-base leading-none">+</span> Create Quiz
            </Link>
          </div>
        </header>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <span>Available Quizzes</span>
              <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-pink-400 text-[11px]">
                {quiz.length}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {quiz.map((item) => {
              return (
                <div
                  key={item.id}
                  className="group relative rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-slate-800 hover:border-pink-500/40 p-6 shadow-xl hover:shadow-2xl hover:shadow-pink-500/5 transition-all duration-300 flex flex-col justify-between gap-6 backdrop-blur-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-700/50 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        Quiz #{item.id}
                      </span>
                      <div className="h-2 w-2 rounded-full bg-pink-500/40 group-hover:bg-pink-500 transition-colors" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-100 tracking-tight leading-snug group-hover:text-pink-400 transition-colors line-clamp-2">
                      {item.name}
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80">
                    <Link
                      href={`/get-quiz/${item.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 group-hover:bg-pink-500 text-slate-200 group-hover:text-white font-semibold text-xs transition-all duration-200 shadow-sm active:scale-[0.98]"
                    >
                      <span>Play Quiz</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {quiz.length === 0 && (
            <div className="text-center py-20 rounded-3xl bg-slate-900/50 border border-slate-800/80 space-y-4 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-slate-400 text-xl">
                🧩
              </div>
              <div className="space-y-1">
                <p className="text-slate-300 text-sm font-medium">No quizzes available yet</p>
                <p className="text-slate-500 text-xs">Be the first to build a quiz for the community!</p>
              </div>
              <div>
                <Link
                  href="/create-quiz"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-400 hover:text-pink-300 hover:underline pt-2"
                >
                  Create the first quiz &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;