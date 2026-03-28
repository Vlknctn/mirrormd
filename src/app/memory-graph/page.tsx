"use client"

import React, { useCallback, useState } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  MiniMap,
  Controls,
  Background,
  Handle,
  Position,
  MarkerType
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft, X, Activity, Brain, FileText, User, Network, Heart, Dna, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data integrating Memory Types and Patient Information
const initialNodes = [
  // Root - Patient
  { 
    id: 'patient-root', position: { x: 50, y: 350 }, 
    data: { 
      label: 'Patient: Alex Mercer', 
      type: 'Patient Profile',
      details: 'Male, 42 years old. Chronic migraine patient with recent acute episodes.',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
      icon: User
    }, 
    type: 'custom', className: 'node-patient' 
  },

  // Working Memory Cluster
  { 
    id: 'working-memory', position: { x: 350, y: 100 }, 
    data: { 
      label: 'Working Memory', 
      type: 'Temporary / Current vitals',
      details: 'Heart rate 88bpm, BP 120/80. Currently experiencing mild headache.',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=400&fit=crop', // Medical vitals
      icon: Activity
    }, 
    type: 'custom', className: 'node-memory' 
  },
  { 
    id: 'wearable-stream', position: { x: 350, y: -20 }, 
    data: { 
      label: 'Live Telemetry', 
      type: 'Apple Watch Stream',
      details: 'Continuous HRV dropping over the last 4 hours. SpO2 stable at 98%.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop',
      icon: Heart
    }, 
    type: 'custom', className: 'node-memory' 
  },

  // Episodic Memory Cluster
  { 
    id: 'episodic-memory', position: { x: 350, y: 350 }, 
    data: { 
      label: 'Episodic Memory', 
      type: 'Past Events & Consultations',
      details: 'ER visit on Oct 12, 2023 for severe migraine aura. Treated with sumatriptan.',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=400&fit=crop', // Hospital corridor/event
      icon: Brain
    }, 
    type: 'custom', className: 'node-memory' 
  },
  { 
    id: 'historical-notes', position: { x: 350, y: 230 }, 
    data: { 
      label: 'Clinical Notes', 
      type: 'Physician Observations',
      details: 'Dr. Sarah noted extreme sensitivity to light during last month’s checkup.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop',
      icon: FileText
    }, 
    type: 'custom', className: 'node-memory' 
  },

  // Semantic Memory Cluster
  { 
    id: 'semantic-memory', position: { x: 350, y: 600 }, 
    data: { 
      label: 'Semantic Memory', 
      type: 'Factual Medical Data',
      details: 'Allergic to Penicillin. Blood Type O+. Family history of hypertension.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop', // Medical record
      icon: Database
    }, 
    type: 'custom', className: 'node-memory' 
  },
  { 
    id: 'genetic-data', position: { x: 350, y: 720 }, 
    data: { 
      label: 'Genetic Markers', 
      type: 'Genomic Sequencing',
      details: 'MTHFR gene mutation detected. High risk for folate deficiency.',
      image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=400&fit=crop',
      icon: Dna
    }, 
    type: 'custom', className: 'node-memory' 
  },

  // Synthesized/Connection
  { 
    id: 'insight', position: { x: 750, y: 250 }, 
    data: { 
      label: 'Primary Synthesized Insight', 
      type: 'Acute Phase Detection',
      details: 'Patient exhibits signs of stress-induced migraines triggered by compounding acute factors. Suggesting a review of current medication efficacy.',
      image: 'https://images.unsplash.com/photo-1620662657375-9e671eeaf0e4?w=400&h=400&fit=crop', // AI/Brain
      icon: Brain
    }, 
    type: 'customInsight', className: 'node-insight' 
  },
  { 
    id: 'insight-2', position: { x: 750, y: 500 }, 
    data: { 
      label: 'Preventative Vector', 
      type: 'Long-term Holistic Correlation',
      details: 'Genetic MTHFR marker combined with recent physiological stress indicates targeted folate supplementation may reduce cluster headache frequency.',
      image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&h=400&fit=crop', // AI/Brain
      icon: Network
    }, 
    type: 'customInsight', className: 'node-insight' 
  },
];

const initialEdges = [
  // Core Connections
  { id: 'e-root-working', source: 'patient-root', target: 'working-memory', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
  { id: 'e-root-wearable', source: 'patient-root', target: 'wearable-stream', animated: true, style: { stroke: '#3b82f6', strokeWidth: 1.5 } },
  { id: 'e-root-episodic', source: 'patient-root', target: 'episodic-memory', animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
  { id: 'e-root-notes', source: 'patient-root', target: 'historical-notes', animated: true, style: { stroke: '#8b5cf6', strokeWidth: 1.5 } },
  { id: 'e-root-semantic', source: 'patient-root', target: 'semantic-memory', animated: true, style: { stroke: '#ec4899', strokeWidth: 2 } },
  { id: 'e-root-genetic', source: 'patient-root', target: 'genetic-data', animated: true, style: { stroke: '#ec4899', strokeWidth: 1.5 } },
  
  // Synthesis Connections (Primary)
  { id: 'e-working-insight', source: 'working-memory', target: 'insight', animated: true, style: { stroke: '#10b981', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
  { id: 'e-wearable-insight', source: 'wearable-stream', target: 'insight', animated: true, style: { stroke: '#10b981', strokeWidth: 1.5 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
  { id: 'e-episodic-insight', source: 'episodic-memory', target: 'insight', animated: true, style: { stroke: '#10b981', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
  { id: 'e-notes-insight', source: 'historical-notes', target: 'insight', animated: true, style: { stroke: '#10b981', strokeWidth: 1.5 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
  
  // Synthesis Connections (Secondary)
  { id: 'e-semantic-insight2', source: 'semantic-memory', target: 'insight-2', animated: true, style: { stroke: '#10b981', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
  { id: 'e-genetic-insight2', source: 'genetic-data', target: 'insight-2', animated: true, style: { stroke: '#10b981', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
  { id: 'e-episodic-insight2', source: 'episodic-memory', target: 'insight-2', animated: true, style: { stroke: '#10b981', strokeWidth: 1.5, strokeDasharray: '5 5' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' } },
];

const CustomNode = ({ data, isConnectable }: any) => {
  const Icon = data.icon || Activity;
  return (
    <div className="px-5 py-3 shadow-xl rounded-xl border border-zinc-700 bg-zinc-900/90 text-sm font-semibold text-zinc-200 min-w-[180px] backdrop-blur-md cursor-pointer hover:border-zinc-500 transition-colors">
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
      <div className="flex items-center gap-3">
        <div className="p-2 bg-zinc-800 rounded-lg text-primary">
          <Icon size={18} />
        </div>
        <div className="flex flex-col">
          <span>{data.label}</span>
          {data.type && <span className="text-[10px] text-zinc-400 font-normal">{data.type}</span>}
        </div>
      </div>
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
    </div>
  );
};

const InsightNode = ({ data, isConnectable }: any) => {
  const Icon = data.icon || Brain;
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="px-6 py-4 shadow-[0_0_30px_rgba(16,185,129,0.2)] rounded-2xl border-2 border-emerald-500/50 bg-emerald-950/80 text-sm font-bold text-emerald-100 min-w-[200px] backdrop-blur-md cursor-pointer hover:border-emerald-400 transition-colors"
    >
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
      <div className="flex items-center gap-3">
        <div className="p-2 bg-emerald-900/50 rounded-lg text-emerald-400">
          <Icon size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-emerald-300">{data.label}</span>
          {data.type && <span className="text-[11px] text-emerald-500 font-normal">{data.type}</span>}
        </div>
      </div>
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
    </motion.div>
  );
};

const nodeTypes = {
  custom: CustomNode,
  customInsight: InsightNode
};

export default function MemoryGraphPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes as any);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<any | null>(null);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onNodeClick = useCallback((event: React.MouseEvent, node: any) => {
    setSelectedNode(node.data);
  }, []);

  return (
    <div className="w-full h-screen bg-black/95 relative text-white flex flex-col overflow-hidden">
      <div className="absolute top-0 left-0 w-full z-10 p-6 pointer-events-none">
        {/* Back Button - sol */}
        <div className="pointer-events-auto absolute top-6 left-6">
          <Link href="/" className="text-muted-foreground hover:text-white flex items-center gap-2 bg-black/50 p-2 px-4 rounded-xl backdrop-blur-md border border-white/5 transition-colors hover:bg-black/70">
             <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
        {/* Başlık - tam orta */}
        <div className="flex justify-center">
          <div className="pointer-events-auto bg-black/50 border border-white/10 backdrop-blur-md p-2.5 px-6 rounded-xl shadow-2xl">
            <h1 className="text-xl font-bold text-white">
              Patient Digital Twin Layer
            </h1>
          </div>
        </div>
      </div>
      
      <div className="flex-1 w-full h-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900 to-black"
        >
          <Background color="#444" gap={20} size={1} />
          <Controls className="!bg-zinc-900 border-zinc-800 !fill-white shadow-xl rounded-xl overflow-hidden" />
        </ReactFlow>


      </div>

      {/* Left Detail Card / Sidebar */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -400, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-28 left-6 z-20 w-80"
          >
            <Card className="bg-zinc-950/80 border-border/50 backdrop-blur-xl shadow-2xl overflow-hidden rounded-2xl">
              <div className="relative h-48 w-full bg-zinc-900">
                {selectedNode.image && (
                  <img 
                    src={selectedNode.image} 
                    alt={selectedNode.label} 
                    className="w-full h-full object-cover opacity-80 mix-blend-screen"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 to-transparent" />
                <button 
                  onClick={() => setSelectedNode(null)}
                  className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white/70 hover:text-white backdrop-blur-md transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <CardHeader className="-mt-8 relative z-10 pb-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold tracking-wider uppercase border border-primary/20">
                    {selectedNode.type}
                  </span>
                </div>
                <CardTitle className="text-xl text-white font-bold leading-tight">
                  {selectedNode.label}
                </CardTitle>
                <CardDescription className="text-zinc-400 text-sm mt-1">
                  Node Details & Information
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-sm text-zinc-300 leading-relaxed shadow-inner">
                  {selectedNode.details}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
