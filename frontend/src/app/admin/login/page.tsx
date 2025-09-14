import type { Metadata } from 'next'
import { AdminLogin } from '@/components/admin/AdminLogin'

export const metadata: Metadata = {
  title: 'Admin Login | VulnHat',
  description: 'Admin login for VulnHat management dashboard',
}

export default function AdminLoginPage() {
  return <AdminLogin />
}