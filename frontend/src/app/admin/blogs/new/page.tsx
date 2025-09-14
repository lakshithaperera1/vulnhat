import type { Metadata } from 'next'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute'
import { BlogForm } from '@/components/admin/BlogForm'

export const metadata: Metadata = {
  title: 'Create Blog Post | VulnHat Admin',
  description: 'Create a new blog post',
}

export default function NewBlogPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        <BlogForm />
      </AdminLayout>
    </AdminProtectedRoute>
  )
}