import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"

export const ForgotPasswordPage = () => {
  useDocumentTitle("Forgot Password")
  const { register, handleSubmit } = useForm()

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
      <form
        onSubmit={handleSubmit(() => toast.success("Reset link sent"))}
        className="glass w-full max-w-md space-y-4 p-6"
      >
        <h1 className="text-2xl font-semibold text-slate-100">Forgot password</h1>
        <Input placeholder="Your email" type="email" {...register("email")} />
        <Button type="submit" className="w-full">Send reset link</Button>
        <Link to="/login" className="block text-center text-sm text-indigo-300">Back to login</Link>
      </form>
    </div>
  )
}
