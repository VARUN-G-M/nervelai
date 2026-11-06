'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, Sparkles, Cpu, ChevronRight, Layers } from 'lucide-react';
import { projects } from '@/data/projects';
import { SimulatorCanvas } from '@/components/simulator/SimulatorCanvas';

export default function SimulatorPage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0].id);
  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 mb-8 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-nervel-400 mb-1">
              <Cpu className="w-4 h-4" />
              <span>Nervelai Interactive Lab Engine</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Virtual IoT Breadboard Simulator
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Live emulation of circuit connections, microcontrollers, real-time sensor stimuli, and digital logic analyzer.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-400 whitespace-nowrap">Select Project:</label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Simulator Component */}
        <div className="space-y-8">
          <SimulatorCanvas
            nodes={currentProject.simulatorNodes}
            wires={currentProject.simulatorWires}
            projectTitle={currentProject.title}
          />

          {/* Quick Action Navigation */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white text-sm">Want to assemble this in the real world?</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Inspect bill of materials with Amazon/Flipkart links and follow guided video tutorials.
              </p>
            </div>
            <Link
              href={`/projects/${currentProject.id}`}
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
