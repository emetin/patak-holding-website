// The template seed deleted existing content. Production imports are explicit,
// non-destructive and available only through scripts/import-patak.mts.
export async function POST(): Promise<Response> {
  return Response.json({error:'Demo seeding is disabled. Use the non-destructive content import script.'},{status:410})
}
