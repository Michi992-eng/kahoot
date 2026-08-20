'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { supabaseClient } from "@/lib/supabase-client"



const newQuestion = () => ({
  question: '',
  point: 1,
  correctIndex: 0,
  options: ['', '', '', ''],
})

export default function Home() {
  const supabase = supabaseClient();
  const [quizName, setQuizName] = useState('');
  const [questions, setQuestions] = useState([newQuestion()])

  const addQuestion = () => {
    setQuestions([
      ...questions,
      newQuestion()
    ])
  }


  const updateQuestion = (qIndex, field, value) => {
    const updatedQuestions = questions.map((q, i) => {
      return i === qIndex ? { ...q, [field]: value } : q
    })
    setQuestions(updatedQuestions)
  }

  const updateOption = (qIndex, oIndex, value) => {
    const updatedQuestions = questions.map((q, i) => {
      return i === qIndex ? {
        ...q,
        options: q.options.map((option, o) => {
          return o === oIndex ? value : option;
        })
      } : q
    })
    setQuestions(updatedQuestions)
  };

  const createQuiz = async () => {
    const response = await supabase.from('quiz').insert({
      name: quizName
    }).select('*')
    const quizId = response.data[0].id;


      for (let i = 0; i < questions.length; i++){

   const response =  await supabase.from('quizQuestions').insert({
      quizId: quizId,
      question: questions[i].question,
      questionOrder: i+1,
      point: questions[i].point
    }).select('*')
    console.log(response);
    const questionId = response.data[0].id;
    
    for (let j =0 ; j<questions[i].options.length; j++){
      const response = await supabase.from('questionOptions').insert({
        questionId: questionId,
        option: questions[i].options[j],
        isCorrect: questions[i].correctIndex ===j,
      }).select("*")
      console.log(response, 'options')
    }
    };

  };

  return (
<div className="min-h-screen w-full bg-slate-100/80 text-slate-800 py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        
       
        <div className="rounded-2xl bg-gradient-to-r from-indigo-500/90 to-purple-500/90 p-6 text-white shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Create Quiz
          </h1>
          <p className="mt-1 text-indigo-100 text-sm">
            Set up questions, assign point values, and choose correct answers.
          </p>
        </div>

        
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Quiz Name
          </label>
          <Input
            placeholder="My custom quiz"
            className="border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-indigo-400 text-base"
            value={quizName}
            onChange={(e) => setQuizName(e.target.value)}
          />
        </div>

        
        <div className="space-y-5">
          {questions.map((q, qIndex) => (
            <div 
              key={qIndex} 
              className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:border-slate-300"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  Question {qIndex + 1}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div className="sm:col-span-3 space-y-1.5">
                  <label className="text-xs font-medium text-slate-500">
                    Question Text
                  </label>
                  <Input
                    placeholder="What is the capital of Mongolia?"
                    className="border-slate-200 bg-slate-50/30 text-slate-800 placeholder:text-slate-400 focus-visible:ring-indigo-400"
                    value={q.question}
                    onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500">
                    Points
                  </label>
                  <Input
                    type="number"
                    min="1"
                    className="border-slate-200 bg-slate-50/30 text-slate-800 focus-visible:ring-indigo-400"
                    value={q.point}
                    onChange={(e) => updateQuestion(qIndex, 'point', Number(e.target.value))}
                  />
                </div>
              </div>

             
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-slate-500">
                  Pick the correct answer:
                </p>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {q.options.map((option, oIndex) => {
                    const isSelected = q.correctIndex === oIndex;
                    return (
                      <div
                        key={oIndex}
                        className={`flex items-center gap-3 rounded-lg border p-2.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-indigo-400 bg-indigo-50/60 ring-1 ring-indigo-400/40'
                            : 'border-slate-200/80 bg-slate-50/40 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          checked={isSelected}
                          onChange={() => updateQuestion(qIndex, 'correctIndex', oIndex)}
                          className="h-4 w-4 accent-indigo-500 cursor-pointer"
                        />
                        <Input
                          placeholder={`Option ${oIndex + 1}`}
                          className="border-none bg-transparent shadow-none focus-visible:ring-0 text-sm text-slate-700 placeholder:text-slate-400 h-auto p-0"
                          value={option}
                          onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

      
        <div className="flex items-center justify-between pt-2">
          <Button 
            variant="outline" 
            onClick={addQuestion}
            className="border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-none"
          >
            + Add Question
          </Button>

          <Button 
            onClick={createQuiz}
            className="bg-indigo-600 font-medium text-white shadow-sm hover:bg-indigo-700 transition-all px-5"
          >
            Create Quiz
          </Button>
        </div>

      </div>
    </div>
  )
}