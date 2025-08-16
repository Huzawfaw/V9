
'use client'
import { useEffect, useState } from 'react'

type RecItem = {
  sid?: string
  callSid?: string
  duration?: number
  dateCreated?: string
  mediaUrl?: string
  url?: string
} | any

export default function RecordingsPage() {
  const [list, setList] = useState<RecItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/recordings')
        const data = await res.json()
        const items = Array.isArray(data) ? data : (data.recordings ?? [])
        setList(items)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div className="grid gap-4">
      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Recordings</h2>
        {loading ? <p>Loading…</p> : list.length === 0 ? <p className="text-gray-500">No recordings</p> : (
          <ul className="space-y-3">
            {list.map((r: any, i: number) => (
              <li key={r.sid ?? i} className="border-b dark:border-gray-700 pb-3">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    <div className="font-medium">Call {r.callSid ?? '—'}</div>
                    <div>{r.dateCreated ?? ''}</div>
                  </div>
                  <span className="badge badge-ok">{(r.duration ?? 0)}s</span>
                </div>
                <audio controls className="w-full" src={(r.mediaUrl || r.url) ?? ''} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
