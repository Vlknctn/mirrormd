"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Download, Stethoscope, AlertTriangle, FileText, Activity, Brain, Clock, ChevronRight, HeartPulse, ShieldCheck, Globe, Users, Beaker } from "lucide-react"
import Link from "next/link"

const MOCK_REALTIME_PATIENTS = [
  { id: 'p1', name: "Alex Carter", code: "P1-8409", ward: "Ward 3A", status: "Critical", hr: 122, spo2: 96, alert: "Monitoring triggered alert 2 mins ago.", active: true },
  { id: 'p2', name: "Emma Stone", code: "P2-3312", ward: "Ward 1B", status: "Stable", hr: 68, spo2: 99, active: true },
  { id: 'p3', name: "Liam Chen", code: "P3-1102", ward: "ICU-2", status: "Critical", hr: 45, spo2: 91, alert: "Bradycardia episode detected.", active: true },
  { id: 'p4', name: "Sophia Martinez", code: "P4-9921", ward: "Ward 2C", status: "Stable", hr: 72, spo2: 98, active: true },
  { id: 'p5', name: "John Doe", code: "Remote", ward: "Home Care", status: "Syncing", hr: null, spo2: null, active: false },
  { id: 'p6', name: "Noah Williams", code: "Remote", ward: "Home Care", status: "Stable", hr: 65, spo2: 99, active: true }
]

const MOCK_CLUSTERS = [
  { id: 1, title: 'Neuropathy variant #4', description: 'Detected matching multi-modal signals in South America and Western Europe cohorts.', certainty: '92%', color: 'bg-accent', border: 'border-accent/20', bgContainer: 'bg-accent/10', textTitle: 'text-accent' },
  { id: 2, title: 'Post-viral Fatigue Syndrome', description: '15% spike in overlapping recovery timeline failures using standard protocols.', certainty: '78%', color: 'bg-orange-500', border: 'border-border/50', bgContainer: 'bg-background/50', textTitle: 'text-foreground' },
  { id: 3, title: 'Resistant Anemia Cluster', description: 'New localized concentration of non-responsive iron deficiency cases in urban centers.', certainty: '85%', color: 'bg-blue-500', border: 'border-blue-500/20', bgContainer: 'bg-blue-500/5', textTitle: 'text-blue-400' },
  { id: 4, title: 'Sleep Apnea / Bradycardia Link', description: 'Global timeline convergence showing apnea episodes immediately followed by HR drops.', certainty: '96%', color: 'bg-green-500', border: 'border-green-500/20', bgContainer: 'bg-green-500/5', textTitle: 'text-green-400' },
]

const MOCK_TIMELINE = [
  { id: 1, date: 'Today - Mar 28, 2026', title: 'Cognimemo Analysis Compiled', color: 'bg-primary', ring: 'ring-primary/20', bgContainer: 'bg-muted/30', border: 'border-border/40', text: 'text-foreground', 
    desc: 'AI matched patient profile to global cohort, suggesting immediate IV Iron Therapy.' },
  { id: 2, date: 'Mar 20, 2026', title: 'Lab Results Received', color: 'bg-red-500', ring: 'ring-red-500/20', bgContainer: 'bg-red-500/5', border: 'border-red-500/20', text: 'text-red-400/90', 
    desc: 'CBC showed Hemoglobin at 10.2 g/dL. Brain MRI clear.' },
  { id: 3, date: 'Mar 15, 2026', title: 'Symptom Escalation', color: 'bg-orange-500', ring: 'ring-orange-500/20', bgContainer: 'bg-muted/30', border: 'border-border/40', text: 'text-foreground', 
    desc: 'Patient reported severe fatigue affecting daily activities. Wearable continuous data alerted resting heart rate shift to 89 bpm.' },
  { id: 4, date: 'Mar 01, 2026', title: 'Initial Consultation', color: 'bg-muted-foreground', ring: 'ring-muted', bgContainer: 'bg-muted/30', border: 'border-border/40', text: 'text-foreground', 
    desc: 'Patient visited clinic complaining of mild tiredness and poor sleep. Initial wearable monitoring started.' },
  { id: 5, date: 'Feb 10, 2026', title: 'Preventative Checkup', color: 'bg-muted-foreground/50', ring: 'ring-transparent', bgContainer: 'bg-muted/10', border: 'border-border/20', text: 'text-muted-foreground', 
    desc: 'Metabolic panels returned normal. No action taken.' }
]

const MOCK_LABS = [
  { id: 1, title: 'Brain MRI', date: 'Mar 20, 2026', orderedBy: 'Dr. Miller', icon: Brain, status: 'Clear', statusClass: 'border-green-500/50 text-green-500 bg-green-500/10', iconColor: 'text-primary', iconBg: 'bg-primary/10',
    summary: 'Normal bilateral cerebral hemispheres. No evidence of acute infarction, hemorrhage, or mass effect.' },
  { id: 2, title: 'Complete Blood Count (CBC)', date: 'Mar 20, 2026', orderedBy: 'Dr. Miller', icon: Activity, status: 'Abnormal', statusClass: 'border-red-500/50 text-red-500 bg-red-500/10', iconColor: 'text-red-500', iconBg: 'bg-red-500/10', 
    details: [
      { label: 'Hemoglobin', value: '10.2 g/dL (Low)' },
      { label: 'Hematocrit', value: '32% (Low)' }
    ], wrapperClass: 'border-red-500/20 bg-red-500/5 hover:border-red-500/40' },
  { id: 3, title: 'Metabolic Panel', date: 'Feb 10, 2026', orderedBy: 'Dr. Miller', icon: Beaker, status: 'Normal', statusClass: 'border-muted-foreground text-muted-foreground bg-muted/20', iconColor: 'text-muted-foreground', iconBg: 'bg-muted/20',
    details: [
      { label: 'Glucose', value: '88 mg/dL' },
      { label: 'Calcium', value: '9.4 mg/dL' }
    ] }
]

const MOCK_COUNTRY_DATA = [
  { id: 1, flag: '🇺🇸', country: 'United States', patients: '1.24M', diagnosis: 'Iron Deficiency Anemia', stage: 'Treatment', stageColor: 'text-orange-400 bg-orange-500/10', protocol: 'IV Iron Infusion', outcome: '89% Recovery', outcomeColor: 'text-green-400' },
  { id: 2, flag: '🇩🇪', country: 'Germany', patients: '680K', diagnosis: 'Post-Viral Fatigue Syndrome', stage: 'Monitoring', stageColor: 'text-blue-400 bg-blue-500/10', protocol: 'Multi-disciplinary Review', outcome: '72% Improving', outcomeColor: 'text-green-400' },
  { id: 3, flag: '🇧🇷', country: 'Brazil', patients: '390K', diagnosis: 'Resistant Anemia', stage: 'Screening', stageColor: 'text-yellow-400 bg-yellow-500/10', protocol: 'Oral Iron + Monitoring', outcome: '45% Response', outcomeColor: 'text-orange-400' },
  { id: 4, flag: '🇯🇵', country: 'Japan', patients: '520K', diagnosis: 'Sleep Apnea / Bradycardia', stage: 'Diagnosed', stageColor: 'text-purple-400 bg-purple-500/10', protocol: 'CPAP Therapy', outcome: '93% Recovery', outcomeColor: 'text-green-400' },
  { id: 5, flag: '🇮🇳', country: 'India', patients: '2.1M', diagnosis: 'Iron Deficiency Anemia', stage: 'Screening', stageColor: 'text-yellow-400 bg-yellow-500/10', protocol: 'Dietary Intervention', outcome: '61% Response', outcomeColor: 'text-orange-400' },
  { id: 6, flag: '🇬🇧', country: 'United Kingdom', patients: '410K', diagnosis: 'Neuropathy Variant #4', stage: 'Treatment', stageColor: 'text-orange-400 bg-orange-500/10', protocol: 'B12 + Neurology Consult', outcome: '78% Improving', outcomeColor: 'text-green-400' },
]

const MOCK_PATHWAYS = [
  { id: 1, region: 'North America', activeNodes: '4.2M', trend: '+12%', status: 'Critical', statusColor: 'text-red-500', barColor: 'bg-red-500', progress: 85 },
  { id: 2, region: 'Western Europe', activeNodes: '3.8M', trend: '+5%', status: 'Elevated', statusColor: 'text-orange-500', barColor: 'bg-orange-500', progress: 65 },
  { id: 3, region: 'Asia Pacific', activeNodes: '5.1M', trend: '-2%', status: 'Stable', statusColor: 'text-green-500', barColor: 'bg-green-500', progress: 40 },
  { id: 4, region: 'South America', activeNodes: '1.1M', trend: '+18%', status: 'Emerging', statusColor: 'text-blue-500', barColor: 'bg-blue-500', progress: 25 },
]

export default function DoctorDesktop() {
  const [activeMenu, setActiveMenu] = useState('patient_profiles')

  return (
    <div className="min-h-screen flex bg-background/95">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border/50 bg-black/40 backdrop-blur-md flex flex-col">
        <div className="p-6">
          <Link href="/">
            <img src="/logo.svg" alt="logo" className="h-8 invert mb-8 drop-shadow-md" />
          </Link>
          <div className="space-y-4">
            <Button 
              variant="ghost" 
              onClick={() => setActiveMenu('patient_profiles')}
              className={`w-full justify-start ${activeMenu === 'patient_profiles' ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <UserIcon className="mr-2 h-4 w-4" /> Patient Profiles
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setActiveMenu('real_time_monitoring')}
              className={`w-full justify-start ${activeMenu === 'real_time_monitoring' ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Activity className="mr-2 h-4 w-4" /> Real-time Monitoring
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setActiveMenu('global_intelligence')}
              className={`w-full justify-start ${activeMenu === 'global_intelligence' ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Brain className="mr-2 h-4 w-4" /> Global Intelligence
            </Button>
          </div>
        </div>
        <div className="mt-auto p-4 border-t border-border/50">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>DR</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">Dr. Miller</p>
              <p className="text-xs text-muted-foreground">Neurology</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        {activeMenu === 'patient_profiles' && <PatientProfileView />}
        {activeMenu === 'real_time_monitoring' && <RealTimeMonitoringView />}
        {activeMenu === 'global_intelligence' && <GlobalIntelligenceView />}
        
      </main>
    </div>
  )
}

function PatientProfileView() {
  return (
    <div className="animate-in fade-in duration-500">
      <header className="flex items-center justify-between mb-8 z-10 relative">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Alex Carter</h1>
          <p className="text-muted-foreground">Patient ID: P1-8409 • Last updated: 2 mins ago</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="border-primary/20 hover:bg-primary/10">
            <Download className="mr-2 h-4 w-4" /> Export Report .PDF
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Stethoscope className="mr-2 h-4 w-4" /> Add Note
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8 z-10 relative">
        
        {/* Left Column (Main Info & Context) */}
        <div className="col-span-12 xl:col-span-8 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
              <CardContent className="p-4 flex flex-col">
                <span className="text-xs text-muted-foreground mb-1 mt-1">Age / Gender</span>
                <span className="text-2xl font-semibold">42, M</span>
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
              <CardContent className="p-4 flex flex-col">
                <span className="text-xs text-muted-foreground mb-1 mt-1">Blood Type</span>
                <span className="text-2xl font-semibold">O+</span>
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-card/60 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute right-0 bottom-0 p-2 opacity-10">
                <Activity className="h-10 w-10 text-red-500" />
              </div>
              <CardContent className="p-4 flex flex-col">
                <span className="text-xs text-muted-foreground mb-1 mt-1">Heart Rate</span>
                <span className="text-2xl font-semibold text-red-400">89 bpm</span>
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-card/60 backdrop-blur-sm border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
              <CardContent className="p-4 flex flex-col">
                <span className="text-xs text-orange-400/80 mb-1 flex items-center gap-1 mt-1"><AlertTriangle className="h-3 w-3"/> System Risk</span>
                <span className="text-2xl font-semibold text-orange-400">Anemia</span>
              </CardContent>
            </Card>
          </div>

          {/* Main Tabs */}
          <Tabs defaultValue="context" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-muted/50 p-1 mb-4">
              <TabsTrigger value="context">Cognimemo Context</TabsTrigger>
              <TabsTrigger value="history">Temporal History</TabsTrigger>
              <TabsTrigger value="labs">Lab & Imaging</TabsTrigger>
              <TabsTrigger value="notes">Doctor Notes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="context" className="space-y-4">
              <Card className="border-primary/20 bg-card/60 backdrop-blur-sm shadow-[0_0_20px_rgba(100,50,255,0.05)] overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-500 to-accent"></div>
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <Brain className="h-6 w-6 text-primary" /> Generated Patient Context
                      </CardTitle>
                      <CardDescription className="text-sm mt-1">MirrorMD synthesized context across multiple modalities.</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 shrink-0 self-start sm:self-center py-1">
                      High Confidence Match
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Modalities Used */}
                  <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-border/40">
                    <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider mr-2">Sources Analyzed:</span>
                    <Badge variant="secondary" className="bg-muted/50 rounded-md py-1"><Activity className="w-3.5 h-3.5 mr-1.5" /> Wearable (Apple Watch)</Badge>
                    <Badge variant="secondary" className="bg-muted/50 rounded-md py-1"><FileText className="w-3.5 h-3.5 mr-1.5" /> Labs (CBC)</Badge>
                    <Badge variant="secondary" className="bg-muted/50 rounded-md py-1"><Brain className="w-3.5 h-3.5 mr-1.5" /> MRI</Badge>
                  </div>

                  {/* Summary */}
                  <div className="bg-gradient-to-br from-primary/5 to-transparent p-5 rounded-xl border border-primary/10 relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-[0.03] transform group-hover:scale-110 transition-transform duration-700">
                      <Brain className="w-32 h-32" />
                    </div>
                    <h4 className="font-semibold flex items-center gap-2 text-foreground mb-3">
                      <Activity className="h-5 w-5 text-primary"/> Clinical Summary
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed relative z-10 max-w-[95%]">
                      Patient shows clear fatigue-related patterns over the past 3 weeks. Wearable data indicates significantly poor sleep accompanied by elevated resting heart rate. Recent lab results showing low hemoglobin directly correlate with the wearable anomalies.
                    </p>
                  </div>
                  
                  {/* Insights Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="flex flex-col gap-4">
                      <h4 className="font-medium text-foreground flex items-center gap-2 border-b border-border/40 pb-2">
                        <AlertTriangle className="h-4 w-4 text-orange-500"/> Critical Patterns Detected
                      </h4>
                      <div className="space-y-3">
                        <div className="group p-3 rounded-lg border border-orange-500/20 bg-orange-500/5 hover:bg-orange-500/10 transition-colors">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                            <span className="font-medium text-sm text-orange-500">Low Iron + Poor Sleep</span>
                          </div>
                          <p className="text-xs text-muted-foreground ml-4 leading-relaxed">Persisting pattern since Mar 01. Strongly correlated across two modalities.</p>
                        </div>
                        <div className="group p-3 rounded-lg border border-orange-500/20 bg-orange-500/5 hover:bg-orange-500/10 transition-colors">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                            <span className="font-medium text-sm text-orange-500">Elevated Resting HR Anomaly</span>
                          </div>
                          <p className="text-xs text-muted-foreground ml-4 leading-relaxed">Resting heart rate jumped from 62bpm to 89bpm average.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-4">
                      <h4 className="font-medium text-foreground flex items-center gap-2 border-b border-border/40 pb-2">
                        <Brain className="h-4 w-4 text-blue-500"/> AI Synthesized Explanations
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 rounded-lg border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-colors">
                          <div className="bg-blue-500/10 p-1.5 rounded-md mt-0.5 border border-blue-500/20">
                            <Activity className="h-4 w-4 text-blue-500" />
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-blue-500">Fatigue Causation Identified</h5>
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Fatigue strictly explained by the observed low hemoglobin compounding with sleep disruption.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 rounded-lg border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-colors">
                          <div className="bg-blue-500/10 p-1.5 rounded-md mt-0.5 border border-blue-500/20">
                            <Stethoscope className="h-4 w-4 text-blue-500" />
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-blue-500">Alternative Diagnosis Ruled Out</h5>
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Recent imaging confirms "no tumor detected", ruling out structural anomalies.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="labs">
              <Card className="border-border/40 bg-card/60 backdrop-blur-sm shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                     <FileText className="h-5 w-5 text-primary" /> Lab & Imaging Results
                  </CardTitle>
                  <CardDescription>Comprehensive overview of recent tests and scans.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="space-y-4">
                     {MOCK_LABS.map(lab => (
                       <div key={lab.id} className={`group flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border/50 rounded-lg transition-colors bg-background/50 ${lab.wrapperClass || 'hover:border-primary/30'}`}>
                          <div className="flex items-start gap-4 mb-3 sm:mb-0">
                            <div className={`${lab.iconBg} p-2 rounded-md`}><lab.icon className={`h-5 w-5 ${lab.iconColor}`} /></div>
                            <div>
                              <p className="font-semibold text-foreground">{lab.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{lab.date} • Ordered by {lab.orderedBy}</p>
                              {lab.summary && <p className="text-sm mt-2 text-foreground/80">{lab.summary}</p>}
                              {lab.details && (
                                <div className="mt-2 space-y-1">
                                  {lab.details.map((detail, idx) => (
                                    <div key={idx} className="flex justify-between text-sm gap-4">
                                      <span className="text-muted-foreground">{detail.label}</span>
                                      <span className="font-medium text-red-400">{detail.value}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 self-end sm:self-center">
                            <Badge variant="outline" className={`${lab.statusClass} py-1`}>{lab.status}</Badge>
                            <Button variant="ghost" size="sm" className="h-8"><Download className="h-4 w-4" /></Button>
                          </div>
                       </div>
                     ))}
                   </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card className="border-border/40 bg-card/60 backdrop-blur-sm shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                     <Clock className="h-5 w-5 text-primary" /> Temporal History Timeline
                  </CardTitle>
                  <CardDescription>Chronological sequence of symptoms, tests, and diagnoses.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative border-l border-primary/20 ml-3 md:ml-6 space-y-8 pb-4">
                    {MOCK_TIMELINE.map(event => (
                      <div key={event.id} className="relative pl-6">
                        <span className={`absolute -left-2 top-1.5 w-4 h-4 rounded-full ${event.color} ring-4 ${event.ring}`} />
                        <h4 className="font-semibold text-foreground text-sm">{event.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{event.date}</p>
                        <div className={`p-3 ${event.bgContainer} border ${event.border} rounded-md text-sm ${event.text}`}>
                          {event.desc}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="notes">
             <Card className="border-border/40 bg-card/60 backdrop-blur-sm shadow-md">
               <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                     <Stethoscope className="h-5 w-5 text-primary" /> Doctor Notes
                  </CardTitle>
               </CardHeader>
               <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <textarea
                      className="w-full min-h-[120px] p-4 rounded-lg bg-background/50 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/50 resize-none text-sm"
                      placeholder="Add a new clinical note..."
                    ></textarea>
                    <div className="flex justify-end">
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Note</Button>
                    </div>
                  </div>
                  
                  <Separator className="opacity-50" />
                  
                  <div className="space-y-4">
                    <h4 className="font-medium text-sm text-foreground mb-3">Previous Notes</h4>
                    <div className="p-4 rounded-lg bg-muted/20 border border-border/40">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-sm">Initial Consultation Note</span>
                        <span className="text-xs text-muted-foreground">Mar 01, 2026 • Dr. Miller</span>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        Patient complains of generalized fatigue and lack of energy. No pain. Sleep seems unrefreshing. Will initiate wearable monitoring and order a full panel plus brain MRI if symptoms persist to rule out structural causes, though primarily suspecting deficiency given dietary habits.
                      </p>
                    </div>
                  </div>
               </CardContent>
             </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column (Global Context) */}
        <div className="col-span-12 xl:col-span-4 space-y-8">
          <Card className="border-accent/30 bg-accent/5 backdrop-blur-sm shadow-[0_0_25px_rgba(255,255,255,0.02)] h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Brain className="h-5 w-5" /> Global Peer Insights
              </CardTitle>
              <CardDescription>
                Similar patient cohorts globally based on exact multi-modal embeddings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-background/50 border border-border/50 rounded-lg p-4">
                <h4 className="text-sm font-semibold mb-3 flex justify-between">
                  <span>Treatment Match</span>
                  <Badge variant="secondary" className="bg-accent/20 text-accent border-none">94% Similarity</Badge>
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Based on 4,200 global patients with identical patterns (low iron, high HR, poor sleep at similar age bracket).
                </p>
                <Separator className="my-3 opacity-50" />
                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-medium text-foreground">Most Effective Protocol:</span>
                    <p className="text-sm text-green-400 mt-1">IV Iron Infusion + Sleep Hygiene Therapy</p>
                    <p className="text-xs text-muted-foreground">Recovery time: ~2 weeks</p>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-foreground">Ineffective Protocol:</span>
                    <p className="text-sm text-red-400/80 mt-1">Oral Iron Supplements</p>
                    <p className="text-xs text-muted-foreground">Failure rate in identical cohort: 68%</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground p-3 border-l-2 border-accent/40 bg-accent/5">
                <span className="font-semibold text-accent/80">Opportunity Equality:</span> Leverage global intelligence to provide top-tier treatment decisions regardless of location.
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}

function RealTimeMonitoringView() {
  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 z-10 relative">
        <h1 className="text-3xl font-bold tracking-tight">Real-time Patient Monitoring</h1>
        <p className="text-muted-foreground mt-2">Live telemetry and continuous stream state across active patients.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MOCK_REALTIME_PATIENTS.map(patient => (
          <Card 
            key={patient.id} 
            className={`border-border/40 backdrop-blur-md relative overflow-hidden ${
              patient.status === 'Critical' ? 'border-red-500/30 bg-card/60 shadow-[0_0_20px_rgba(239,68,68,0.1)]' :
              patient.status === 'Syncing' ? 'bg-card/40 opacity-80' : 'bg-card/40'
            }`}
          >
            {patient.status === 'Critical' && (
              <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
            )}
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{patient.name}</CardTitle>
                  <CardDescription>{patient.code} • {patient.ward}</CardDescription>
                </div>
                <Badge variant="outline" className={`
                  ${patient.status === 'Critical' ? 'text-red-500 border-red-500/50 bg-red-500/10 animate-pulse' : ''}
                  ${patient.status === 'Stable' ? 'text-green-500 border-green-500/50 bg-green-500/10' : ''}
                  ${patient.status === 'Syncing' ? 'text-blue-500 border-blue-500/50 bg-blue-500/10' : ''}
                `}>{patient.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className={patient.status === 'Syncing' ? 'flex flex-col items-center justify-center py-10 space-y-4' : 'space-y-4 pt-2'}>
              {patient.status === 'Syncing' ? (
                <>
                  <Activity className="h-8 w-8 text-blue-500 animate-pulse" />
                  <p className="text-sm text-muted-foreground">Receiving device telemetry...</p>
                </>
              ) : (
                <>
                  <div className={`flex items-center justify-between p-3 rounded-lg border ${patient.status === 'Critical' ? 'bg-red-500/5 border-red-500/20' : 'bg-background/50 border-border/50'}`}>
                    <div className="flex items-center gap-2">
                      <HeartPulse className={`h-5 w-5 ${patient.status === 'Critical' ? 'text-red-500' : 'text-muted-foreground'}`} />
                      <span className="font-medium text-sm">Heart Rate</span>
                    </div>
                    <span className={`text-xl font-bold ${patient.status === 'Critical' ? 'text-red-400' : 'text-foreground'}`}>
                      {patient.hr}<span className="text-xs font-normal text-muted-foreground ml-1">bpm</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border/50">
                    <div className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-500" />
                      <span className="font-medium text-sm">SpO2</span>
                    </div>
                    <span className="text-xl font-bold text-foreground">
                      {patient.spo2}<span className="text-xs font-normal text-muted-foreground ml-1">%</span>
                    </span>
                  </div>
                  {patient.alert && (
                    <p className="text-xs text-muted-foreground mt-4 italic">{patient.alert}</p>
                  )}
                </>
              )}
            </CardContent>
            <CardFooter>
              {patient.status === 'Critical' ? (
                 <Button variant="secondary" className="w-full bg-red-500/10 text-red-500 hover:bg-red-500/20 border-none">View Details</Button>
              ) : patient.status === 'Stable' ? (
                 <Button variant="outline" className="w-full border-border/50">View Details</Button>
              ) : null}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

function GlobalIntelligenceView() {
  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 z-10 relative">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Global Intelligence Network</h1>
            <p className="text-muted-foreground mt-2">Macro-level epidemiological insights based on secure, anonymized global embeddings.</p>
          </div>
          <Badge className="bg-primary hover:bg-primary/90 text-sm py-1.5 px-4"><Globe className="mr-2 h-4 w-4"/> AI Network Active</Badge>
        </div>
      </header>

      {/* Country-Based Patient Overview */}
      <Card className="border-border/40 bg-card/60 backdrop-blur-md shadow-md mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5 text-primary"/> Country-Based Patient Processes</CardTitle>
              <CardDescription>Live anonymized cohort data per country — diagnosis type, treatment stage, and clinical outcome.</CardDescription>
            </div>
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5">{MOCK_COUNTRY_DATA.reduce((sum, c) => sum + parseFloat(c.patients), 0).toFixed(1)}M+ Patients</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left pb-3 text-muted-foreground font-medium">Country</th>
                  <th className="text-left pb-3 text-muted-foreground font-medium">Patients</th>
                  <th className="text-left pb-3 text-muted-foreground font-medium">Primary Diagnosis</th>
                  <th className="text-left pb-3 text-muted-foreground font-medium">Stage</th>
                  <th className="text-left pb-3 text-muted-foreground font-medium">Protocol</th>
                  <th className="text-left pb-3 text-muted-foreground font-medium">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {MOCK_COUNTRY_DATA.map(row => (
                  <tr key={row.id} className="hover:bg-muted/10 transition-colors">
                    <td className="py-3 font-medium">
                      <span className="mr-2 text-base">{row.flag}</span>{row.country}
                    </td>
                    <td className="py-3 text-muted-foreground font-mono">{row.patients}</td>
                    <td className="py-3 text-foreground/80">{row.diagnosis}</td>
                    <td className="py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${row.stageColor}`}>{row.stage}</span>
                    </td>
                    <td className="py-3 text-muted-foreground text-xs">{row.protocol}</td>
                    <td className={`py-3 font-semibold text-xs ${row.outcomeColor}`}>{row.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 border-border/40 bg-card/60 backdrop-blur-md shadow-md">
           <CardHeader>
             <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5 text-primary"/> Disease Pathway Heatmap</CardTitle>
             <CardDescription>Real-time correlation mapping of complex symptoms spreading globally.</CardDescription>
           </CardHeader>
           <CardContent>
              <div className="w-full h-[350px] bg-zinc-950/50 rounded-xl border border-border/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-screen" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="z-10 w-full h-full p-6 flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-3 overflow-y-auto pr-2 no-scrollbar">
                     <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4"><Activity className="h-4 w-4 text-primary"/> Regional Node Activity</h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                       {MOCK_PATHWAYS.map(pathway => (
                         <div key={pathway.id} className="bg-background/80 backdrop-blur-md p-3 rounded-lg border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-2">
                           <div className="flex justify-between items-center">
                             <span className="font-medium text-sm text-white">{pathway.region}</span>
                             <span className={`text-[10px] uppercase font-bold ${pathway.statusColor} bg-white/5 px-1.5 py-0.5 rounded`}>{pathway.status}</span>
                           </div>
                           <div className="flex justify-between text-xs text-muted-foreground mt-1">
                             <span>{pathway.activeNodes} nodes</span>
                             <span>{pathway.trend}</span>
                           </div>
                           <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-1">
                             <div className={`h-full ${pathway.barColor}`} style={{ width: `${pathway.progress}%` }} />
                           </div>
                         </div>
                       ))}
                     </div>
                  </div>
                  <div className="hidden md:flex flex-col items-center justify-center relative min-w-[180px]">
                     <div className="absolute w-[150px] h-[150px] bg-primary/20 rounded-full blur-[40px] animate-pulse" />
                     <div className="z-10 text-center bg-black/60 p-4 rounded-xl border border-white/10 backdrop-blur-md shadow-2xl">
                       <p className="text-3xl font-bold text-white mb-1">14.2M</p>
                       <p className="text-[10px] text-primary uppercase tracking-widest font-semibold">Nodes Synced</p>
                     </div>
                  </div>
                </div>
              </div>
           </CardContent>
        </Card>

        <Card className="col-span-1 border-accent/30 bg-accent/5 backdrop-blur-sm shadow-[0_0_25px_rgba(255,255,255,0.02)]">
           <CardHeader>
             <CardTitle className="text-accent flex items-center gap-2"><Users className="h-5 w-5"/> Emerging Clusters</CardTitle>
             <CardDescription>Anomalies detected in global cohort behaviors in the last 24h.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-4">
              {MOCK_CLUSTERS.map(cluster => (
                <div key={cluster.id} className={`p-4 rounded-xl border ${cluster.border} ${cluster.bgContainer}`}>
                   <div className="flex items-center gap-2 mb-2">
                     <span className={`w-2 h-2 rounded-full ${cluster.color} animate-pulse`} />
                     <h5 className={`font-semibold ${cluster.textTitle} leading-none`}>{cluster.title}</h5>
                   </div>
                   <p className="text-xs text-muted-foreground leading-relaxed mb-3">{cluster.description}</p>
                   <div className={`text-xs flex justify-between border-t ${cluster.border} pt-2 text-foreground/80`}>
                     <span>Certainty</span><span className="font-bold">{cluster.certainty}</span>
                   </div>
                </div>
              ))}
           </CardContent>
        </Card>
      </div>
    </div>
  )
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
