import type { Payload } from 'payload'
export async function runPublishingJobs(payload: Payload) {
  return payload.jobs.run({ allQueues: true, limit: 20, sequential: true, overrideAccess: true })
}
