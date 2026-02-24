export async function GET() {
  return Response.json({
    calendars: [
      { id: "primary", name: "Saját naptár", enabled: true },
      { id: "work", name: "Munka", enabled: false }
    ]
  });
}
