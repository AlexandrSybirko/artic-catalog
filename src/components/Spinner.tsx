export default function Spinner() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-24 text-slate-600">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-slate-700" />
      <span>Завантаження…</span>
    </div>
  )
}
