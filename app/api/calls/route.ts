
export async function GET() {
  return Response.json({
    A: [
      { sid: 'CA111', from: '+14155550100', to: '+14155550200', toFormatted: '+1 (415) 555‑0200', duration: 65, status: 'completed', direction: 'outbound-api', startTime: '2025-08-14T11:23:00Z' },
      { sid: 'CA112', from: '+14155550100', to: '+14155550300', duration: 125, status: 'completed', direction: 'outbound-api', startTime: '2025-08-15T09:12:51Z' }
    ],
    B: [
      { sid: 'CB221', from: '+14155550400', to: '+14155550500', duration: 34, status: 'busy', direction: 'outbound-api', startTime: '2025-08-13T16:05:30Z' }
    ]
  })
}
