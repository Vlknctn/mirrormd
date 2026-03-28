import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Brain, User, Stethoscope } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-black bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <div className="flex flex-col items-center mb-12">
        <img src="/logo.svg" alt="MirrorMD Logo" className="h-20 mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] invert" />
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-center text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-400">
          Healthcare Memory Layer
        </h1>
        <p className="mt-4 text-xl text-muted-foreground text-center max-w-2xl">
          Turning fragmented healthcare data into an evolving, context-aware memory powered by Cognimemo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
        <Link href="/memory-graph" className="group">
          <Card className="h-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(100,50,255,0.2)] hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader>
              <Brain className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Memory Graph</CardTitle>
              <CardDescription>Visualize the contextual connections between multimodal data.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/doctor" className="group">
          <Card className="h-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(50,150,255,0.2)] hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader>
              <Stethoscope className="w-10 h-10 text-blue-500 mb-2" />
              <CardTitle>Doctor Desktop</CardTitle>
              <CardDescription>Comprehensive patient context, temporal insights, and AI assistance.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/patient" className="group">
          <Card className="h-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-green-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(50,255,150,0.2)] hover:-translate-y-1 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader>
              <User className="w-10 h-10 text-green-500 mb-2" />
              <CardTitle>Patient Mobile</CardTitle>
              <CardDescription>Simplified personal health records and proactive risk signals.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  )
}
