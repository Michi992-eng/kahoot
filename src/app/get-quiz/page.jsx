"use client";
 
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button";
 
export default function GetQuizPage() {
  const [quizzes, setQuizzes] = useState([]);
  const supabase = supabaseClient();
 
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
    <div className="mx-auto max-w-4xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">All Quizzes</h1>
        <Link href="/create-quiz">
          <Button>Create Quiz</Button>
        </Link>
      </div>
 
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quizzes.map((quiz) => (
          <Link key={quiz.id} href={`/get-quiz/${quiz.id}`}>
            <div className="border rounded-lg p-5 shadow-sm hover:shadow-md transition bg-card hover:border-primary cursor-pointer">
              <h2 className="text-xl font-semibold">{quiz.name}</h2>
              <p className="text-xs text-muted-foreground mt-2">
                Created: {new Date(quiz.created_at).toLocaleDateString()}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
 