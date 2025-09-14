import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { WorkshopManager } from '@/components/admin/WorkshopManager'

export const metadata: Metadata = {
  title: 'Manage Workshops | VulnHat Admin',
  description: 'Manage workshops and training sessions',
}

export default function AdminWorkshopsPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <WorkshopManager />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}