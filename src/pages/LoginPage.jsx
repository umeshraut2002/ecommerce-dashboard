import { useForm } from "react-hook-form"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { Input } from "../components/ui/Input"
import { Button } from "../components/ui/Button"

export const LoginPage = () => {
  useDocumentTitle("Login")
  const { register, handleSubmit } = useForm()
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (values) => {
    await login(values)
    navigate("/")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="glass w-full max-w-md space-y-4 p-6">
        <h1 className="text-2xl font-semibold text-slate-100">Welcome back</h1>
        <Input placeholder="Email" type="email" {...register("email")} />
        <Input placeholder="Password" type="password" {...register("password")} />
        <Button type="submit" className="w-full">Sign In</Button>
        <Link to="/forgot-password" className="block text-center text-sm text-indigo-300">
          Forgot password?
        </Link>
      </form>
    </div>
  )
}
