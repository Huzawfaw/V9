
'use client'
import { useEffect, useState } from 'react'

type CallItem = {
  sid?: string
  to?: string
  toFormatted?: string
  from?: string
  startTime?: string
  duration?: number
  status?: string
  direction?: string
} | string

export default function CallLogsPage() {
  const [logs, setLogs] = useState<{A: CallItem[]; B: CallItem[]}>({ A: [], B: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/calls')
        const data = await res.json()
        setLogs(data)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const Section = ({ label, items }: {label: string; items: CallItem[]}) => (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">{label}</h2>
      {items.length === 0 ? <p className="text-gray-500">No calls yet</p> : (
        <ul className="space-y-2">
          {items.map((it, i) => {
            if (typeof it === 'string') return <li key={i} className="border-b dark:border-gray-700 pb-2">{it}</li>
            return (
              <li key={it.sid ?? i} className="border-b dark:border-gray-700 pb-2">
                <div className="flex justify-between gap-4">
                  <div>
                    <div className="font-medium">{it.from} → {it.toFormatted || it.to}</div>
                    <div className="text-xs text-gray-500">{it.direction} • {it.status}</div>
                  </div>
                  <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                    <div>{(it.duration ?? 0)}s</div>
                    <div className="text-xs">{it.startTime?.slice(0,19).replace('T',' ')}</div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {loading ? <div className="card">Loading…</div> : (
        <>
          <Section label="Company A — Call History" items={logs.A} />
          <Section label="Company B — Call History" items={logs.B} />
        </>
      )}
    </div>
  )
}
