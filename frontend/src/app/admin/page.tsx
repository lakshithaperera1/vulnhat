import type { Metadata } from 'next'
import { AdminAuthCheck } from '@/components/admin/AdminAuthCheck'

export const metadata: Metadata = {
  title: 'Admin Dashboard | VulnHat',
  description: 'VulnHat administrative dashboard',
}

export default function AdminPage() {
  return <AdminAuthCheck />
}