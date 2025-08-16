
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const identity = searchParams.get('identity') ?? 'agent-demo'
  const fake = `FAKE_TWILIO_JWT_TOKEN_FOR_${identity}`
  return Response.json({ token: fake })
}
