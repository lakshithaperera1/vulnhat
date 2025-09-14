import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { BlogManager } from '@/components/admin/BlogManager'

export const metadata: Metadata = {
  title: 'Manage Blogs | VulnHat Admin',
  description: 'Manage blog posts and articles',
}

export default function AdminBlogsPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <BlogManager />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}