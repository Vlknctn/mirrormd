"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Activity, Beaker, FileText, HeartPulse, ChevronRight, Share2, Bell, Smartphone, ArrowLeft, Clock, Download, Watch, ShieldCheck, Stethoscope } from "lucide-react"
import Link from "next/link"

const MOCK_ALERTS = [
  { id: 1, title: 'New Lab Results', description: 'Low Hemoglobin detected', icon: Beaker, colorClass: 'text-red-400', bgClass: 'bg-red-500/10', borderClass: 'border-red-500/20' },
  { id: 2, title: 'Doctor\'s Note Added', description: 'Dr. Miller updated your file', icon: FileText, colorClass: 'text-purple-400', bgClass: 'bg-purple-500/10', borderClass: 'border-border/40' },
  { id: 3, title: 'Medication Reminder', description: 'Take Iron Supplement (65mg)', icon: Activity, colorClass: 'text-orange-400', bgClass: 'bg-orange-500/10', borderClass: 'border-border/40' },
]

const MOCK_RECORDS = [
  {
    id: 1, type: 'lab', title: 'Complete Blood Count', date: 'Mar 20, 2026', badge: 'Needs Attention', badgeClass: 'border-red-500/50 text-red-400 bg-red-500/10', icon: Beaker, iconColor: 'text-red-400',
    details: [
      { label: 'Hemoglobin', value: '10.2 g/dL', isAbnormal: true },
      { label: 'Hematocrit', value: '32%', isAbnormal: true },
      { label: 'White Blood Cell', value: '5.8 x10^9/L', isAbnormal: false }
    ],
    hasDownload: true
  },
  {
    id: 2, type: 'note', title: 'Dr. Miller\'s Note', date: 'Mar 15, 2026', icon: Stethoscope, iconColor: 'text-purple-400',
    content: 'Patient complains of generalized fatigue and lack of energy. Sleep seems unrefreshing. Will initiate wearable monitoring and order a full panel plus MRI.'
  },
  {
    id: 3, type: 'imaging', title: 'Brain MRI', date: 'Mar 14, 2026', badge: 'Clear', badgeClass: 'border-green-500/50 text-green-400 bg-green-500/10', icon: Activity, iconColor: 'text-green-400',
    content: 'Normal bilateral cerebral hemispheres. No evidence of acute infarction or structural anomaly.'
  },
  {
    id: 4, type: 'lab', title: 'Metabolic Panel', date: 'Feb 10, 2026', badge: 'Normal', badgeClass: 'border-green-500/50 text-green-400 bg-green-500/10', icon: Beaker, iconColor: 'text-green-400',
    details: [
      { label: 'Glucose', value: '88 mg/dL', isAbnormal: false },
      { label: 'Calcium', value: '9.4 mg/dL', isAbnormal: false },
      { label: 'Potassium', value: '4.1 mEq/L', isAbnormal: false }
    ],
    hasDownload: true
  }
]

const MOCK_DEVICES = [
  { id: 1, name: 'Apple Watch Ultra', status: 'Syncing Live', battery: '100%', icon: Watch, metrics: ['Heart', 'Sleep', 'O2 Sat'], active: true },
  { id: 2, name: 'Dexcom G7 CGM', status: 'Disconnected', battery: '15%', icon: Activity, metrics: ['Glucose'], active: false },
]

export default function PatientMobile() {
  const [activeTab, setActiveTab] = useState('home')

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 sm:p-8 relative">
      <Link href="/" className="absolute top-8 left-8 text-muted-foreground hover:text-white flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" /> Back to Demo
      </Link>
      
      {/* Phone container */}
      <div className="w-[390px] h-[844px] bg-background rounded-[40px] border-[8px] border-zinc-900 shadow-2xl relative overflow-hidden flex flex-col items-center">
        {/* Notch mock */}
        <div className="absolute top-0 w-32 h-6 bg-zinc-900 rounded-b-xl z-20"></div>

        <div className="w-full flex-1 overflow-y-auto pb-24 no-scrollbar relative pt-14 px-5">
           
           <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-green-500/40">
                 <img
                   src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=80&h=80&fit=crop&crop=face"
                   alt="Alex Carter"
                   className="w-full h-full object-cover"
                 />
               </div>
               <div>
                 <h2 className="font-semibold text-foreground">Hi, Alex</h2>
                 <p className="text-xs text-muted-foreground">{activeTab === 'home' ? 'All systems synced.' : activeTab === 'records' ? 'Your medical records' : 'Connected devices'}</p>
               </div>
             </div>
             <Button variant="ghost" size="icon" className="rounded-full">
               <Bell className="h-5 w-5 text-muted-foreground" />
             </Button>
           </div>

           {activeTab === 'home' && (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               {/* Hero / Vitals Widget */}
               <Card className="border-none bg-gradient-to-br from-green-500/20 to-emerald-900/40 shadow-lg backdrop-blur-md mb-6 relative overflow-hidden">
                 <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-green-500/20 rounded-full blur-2xl"></div>
                 <CardContent className="p-5">
                   <div className="flex items-center justify-between">
                     <div>
                       <p className="text-sm font-medium text-green-100/70 mb-1">Health Score</p>
                       <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-green-200">
                         82<span className="text-xl text-green-300/80">/100</span>
                       </h3>
                     </div>
                     <Activity className="h-10 w-10 text-green-400 opacity-80" />
                   </div>
                   <div className="mt-4 bg-black/30 rounded-lg p-3 border border-white/5 backdrop-blur">
                     <p className="text-xs text-green-100/90 leading-relaxed">
                       Your recent syncs show an <span className="font-semibold text-red-300">elevated resting heart rate</span> and <span className="font-semibold text-blue-300">poor sleep</span>. MirrorMD recommends checking your latest lab results.
                     </p>
                   </div>
                 </CardContent>
               </Card>

               {/* Metrics Grid */}
               <div className="grid grid-cols-2 gap-4 mb-6">
                 <Card className="border-border/40 bg-zinc-950/80 backdrop-blur-md">
                   <CardContent className="p-4">
                     <HeartPulse className="h-5 w-5 text-red-400 mb-2" />
                     <p className="text-xs text-muted-foreground">Avg Pulse</p>
                     <p className="text-xl font-bold">89 <span className="text-sm text-muted-foreground font-normal">bpm</span></p>
                   </CardContent>
                 </Card>
                 <Card className="border-border/40 bg-zinc-950/80 backdrop-blur-md">
                   <CardContent className="p-4">
                     <div className="h-5 w-5 rounded-full bg-blue-500/20 flex items-center justify-center mb-2">
                       <div className="h-2 w-2 rounded-full bg-blue-400" />
                     </div>
                     <p className="text-xs text-muted-foreground">Sleep Time</p>
                     <p className="text-xl font-bold">4.2 <span className="text-sm text-muted-foreground font-normal">hrs</span></p>
                   </CardContent>
                 </Card>
               </div>

               {/* Quick Actions List */}
               <h4 className="text-sm font-medium text-foreground mb-3 px-1">Alerts & Actions</h4>
               <div className="space-y-3">
                 {MOCK_ALERTS.map(alert => (
                   <button key={alert.id} onClick={() => setActiveTab('records')} className={`w-full flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border ${alert.borderClass} hover:bg-zinc-800 transition-colors group`}>
                     <div className="flex items-center gap-3">
                       <div className={`p-2.5 rounded-xl ${alert.bgClass} ${alert.colorClass}`}>
                         <alert.icon className="h-5 w-5" />
                       </div>
                       <div className="text-left">
                         <p className="font-medium text-sm">{alert.title}</p>
                         <p className={`text-xs ${alert.colorClass === 'text-red-400' ? 'text-red-400' : 'text-muted-foreground'}`}>{alert.description}</p>
                       </div>
                     </div>
                     <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-white transition-colors" />
                   </button>
                 ))}
               </div>

               <Button className="w-full mt-8 rounded-full py-6 text-sm bg-white text-black hover:bg-zinc-200">
                 <Share2 className="mr-2 h-4 w-4" /> Share Context with Doctor
               </Button>
             </div>
           )}

           {activeTab === 'records' && (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
               <div className="flex items-center justify-between">
                 <h3 className="font-bold text-lg">My Records</h3>
               </div>
               
               <div className="space-y-4">
                 {MOCK_RECORDS.map(record => (
                   <div key={record.id} className={`p-4 rounded-2xl bg-zinc-900/60 border ${record.badge === 'Needs Attention' ? 'border-red-500/30' : 'border-border/40'}`}>
                     {(record.type === 'lab' || record.type === 'imaging') && (
                       <>
                         <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-2">
                             <record.icon className={`h-5 w-5 ${record.iconColor}`} />
                             <span className="font-semibold text-sm">{record.title}</span>
                           </div>
                           <Badge variant="outline" className={record.badgeClass}>{record.badge}</Badge>
                         </div>
                         {record.details && (
                           <div className="space-y-2 text-sm text-muted-foreground mb-4">
                             {record.details.map((detail, idx) => (
                               <div key={idx} className="flex justify-between">
                                 <span className="text-foreground">{detail.label}</span>
                                 <span className={`font-medium ${detail.isAbnormal ? 'text-red-500' : ''}`}>{detail.value}</span>
                               </div>
                             ))}
                           </div>
                         )}
                         {record.content && <p className="text-xs text-muted-foreground">{record.content}</p>}
                         {record.hasDownload && (
                           <Button variant="secondary" className="w-full text-xs h-9 mt-4 bg-primary/10 text-primary hover:bg-primary/20 border-none">
                             <Download className="mr-2 h-3 w-3" /> Download FULL PDF
                           </Button>
                         )}
                       </>
                     )}

                     {record.type === 'note' && (
                       <>
                         <div className="flex items-center gap-2 mb-4">
                           <record.icon className={`h-5 w-5 ${record.iconColor}`} />
                           <span className="font-semibold text-sm">{record.title}</span>
                           <span className="text-xs text-muted-foreground ml-auto">{record.date}</span>
                         </div>
                         <p className="text-sm text-foreground/80 leading-relaxed p-3 bg-black/40 rounded-xl">
                           {record.content}
                         </p>
                       </>
                     )}
                   </div>
                 ))}
               </div>
             </div>
           )}

           {activeTab === 'devices' && (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
               <div className="flex items-center justify-between">
                 <h3 className="font-bold text-lg">Connected Devices</h3>
                 <Button variant="outline" size="sm" className="h-8 rounded-full text-xs">Add New</Button>
               </div>
               
               <div className="space-y-4">
                 {MOCK_DEVICES.map(device => (
                   <div key={device.id} className="p-5 rounded-3xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-border/60 relative overflow-hidden">
                     <div className="absolute -right-6 -bottom-6 opacity-10">
                       <device.icon className="w-40 h-40" />
                     </div>
                     <div className="flex justify-between items-start mb-6">
                       <div className="flex items-center gap-3">
                         <div className="p-2.5 bg-background rounded-2xl shadow-sm border border-border/50 z-10">
                           <device.icon className="h-6 w-6 text-foreground" />
                         </div>
                         <div className="z-10">
                           <h4 className="font-semibold text-foreground text-sm">{device.name}</h4>
                           <p className={`text-xs ${device.active ? 'text-green-400' : 'text-muted-foreground'} flex items-center gap-1 mt-0.5`}>
                             {device.active && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />} 
                             {device.status}
                           </p>
                         </div>
                       </div>
                       <Badge variant="outline" className="bg-background/80 backdrop-blur border-border/80 text-xs">{device.battery}</Badge>
                     </div>
                     <div className="grid grid-cols-3 gap-2 relative z-10">
                       {device.metrics.map(metric => (
                         <div key={metric} className="bg-background/40 p-3 rounded-2xl text-center">
                           <p className="text-[10px] text-muted-foreground mb-1 uppercase tracking-wider">{metric}</p>
                           <p className="font-semibold text-xs">{device.active ? 'Active' : 'Offline'}</p>
                         </div>
                       ))}
                     </div>
                   </div>
                 ))}

                 <div className="p-5 rounded-3xl bg-zinc-900/50 border border-dashed border-border/80 flex flex-col items-center justify-center py-10 opacity-60 hover:opacity-100 transition-opacity">
                   <ShieldCheck className="h-10 w-10 text-muted-foreground mb-3" />
                   <p className="font-medium text-sm">Connect EMR System</p>
                   <p className="text-xs text-muted-foreground text-center mt-2 max-w-[200px]">Link your hospital portal to import past medical history automatically.</p>
                 </div>
               </div>
             </div>
           )}
        </div>

        {/* Bottom Navigation Mock */}
        <div className="absolute bottom-6 left-4 right-4 h-16 bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-around px-2 z-10 shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
           <button onClick={() => setActiveTab('home')} className={`p-3 rounded-full transition-all duration-300 ${activeTab === 'home' ? 'bg-white/10 text-green-400 flex-1 flex justify-center' : 'text-muted-foreground hover:text-white'}`}>
             <div className="flex items-center gap-2">
               <Activity className="h-6 w-6" />
               {activeTab === 'home' && <span className="text-sm font-medium pr-2">Home</span>}
             </div>
           </button>
           <button onClick={() => setActiveTab('records')} className={`p-3 rounded-full transition-all duration-300 ${activeTab === 'records' ? 'bg-white/10 text-purple-400 flex-1 flex justify-center' : 'text-muted-foreground hover:text-white'}`}>
             <div className="flex items-center gap-2">
               <FileText className="h-6 w-6" />
               {activeTab === 'records' && <span className="text-sm font-medium pr-2">Records</span>}
             </div>
           </button>
           <button onClick={() => setActiveTab('devices')} className={`p-3 rounded-full transition-all duration-300 ${activeTab === 'devices' ? 'bg-white/10 text-blue-400 flex-1 flex justify-center' : 'text-muted-foreground hover:text-white'}`}>
             <div className="flex items-center gap-2">
               <Smartphone className="h-6 w-6" />
               {activeTab === 'devices' && <span className="text-sm font-medium pr-2">Devices</span>}
             </div>
           </button>
        </div>
      </div>
    </div>
  )
}
