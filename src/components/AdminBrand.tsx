import Image from 'next/image'
export function AdminLogo() {
  return (
    <Image
      src="/brand/patak-official-logo.png"
      alt="Patak Holdings"
      width={240}
      height={85}
      style={{ maxWidth: '100%', height: 'auto' }}
    />
  )
}
export function AdminIcon() {
  return <Image src="/brand/patak-official-icon.png" alt="Patak Holdings" width={26} height={26} />
}
