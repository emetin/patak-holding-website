import { Gutter } from '@payloadcms/ui'
import BeforeDashboard from './BeforeDashboard'

export default async function AdminDashboard() {
  return (
    <Gutter className="dashboard">
      <BeforeDashboard />
    </Gutter>
  )
}
