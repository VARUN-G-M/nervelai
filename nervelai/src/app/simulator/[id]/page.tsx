'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Cpu, ChevronRight } from 'lucide-react';
import { getProjectById } from '@/data/projects';
import { SimulatorCanvas } from '@/components/simulator/SimulatorCanvas';

export default function ProjectSimulatorPage() {
  const params = useParams();
  const projectId = params?.id as string;
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center pt-20">
        <h2 className="text-xl font-bold">Simulator Model Not Found</h2>
        <Link href="/simulator" className="mt-4 px-4 py-2 bg-blue-600 rounded-xl text-xs">
          Open Lab Simulator
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-800">
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Project Overview</span>
          </Link>
          <span className="text-xs font-mono text-emerald-400">
            Hardware Emulation Active
          </span>
        </div>

        <div className="space-y-8">
          <SimulatorCanvas
            nodes={project.simulatorNodes}
            wires={project.simulatorWires}
            projectTitle={project.title}
          />

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white text-sm">Ready to build this project physically?</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Inspect components with store buy links (Amazon / Flipkart) and guided assembly steps.
              </p>
            </div>
            <Link
              href={`/projects/${project.id}`}
              className="px-6 py-3 rounded-xl bg-nervel-600 hover:bg-nervel-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>View Hardware Parts & Instructions</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
