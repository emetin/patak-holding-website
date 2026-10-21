import { NextResponse, type NextRequest } from 'next/server'
export function proxy(request: NextRequest) {
  // Literal percent signs are not valid content slugs and trigger a Next 16 matcher error.
  if (/%25/i.test(request.nextUrl.pathname))
    return new NextResponse(
      '<!doctype html><html lang="en"><title>Page not found | Patak Holdings</title><main><h1>404</h1><p>This page could not be found.</p><a href="/">Patak Holdings home</a></main></html>',
      { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  const response = NextResponse.next()
  if (process.env.VERCEL_ENV === 'preview')
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}
export const config = { matcher: ['/((?!api|_next|projects/.*\\.(?:webp|png|jpg)).*)'] }
