import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { CTFForm } from '@/components/admin/CTFForm'

export const metadata: Metadata = {
  title: 'Create CTF Event | VulnHat Admin',
  description: 'Create a new CTF competition',
}

export default function NewCTFPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <CTFForm />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}