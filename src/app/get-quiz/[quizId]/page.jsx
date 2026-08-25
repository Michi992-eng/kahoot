"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabaseClient } from "@/lib/supabase-client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const Page = () => {
  const supabase = supabaseClient();
  const params = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (params.quizId) {
      const getQuiz = async () => {
        const response = await supabase
          .from("quizQuestions")
          .select("*, questionOptions(*)")
          .eq("quizId", params.quizId);

        setQuestions(response.data || []);
      };

      getQuiz();
    }
  }, [params.quizId]);

  const handleAnswer = (questionId, optionId) => {
    setAnswers({ ...answers, [questionId]: optionId });
  };

  let score = 0;
  let total = 0;

  for (let i = 0; i < questions.length; i++) {
    total = total + questions[i].point;

    const questionId = questions[i].id;
    const chosenOptionId = answers[questionId];
    const correctOption = questions[i].questionOptions.find(
      (option) => option.isCorrect,
    );

    if (chosenOptionId === correctOption.id) {
      score = score + questions[i].point;
    }
  }

  const getStyle = (question, option) => {
    if (!isSubmitted) return "";
    if (option.isCorrect)
      return "border-emerald-500/70 bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/30";
    if (option.id === answers[question.id])
      return "border-rose-500/70 bg-rose-500/10 text-rose-300 ring-1 ring-rose-500/30";
    return "";
  };

  const submit = async () => {
    setIsSubmitted(true);
    const response = await supabase
      .from("attemps")
      .insert({
        quizId: params.quizId,
        total,
        score,
      })
      .select("*");

    const attemptId = response.id;
    console.log("attemptId", attemptId);

    for (let i = 0; i < questions.length; i++) {
      const correctOption = questions[i].questionOptions.find(
        (option) => option.isCorrect,
      );

      await supabase
        .from("attempAnswers")
        .insert({
          attemptId,
          answerId: answers[questions[i].id],
          questionId: questions[i].id,
          isCorrect: correctOption.id === answers[questions[i].id],
        })
        .select("*");
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-100 p-6 sm:p-10 md:p-16 font-sans antialiased relative overflow-hidden flex flex-col justify-center">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(120,50,120,0.15),transparent_70%)] pointer-events-none" />

      <div className="max-w-3xl w-full mx-auto space-y-8 relative z-10">

        <div className="flex items-center justify-between pb-2">
          <div>
            <h1 className="text-3xl font-bold text-black tracking-tight">
              Take Quiz
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Select your answers and submit to view your score
            </p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400 bg-pink-500/10 px-4 py-1.5 rounded-full border border-pink-500/30">
            {questions.length} QUESTIONS
          </span>
        </div>


        {isSubmitted && (
          <div className="rounded-2xl bg-[#131927]/80 backdrop-blur-md border border-pink-500/30 p-6 shadow-2xl text-center space-y-2 animate-in fade-in duration-300">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quiz Completed
            </p>
            <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">
              {score} / {total}{" "}
              <span className="text-xl font-medium text-slate-400">
                Points
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {score === total
                ? "🎉 Perfect Score!"
                : score / total >= 0.5
                ? "👍 Good Job!"
                : "📚 Keep Practicing!"}
            </p>
          </div>
        )}


        <div className="space-y-6">
          {questions?.map((q, qIndex) => (
            <div
              key={qIndex}
              className="space-y-6 rounded-2xl bg-[#131927]/60 backdrop-blur-lg border border-slate-800/80 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/60">
                <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
                  QUESTION {qIndex + 1}
                </span>
                <span className="text-xs font-semibold px-3 py-1 bg-[#0B0F19]/80 text-slate-300 border border-slate-800 rounded-full">
                  {q.point} {q.point === 1 ? "pt" : "pts"}
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  QUESTION
                </label>
                <div className="text-slate-100 font-medium text-base bg-[#0B0F19]/60 border border-slate-800/80 rounded-xl p-4">
                  {q.question}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    SELECT THE CORRECT ANSWER
                  </label>
                  {isSubmitted && (
                    <span className="text-xs text-slate-400">
                      Results revealed below
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {q.questionOptions.map((option, oIndex) => {
                    const isSelected = answers[q.id] === option.id;
                    const resultStyle = getStyle(q, option);

                    return (
                      <label
                        key={oIndex}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                          resultStyle
                            ? resultStyle
                            : isSelected
                            ? "bg-pink-500/10 border-pink-500/50 ring-1 ring-pink-500/30"
                            : "bg-[#0B0F19]/40 border-slate-800/80 hover:border-slate-700 hover:bg-[#0B0F19]/70"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`correct-${qIndex}`}
                          disabled={isSubmitted}
                          checked={isSelected}
                          onChange={() => handleAnswer(q.id, option.id)}
                          className="accent-pink-500 h-4 w-4 cursor-pointer focus:ring-0 disabled:cursor-not-allowed"
                        />
                        <span className="text-sm font-medium text-slate-200">
                          {option.option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>


        {!isSubmitted && (
          <Button
            onClick={submit}
            disabled={questions.length === 0}
            className="w-full py-6 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold text-sm transition-all shadow-lg shadow-pink-500/25 active:scale-[0.99] cursor-pointer border-none disabled:opacity-50"
          >
            Submit Quiz
          </Button>
        )}
      </div>
    </div>
  );
};

export default Page;