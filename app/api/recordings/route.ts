
export async function GET() {
  return Response.json({
    recordings: [
      { sid: 'RExxx1', callSid: 'CA111', duration: 30, dateCreated: '2025-08-14 11:25', mediaUrl: 'https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav' },
      { sid: 'RExxx2', callSid: 'CB221', duration: 45, dateCreated: '2025-08-13 16:08', mediaUrl: 'https://www2.cs.uic.edu/~i101/SoundFiles/ImperialMarch60.wav' }
    ]
  })
}
