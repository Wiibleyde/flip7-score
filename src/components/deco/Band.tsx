import type { ReactNode } from 'react'

const fit = (text: string) => Math.min(26, 330 / text.length)

export function Band({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div className="band mt-1 mb-7">
      <h1 className="outlined text-center leading-none" style={{ fontSize: `${fit(text)}px` }}>
        {children}
        {text}
      </h1>
    </div>
  )
}
