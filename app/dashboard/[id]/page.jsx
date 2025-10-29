'use client'
import { useEffect, useState } from 'react'
import { dashboardsApi } from '@/lib/api'
import DashboardGrid from '@/components/DashboardGrid'
import { toast } from 'sonner'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import 'gridstack/dist/gridstack.min.css'

export default function DashboardBuilder() {
  const { id } = useParams()
  const [dashboard, setDashboard] = useState(null)

  useEffect(() => {
    dashboardsApi.get(id)
      .then(res => setDashboard(res.data))
      .catch(() => toast.error('Failed to load dashboard'))
  }, [id])

  async function handleLayoutChange(layout) {
    console.log(layout)
    const payload = { 
        id: dashboard.id,
        name: dashboard.name,
        widgets: layout 
    }
    try {
      await dashboardsApi.update(id, { ...payload })
      toast.success('Layout saved')
    } catch {
      toast.error('Failed to save layout')
    }
  }

  if (!dashboard) return <p>Loading...</p>

  return (
    <main className="p-6 space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">{dashboard.name}</h1>
        <Link href="/"><Button variant="secondary">Back</Button></Link>
      </div>
      <DashboardGrid dashboard={dashboard} onChangeLayout={handleLayoutChange} />
    </main>
  )
}
