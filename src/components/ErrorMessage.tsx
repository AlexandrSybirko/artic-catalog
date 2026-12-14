export default function ErrorMessage({ message }: { message: string }) {
  return (
    <div role="alert" className="mx-auto max-w-md rounded-lg border border-red-300 bg-red-50 p-4 text-center text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
      <p className="font-semibold">Не вдалося завантажити картини</p>
      <p className="mt-1 text-sm">{message}</p>
    </div>
  )
}
