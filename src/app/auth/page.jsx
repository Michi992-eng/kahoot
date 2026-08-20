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
    <div className="p-6 max-w-sm mx-auto space-y-4 mt-20">
      <h2 className="text-xl font-bold text-center">
        {mode === 'login' ? 'Log In' : 'Sign Up'}
      </h2>
 
      <div className="flex flex-col gap-2">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
        />
      </div>
 
      {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}
 
      <Button onClick={handleSubmit} disabled={loading} className="w-full">
        {loading ? "Please wait..." : mode === 'login' ? "Log In" : "Sign Up"}
      </Button>
 
      <p className="text-sm text-center text-gray-500">
        {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          onClick={() => {
            setMode(mode === 'login' ? 'signup' : 'login')
            setErrorMsg('')
          }}
          className="text-blue-600 underline"
        >
          {mode === 'login' ? "Sign Up" : "Log In"}
        </button>
      </p>
    </div>
  )
}console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log("KEY:", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
 