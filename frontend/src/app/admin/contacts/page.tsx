import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { ContactManager } from '@/components/admin/ContactManager'

export const metadata: Metadata = {
  title: 'Manage Contacts | VulnHat Admin',
  description: 'Manage contact form submissions and messages',
}

export default function AdminContactsPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <ContactManager />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}