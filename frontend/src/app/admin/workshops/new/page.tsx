import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { WorkshopForm } from '@/components/admin/WorkshopForm'

export const metadata: Metadata = {
  title: 'Create Workshop | VulnHat Admin',
  description: 'Create a new workshop or training session',
}

export default function NewWorkshopPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <WorkshopForm />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}