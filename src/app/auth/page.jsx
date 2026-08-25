'use client'
import { Button } from "@/components/ui/button"
import { supabaseClient } from "@/lib/supabase-client"
import { useState } from "react"
import { useRouter } from "next/navigation"
 
export default function SignIn() {
  const supabase = supabaseClient()
  const router = useRouter()
 
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
 
const handleLogin = async () => {
  setLoading(true)
  setErrorMsg('')
  console.log("Attempting login with:", email, password)
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  console.log("data:", data)
  console.log("error:", error)
  setLoading(false)
  if (error) {
    setErrorMsg(error.message)
  } else {
    router.push('/create-quiz')
  }
}
  const handleSignUp = async () => {  
    setLoading(true)
    setErrorMsg('')
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) {
      setErrorMsg(error.message)
    } else {
      setMode('login')
    }
  }
 
  const handleSubmit = () => {
    if (!email || !password) {
      setErrorMsg("Please fill out all fields")
      return
    }
    if (mode === 'login') {
      handleLogin()
    } else {
      handleSignUp()
    }
  }
 
  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-100 p-6 font-sans antialiased relative overflow-hidden flex flex-col justify-center items-center">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(120,50,120,0.15),transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-sm relative z-10 rounded-2xl bg-[#131927]/60 backdrop-blur-lg border border-slate-800/80 p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-xs text-slate-400">
            {mode === 'login' 
              ? 'Enter your details to sign in' 
              : 'Sign up to start creating quizzes'}
          </p>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              EMAIL
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0B0F19]/60 border border-slate-800/80 text-slate-100 placeholder:text-slate-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 rounded-xl px-4 py-3 text-sm font-medium transition-all outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0B0F19]/60 border border-slate-800/80 text-slate-100 placeholder:text-slate-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 rounded-xl px-4 py-3 text-sm font-medium transition-all outline-none"
            />
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium text-center">
            {errorMsg}
          </div>
        )}

        {/* Submit Action */}
        <Button 
          onClick={handleSubmit} 
          disabled={loading} 
          className="w-full py-6 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold text-sm transition-all shadow-lg shadow-pink-500/25 active:scale-[0.99] cursor-pointer border-none disabled:opacity-50"
        >
          {loading ? "Please wait..." : mode === 'login' ? "Log In" : "Sign Up"}
        </Button>

        {/* Footer Toggle */}
        <p className="text-xs text-center text-slate-400">
          {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login')
              setErrorMsg('')
            }}
            className="text-pink-400 hover:text-pink-300 font-semibold transition-colors outline-none ml-1 cursor-pointer"
          >
            {mode === 'login' ? "Sign Up" : "Log In"}
          </button>
        </p>
      </div>
    </div>
  )
}

console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log("KEY:", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)