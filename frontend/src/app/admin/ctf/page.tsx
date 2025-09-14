import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { CTFManager } from '@/components/admin/CTFManager'

export const metadata: Metadata = {
  title: 'Manage CTF Events | VulnHat Admin',
  description: 'Manage CTF competitions and events',
}

export default function AdminCTFPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <CTFManager />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}