"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
// import { Button } from "@/components/ui/button";
import { createClient } from "@supabase/supabase-js";

export default function GetQuizPage() {
  const [quizzes, setQuizzes] = useState([]);
  const supabase = createClient(
    'https://zjaxbjqhdqefpmspffkz.supabase.co',
    'sb_publishable_nSul5urq6uWR2xOQDmS8vw_GDu2-ZVR'
  );

  useEffect(() => {
    async function fetchQuizzes() {
      const { data } = await supabase
        .from("quiz")
        .select("*")
        .order("created_at", { ascending: false });

      setQuizzes(data || []);
    }
    fetchQuizzes();
  }, [supabase]);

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
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-black bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text ">
              All Quizzes
            </h1>
            <p className="text-sm text-slate-400 max-w-md">
              Browse available community quizzes or create a new one to test your knowledge.
            </p>
          </div>

          <div className="flex items-center gap-3">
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
                {quizzes.length}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {quizzes.map((quiz) => (
              <Link key={quiz.id} href={`/get-quiz/${quiz.id}`} className="block group">
                <div className="h-full rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-slate-800 hover:border-pink-500/40 p-6 shadow-xl hover:shadow-2xl hover:shadow-pink-500/5 transition-all duration-300 flex flex-col justify-between gap-6 backdrop-blur-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-700/50 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        Quiz #{quiz.id}
                      </span>
                      <div className="h-2 w-2 rounded-full bg-pink-500/40 group-hover:bg-pink-500 transition-colors" />
                    </div>

                    <h2 className="text-lg font-bold text-slate-100 tracking-tight leading-snug group-hover:text-pink-400 transition-colors line-clamp-2">
                      {quiz.name}
                    </h2>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <p className="text-[11px] text-slate-400 font-medium">
                      Created: {new Date(quiz.created_at).toLocaleDateString()}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-pink-400 group-hover:translate-x-1 transition-transform">
                      Play &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {quizzes.length === 0 && (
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
}