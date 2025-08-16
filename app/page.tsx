
'use client'
import { useEffect, useState } from 'react'

let Voice: any = null

export default function Page() {
  const [identity, setIdentity] = useState('agent-' + Math.random().toString(36).slice(2, 8))
  const [company, setCompany] = useState<'A' | 'B'>('A')
  const [target, setTarget] = useState('')
  const [device, setDevice] = useState<any>(null)
  const [conn, setConn] = useState<any>(null)
  const [status, setStatus] = useState('Idle')
  const [ready, setReady] = useState(false)

  async function getToken(id: string) {
    setStatus('Getting token...')
    const res = await fetch(`/api/token?identity=${encodeURIComponent(id)}`)
    const json = await res.json()
    return json.token as string
  }

  useEffect(() => {
    (async () => {
      try {
        const mod = await import('@twilio/voice-sdk')
        const DeviceCtor = (mod as any).Device ?? (mod as any).default?.Device ?? (mod as any)
        if (!DeviceCtor) throw new Error('Twilio Device not found in SDK')
        const token = await getToken(identity)
        setStatus('Initializing device...')
        let dev: any
        if (typeof DeviceCtor.create === 'function') {
          dev = await DeviceCtor.create(token)
        } else {
          dev = new DeviceCtor(token)
          if (typeof dev.register === 'function') dev.register()
        }
        dev.on('registered', () => setStatus('Registered'))
        dev.on('unregistered', () => setStatus('Unregistered'))
        dev.on('error', (e: any) => setStatus('Error: ' + (e?.message ?? 'unknown')))
        dev.on('incoming', (call: any) => call.reject())
        setDevice(dev); setReady(true)
      } catch (err: any) {
        setStatus('Error: ' + (err?.message ?? String(err)))
      }
    })()
  }, [])

  async function handleCall() {
    if (!device || !target) return
    setStatus('Calling...')
    const call = await device.connect({ params: { To: target, Company: company } })
    setConn(call)
    call.on('accept', () => setStatus('In call'))
    call.on('disconnect', () => { setStatus('Idle'); setConn(null) })
    call.on('cancel', () => { setStatus('Canceled'); setConn(null) })
    call.on('error', (e: any) => setStatus('Error: ' + (e?.message ?? 'unknown')))
  }

  return (
    <div className="grid gap-4 max-w-2xl mx-auto">
      <div className="card">
        <div className="mb-3 text-sm text-gray-600 dark:text-gray-400">
          <span className="font-semibold">Status:</span> {status}
        </div>
        <label className="label">Agent Identity</label>
        <input value={identity} onChange={e => setIdentity(e.target.value)} className="input mb-3" />
        <label className="label">Company</label>
        <select value={company} onChange={e => setCompany(e.target.value as 'A' | 'B')} className="input mb-3">
          <option value="A">Company A</option>
          <option value="B">Company B</option>
        </select>
        <label className="label">Dial Number</label>
        <input value={target} onChange={e => setTarget(e.target.value)} placeholder="+1856230..." className="input mb-4" />
        <div className="flex gap-2">
          <button disabled={!ready} onClick={handleCall} className="btn btn-primary">Call</button>
          <button onClick={() => conn?.disconnect()} className="btn bg-red-600 text-white hover:bg-red-700">Hang Up</button>
        </div>
      </div>
    </div>
  )
}
