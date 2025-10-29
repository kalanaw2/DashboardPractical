'use client'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function DashboardCard({ dashboard, onDelete }){
  return (
    <Card className="group">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{dashboard.name}</span>
          <span className="text-xs text-muted-foreground">{new Date(dashboard.createdAt).toLocaleString()}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{dashboard.widgets?.length || 0} widgets</p>
      </CardContent>
      <CardFooter className="flex gap-3">
        <Link href={`/dashboard/${dashboard.id}`}>
          <Button>Edit</Button>
        </Link>
        <Button variant="destructive" onClick={() => onDelete?.(dashboard.id)}>Delete</Button>
      </CardFooter>
    </Card>
  )
}
