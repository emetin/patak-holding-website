import { revalidatePath as nextPath, revalidateTag as nextTag } from 'next/cache'
// Development autorun jobs execute outside a Next request. Dev pages are rendered on request.
function localJobContext(error: unknown) {
  return (
    process.env.NODE_ENV === 'development' &&
    error instanceof Error &&
    (error.message.includes('static generation store missing') ||
      error.message.includes('during render which is unsupported'))
  )
}
export const revalidatePath: typeof nextPath = (...args) => {
  try {
    return nextPath(...args)
  } catch (error) {
    if (!localJobContext(error)) throw error
  }
}
export const revalidateTag: typeof nextTag = (...args) => {
  try {
    return nextTag(...args)
  } catch (error) {
    if (!localJobContext(error)) throw error
  }
}
