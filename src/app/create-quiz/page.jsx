"use client";
 
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabase-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
 
const newQuestion = () => ({
  question: "",
  point: 1,
  correctIndex: 0,
  options: ["", "", "", ""],
});
 
export default function Home() {
  const [quizName, setQuizName] = useState("");
  const [questions, setQuestions] = useState([newQuestion()]);
  const [isGenerating, setIsGenerating] = useState(false);
  const supabase = supabaseClient();
 
  const addQueston = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        point: 1,
        correctIndex: 0,
        options: ["", "", "", ""],
      },
    ]);
  };
 
  const [AiQuiz, setAiQuiz] = useState({
    topic: "",
    quizCount: 5
  });
  
  const handleAiQuiz = (e) => {
    if (e.target.name === 'topic') {
      setAiQuiz({ ...AiQuiz, topic: e.target.value })
    }
    if (e.target.name === 'count') {
      setAiQuiz({ ...AiQuiz, quizCount: e.target.value })
    }
  }
 
  const AiGenerate = async () => {
    setIsGenerating(true);
    
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": process.env.NEXT_PUBLIC_GEMINI_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gemini-3.5-flash-lite",
          input: `Write ${AiQuiz.quizCount} multiple choice quiz questions about "${AiQuiz.topic}". Keep every question one short sentence. Each question needs exactly 4 short options, a point between 1 and 5, and correctIndex pointing at the right option.`,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: {
                questions: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      question: { type: "string" },
                      point: { type: "integer" },
                      correctIndex: { type: "integer" },
                      options: {
                        type: "array",
                        items: { type: "string" },
                        minItems: 4,
                        maxItems: 4,
                      },
                    },
                    required: ["question", "point", "correctIndex", "options"],
                  },
                },
              },
              required: ["questions"],
            },
          },
        }),
      },
    );

    const data = await response.json();
    const generatedQuestions = JSON.parse(data.steps[1].content[0].text);
    setQuestions(generatedQuestions.questions);
    setIsGenerating(false);
  }
 
  const updateQuestion = (qIndex, field, value) => {
    const updatedQuestions = questions.map((q, i) => {
      return i === qIndex ? { ...q, [field]: value } : q;
    });
 
    setQuestions(updatedQuestions);
  };
  console.log(questions);
 
  const options = (qIndex, oIndex, value) => {
    const options = questions.map((q, i) => {
      return i === qIndex
        ? {
            ...q,
            options: q.options.map((option, o) => {
              return o === oIndex ? value : option;
            }),
          }
        : q;
    });
    setQuestions(options);
  };
 
  const AddQuiz = async () => {
    const response = await supabase
      .from("quiz")
      .insert({
        name: quizName,
      })
      .select("*");
 
    const quizID = response.data[0].id;
 
    for (let i = 0; i < questions.length; i++) {
      const response = await supabase
        .from("quizQuestions")
        .insert({
          quizId: quizID,
          questionOrder: i + 1,
          point: questions[i].point,
          question: questions[i].question
        })
        .select("*");
      console.log(response);
 
      const questionId = response.data[0].id;
 
      for (let j = 0; j < questions[i].options.length; j++) {
        const response = await supabase
          .from("questionOptions")
          .insert({
            questionId: questionId,
            option: questions[i].options[j],
            isCorrect: questions[i].correctIndex === j,
          })
          .select("*");
      }
    }
  };
 
  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-100 p-6 sm:p-10 md:p-16 font-sans antialiased relative overflow-hidden flex flex-col justify-center">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(120,50,120,0.15),transparent_70%)] pointer-events-none" />

      <div className="mx-auto max-w-3xl w-full space-y-8 relative z-10">
        
 
        <div className="rounded-2xl bg-[#131927]/60 backdrop-blur-lg border border-slate-800/80 p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-3">
            <div className="h-3.5 w-3.5 rounded-full bg-pink-500 ring-4 ring-pink-500/20 animate-pulse" />
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Create Quiz
            </h1>
          </div>
 
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              QUIZ TITLE
            </label>
            <Input
              placeholder="Enter an engaging title for your quiz..."
              className="bg-[#0B0F19]/60 border-slate-800/80 text-slate-100 placeholder:text-slate-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 rounded-xl h-12 text-base font-medium transition-all"
              value={quizName}
              onChange={(e) => setQuizName(e.target.value)}
            />
          </div>
 
          <div className="rounded-xl bg-[#0B0F19]/40 border border-slate-800/80 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">✨</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                  AI QUESTION GENERATOR
                </span>
              </div>
              <span className="text-xs text-slate-500">Powered by Gemini</span>
            </div>
 
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Topic</label>
                <Input
                  name="topic"
                  placeholder="e.g. World History, Javascript, Biology..."
                  value={AiQuiz.topic}
                  onChange={handleAiQuiz}
                  className="bg-[#0B0F19]/80 border-slate-800/80 text-slate-100 placeholder:text-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 rounded-xl h-11 text-sm font-medium transition-all"
                />
              </div>
 
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Count</label>
                <Input
                  name="count"
                  type="number"
                  min="1"
                  max="20"
                  value={AiQuiz.quizCount}
                  onChange={handleAiQuiz}
                  className="bg-[#0B0F19]/80 border-slate-800/80 text-slate-100 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 rounded-xl h-11 text-sm font-medium transition-all text-center"
                />
              </div>
            </div>
 
            <Button
              onClick={AiGenerate}
              disabled={isGenerating || !AiQuiz.topic}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-semibold text-xs tracking-wide transition-all shadow-md shadow-purple-500/20 active:scale-[0.99] border-none cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? "Generating Questions..." : "✨ Generate Questions with AI"}
            </Button>
          </div>
        
        </div>


        {questions.map((q, qIndex) => (
          <div
            key={qIndex}
            className="space-y-6 rounded-2xl bg-[#131927]/60 backdrop-blur-lg border border-slate-800/80 p-6 sm:p-8 shadow-2xl transition-all duration-200"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/60">
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
                QUESTION {qIndex + 1}
              </span>
              <div className="flex items-center gap-2 bg-[#0B0F19]/80 px-3.5 py-1.5 rounded-full border border-slate-800">
                <span className="text-xs font-semibold text-slate-400">Points:</span>
                <Input
                  type="number"
                  min="1"
                  className="w-12 h-6 text-center bg-transparent border-none text-pink-400 text-sm font-bold focus-visible:ring-0 p-0"
                  value={q.point}
                  onChange={(event) =>
                    updateQuestion(qIndex, "point", event.target.value)
                  }
                />
              </div>
            </div>
 
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                QUESTION TEXT
              </label>
              <Input
                placeholder="What would you like to ask?"
                value={q.question}
                onChange={(event) =>
                  updateQuestion(qIndex, "question", event.target.value)
                }
                className="bg-[#0B0F19]/60 border-slate-800/80 text-slate-100 placeholder:text-slate-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 rounded-xl h-12 text-sm font-medium transition-all"
              />
            </div>
 
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  ANSWER OPTIONS
                </label>
                <span className="text-xs text-slate-500">Select the correct choice</span>
              </div>
 
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((option, oIndex) => {
                  const isChecked = q.correctIndex === oIndex;
                  return (
                    <label
                      key={oIndex}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                        isChecked
                          ? "bg-pink-500/10 border-pink-500/50 ring-1 ring-pink-500/30 shadow-lg shadow-pink-500/5"
                          : "bg-[#0B0F19]/40 border-slate-800/80 hover:border-slate-700 hover:bg-[#0B0F19]/70"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        checked={isChecked}
                        onChange={() =>
                          updateQuestion(qIndex, "correctIndex", oIndex)
                        }
                        className="accent-pink-500 h-4 w-4 cursor-pointer focus:ring-0"
                      />
                      <Input
                        placeholder={`Option ${oIndex + 1}`}
                        value={option}
                        onChange={(e) =>
                          options(qIndex, oIndex, e.target.value)
                        }
                        className="bg-transparent border-none text-slate-200 placeholder:text-slate-500 focus-visible:ring-0 h-auto p-0 text-sm font-medium"
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
 

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Button
            variant="outline"
            onClick={addQueston}
            className="w-full py-6 rounded-xl bg-[#131927]/80 hover:bg-[#131927] text-slate-200 border-slate-800 hover:border-slate-700 font-semibold text-sm transition-all shadow-md active:scale-[0.99] cursor-pointer"
          >
            + Add Question
          </Button>
          <Button
            onClick={AddQuiz}
            className="w-full py-6 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold text-sm transition-all shadow-lg shadow-pink-500/25 active:scale-[0.99] cursor-pointer border-none"
          >
            Publish Quiz
          </Button>
        </div>
      </div>
    </div>
  );
}