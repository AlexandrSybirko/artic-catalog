import { useRef } from 'react'

interface Props {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="relative mx-auto mb-6 w-full max-w-xl">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Пошук за назвою або автором…"
        aria-label="Пошук за назвою або автором"
        className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-10 pl-4 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
      />
      {value !== '' && (
        <button
          type="button"
          aria-label="Очистити пошук"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          ×
        </button>
      )}
    </div>
  )
}
