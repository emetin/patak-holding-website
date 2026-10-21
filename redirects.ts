import type { NextConfig } from 'next'

// Content redirects are managed by Payload. Modern Next.js does not support IE.
export const redirects: NextConfig['redirects'] = async () => []
