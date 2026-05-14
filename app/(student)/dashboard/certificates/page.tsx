import { Card, CardContent } from '@/components/ui/card'
import { Award } from 'lucide-react'

export default function CertificatesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Certificates</h1>
        <p className="text-slate-500 mt-2">Manage and download your official AI Skills for Business™ credentials.</p>
      </div>

      <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
        <CardContent className="py-24 text-center">
          <Award className="w-16 h-16 text-slate-200 mx-auto mb-6" />
          <h3 className="text-xl font-bold text-slate-900">Your shelf is currently empty</h3>
          <p className="text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
            Certificates are awarded upon successful completion of a Level and all associated practical assessments. 
            Complete your first course to earn your credential.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
