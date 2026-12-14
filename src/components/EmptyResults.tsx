export default function EmptyResults() {
  return (
    <div role="status" className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 text-center text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
      <p className="font-semibold">Картин не знайдено</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Спробуйте змінити запит або очистити пошук</p>
    </div>
  )
}
