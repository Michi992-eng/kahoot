import { use } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supabaseClient } from "@/lib/supabase-client"

export default function Home({ params }) {
  const resolvedParams = use(params);
  const quizId = resolvedParams.quizId;
  const supabase = supabaseClient();


  const { data: quiz } = use(
    supabase.from('quiz').select('*').eq('id', quizId).single()
  );


  const { data: questionsData = [] } = use(
    supabase.from('quizQuestions').select('*').eq('quizId', quizId)
  );

  const questionIds = questionsData.map((q) => q.id);
  
  const { data: optionsData = [] } = use(
    questionIds.length > 0
      ? supabase.from('questionOptions').select('*').in('questionId', questionIds)
      : Promise.resolve({ data: [] })
  );


  const questions = questionsData.map((q) => {
    const options = optionsData.filter((opt) => opt.questionId === q.id);
    const correctIndex = options.findIndex((opt) => opt.isCorrect);

    return {
      ...q,
      options,
      correctIndex: correctIndex !== -1 ? correctIndex : 0,
    };
  });

  return (
    <div className="min-h-screen w-full bg-slate-100/80 text-slate-800 py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">

        <div className="rounded-2xl bg-gradient-to-r from-indigo-500/90 to-purple-500/90 p-6 text-white shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {quiz?.name || 'Quiz Details'}
          </h1>
          <p className="mt-1 text-indigo-100 text-sm">
            View quiz details, questions, and assigned point values.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Quiz Name
          </label>
          <Input
            readOnly={true}
            defaultValue={quiz?.name || ''}
            className="border-slate-200 bg-slate-50/50 text-slate-800 focus-visible:ring-1 focus-visible:ring-indigo-400 text-base"
          />
        </div>

        <div className="space-y-5">
          {questions.map((q, qIndex) => (
            <div 
              key={q.id || qIndex} 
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
                    readOnly={true}
                    defaultValue={q.question}
                    className="border-slate-200 bg-slate-50/30 text-slate-800 focus-visible:ring-indigo-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500">
                    Points
                  </label>
                  <Input
                    readOnly={true}
                    defaultValue={q.point}
                    className="border-slate-200 bg-slate-50/30 text-slate-800 focus-visible:ring-indigo-400"
                  />
                </div>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-slate-500">
                  Correct Answer:
                </p>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, oIndex) => {
                    const isSelected = q.correctIndex === oIndex;
                    return (
                      <div
                        key={opt.id || oIndex}
                        className={`flex items-center gap-3 rounded-lg border p-2.5 transition-all ${
                          isSelected
                            ? 'border-indigo-400 bg-indigo-50/60 ring-1 ring-indigo-400/40'
                            : 'border-slate-200/80 bg-slate-50/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          defaultChecked={isSelected}
                          disabled
                          className="h-4 w-4 accent-indigo-500"
                        />
                        <Input
                          readOnly={true}
                          defaultValue={opt.option}
                          className="border-none bg-transparent shadow-none focus-visible:ring-0 text-sm text-slate-700 placeholder:text-slate-400 h-auto p-0"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <Button 
            variant="outline" 
            className="border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-none"
          >
            Edit Quiz
          </Button>

          <Button 
            className="bg-indigo-600 font-medium text-white shadow-sm hover:bg-indigo-700 transition-all px-5"
          >
            Save Changes
          </Button>
        </div>

      </div>
    </div>
  );
}