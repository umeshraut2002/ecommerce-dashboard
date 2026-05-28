import { useForm } from "react-hook-form"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"

export const ProductForm = ({ initialValues, onSubmit }) => {
  const { register, handleSubmit } = useForm({ defaultValues: initialValues })
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <Input placeholder="Product name" {...register("name", { required: true })} />
      <Input placeholder="Category" {...register("category", { required: true })} />
      <Input placeholder="Price" type="number" {...register("price", { required: true })} />
      <Input placeholder="Stock" type="number" {...register("stock", { required: true })} />
      <Input placeholder="Image URL" {...register("image")} />
      <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-3 text-xs text-slate-400">
        Drag and drop upload area (UI ready)
      </div>
      <Button type="submit" className="w-full">Save product</Button>
    </form>
  )
}
