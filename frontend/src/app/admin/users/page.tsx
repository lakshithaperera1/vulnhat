import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { UserManager } from '@/components/admin/UserManager'

export const metadata: Metadata = {
  title: 'Manage Users | VulnHat Admin',
  description: 'Manage user accounts and permissions',
}

export default function AdminUsersPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <UserManager />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}