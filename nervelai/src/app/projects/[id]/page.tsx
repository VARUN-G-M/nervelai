'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  ShoppingBag,
  Video,
  Code2,
  Cpu,
  Layers,
  Copy,
  Check,
  ExternalLink,
  Clock,
  Sparkles,
  CheckCircle2,
  Tv
} from 'lucide-react';
import { getProjectById } from '@/data/projects';
import { SimulatorCanvas } from '@/components/simulator/SimulatorCanvas';

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params?.id as string;
  const project = getProjectById(projectId);

  const [activeTab, setActiveTab] = useState<'overview' | 'simulator' | 'components' | 'steps' | 'code'>('simulator');
  const [copiedCode, setCopiedCode] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <h2 className="text-2xl font-bold text-gray-900">Project Not Found</h2>
        <p className="text-gray-500 mt-2">The requested IoT project does not exist.</p>
        <Link href="/projects" className="mt-4 px-4 py-2 bg-nervel-600 text-white rounded-xl text-sm">
          Return to Projects
        </Link>
      </div>
    );
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(project.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-20 pb-24">
      {/* Top Banner Navigation */}
      <div className="border-b border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </div>

      {/* Project Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-nervel-700 border border-blue-200">
                {project.category}
              </span>
              <span className="text-xs font-mono text-gray-400">•</span>
              <span className="text-xs font-mono text-gray-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {project.duration}
              </span>
              <span className="text-xs font-mono text-gray-400">•</span>
              <span className="text-xs font-mono text-emerald-600 font-semibold">
                Est. Cost: {project.totalCost}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight">
              {project.title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'simulator'
                  ? 'bg-slate-950 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Play className="w-4 h-4 fill-current text-emerald-400" />
              <span>Simulate Model</span>
            </button>

            <button
              onClick={() => setActiveTab('components')}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'components'
                  ? 'bg-nervel-600 text-white shadow-lg shadow-nervel-600/20'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Buy Parts</span>
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 sm:gap-2 mt-8 border-b border-gray-200 overflow-x-auto scrollbar-none">
          {[
            { id: 'simulator', label: 'Interactive Simulator', icon: Play },
            { id: 'overview', label: 'How It Works', icon: Cpu },
            { id: 'components', label: 'Components & Store Links', icon: ShoppingBag },
            { id: 'steps', label: 'Video Steps & Assembly', icon: Video },
            { id: 'code', label: 'Arduino Code', icon: Code2 },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-nervel-600 text-nervel-600'
                    : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                <tab.icon className={`w-4 h-4 ${isActive ? 'text-nervel-600' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* SIMULATOR TAB */}
        {activeTab === 'simulator' && (
          <div className="space-y-6">
            <SimulatorCanvas
              nodes={project.simulatorNodes}
              wires={project.simulatorWires}
              projectTitle={project.title}
            />

            <div className="p-6 rounded-2xl bg-blue-50/60 border border-blue-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Hardware Ready to Build?</h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  Check out the verified bill of materials with Amazon and Flipkart links.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('components')}
                className="px-5 py-2.5 rounded-xl bg-nervel-600 hover:bg-nervel-700 text-white text-xs font-semibold shadow-md shadow-nervel-600/20"
              >
                Inspect Components List
              </button>
            </div>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="p-8 rounded-3xl bg-white border border-gray-200">
                <h3 className="text-xl font-bold text-gray-950 mb-4">Project Overview</h3>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {project.longDescription}
                </p>

                <h4 className="text-base font-bold text-gray-950 mt-8 mb-3">Logic & Execution Flow</h4>
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-sm text-gray-700 leading-relaxed font-mono">
                  {project.howItWorks}
                </div>

                <h4 className="text-base font-bold text-gray-950 mt-8 mb-3">Circuit Connections Summary</h4>
                <div className="p-4 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xs leading-relaxed">
                  {project.circuitDescription}
                </div>
              </div>
            </div>

            {/* Right sidebar quick stats */}
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-gray-50 border border-gray-200">
                <h4 className="font-bold text-gray-900 text-sm mb-4">Build Specifications</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-500">Difficulty</span>
                    <span className="font-semibold text-gray-900">{project.difficulty}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-500">Estimated Duration</span>
                    <span className="font-semibold text-gray-900">{project.duration}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-500">Component Count</span>
                    <span className="font-semibold text-gray-900">{project.components.length} parts</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-500">Approximate Budget</span>
                    <span className="font-bold text-emerald-600">{project.totalCost}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* COMPONENTS & STORE LINKS TAB */}
        {activeTab === 'components' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-200 gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-950">Required Bill of Materials</h3>
                <p className="text-xs text-gray-500 mt-1">
                  All components can be ordered directly from verified Indian & Global eCommerce stores.
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                Estimated Total: {project.totalCost}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.components.map((comp) => (
                <div
                  key={comp.id}
                  className="p-6 rounded-3xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className="font-bold text-gray-900 text-base">{comp.name}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {comp.type}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">{comp.description}</p>

                    {/* Specs pill list */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {Object.entries(comp.specs).map(([k, v]) => (
                        <span key={k} className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                          {k}: {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Purchase Links */}
                  <div className="pt-4 border-t border-gray-100">
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                      Where to Buy:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {comp.purchaseLinks.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-800 transition-colors"
                        >
                          <span>{link.icon}</span>
                          <span>{link.platform}</span>
                          <span className="text-emerald-600 font-mono font-bold">{link.price}</span>
                          <ExternalLink className="w-3 h-3 text-gray-400 ml-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIDEO STEPS TAB */}
        {activeTab === 'steps' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="p-6 rounded-3xl bg-blue-50/50 border border-blue-200/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Step-by-Step Guided Build Process</h3>
                  <p className="text-xs text-gray-600">Follow the numbered procedure and click on videos for assembly visual tutorials.</p>
                </div>
              </div>
              <span className="text-xs font-mono text-nervel-700 font-bold">
                {completedSteps.length} / {project.steps.length} Steps Done
              </span>
            </div>

            <div className="space-y-6">
              {project.steps.map((st) => {
                const isDone = completedSteps.includes(st.step);
                return (
                  <div
                    key={st.step}
                    className={`p-6 rounded-3xl border transition-all ${
                      isDone ? 'bg-emerald-50/30 border-emerald-200' : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => toggleStep(st.step)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                            isDone ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {isDone ? <Check className="w-4 h-4" /> : st.step}
                        </button>
                        <div>
                          <h4 className="font-bold text-gray-900 text-base">{st.title}</h4>
                          <p className="text-xs text-gray-600 mt-1 leading-relaxed">{st.description}</p>

                          <ul className="mt-3 space-y-1.5">
                            {st.details.map((detail, dIdx) => (
                              <li key={dIdx} className="text-xs text-gray-700 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="text-[11px] font-mono text-gray-400">{st.duration}</span>
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(st.videoKeywords)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold flex items-center gap-1.5 border border-red-200 transition-colors"
                        >
                          <Tv className="w-3.5 h-3.5" />
                          <span>AI Video Tutorial</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CODE TAB */}
        {activeTab === 'code' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2">
              <div>
                <h3 className="font-bold text-gray-900 text-base">Arduino C++ Source Code</h3>
                <p className="text-xs text-gray-500">Flash this code directly via the Arduino IDE.</p>
              </div>
              <button
                onClick={handleCopyCode}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-800 transition-colors"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedCode ? 'Copied to Clipboard!' : 'Copy Sketch'}
              </button>
            </div>

            <div className="rounded-3xl bg-slate-950 p-6 overflow-x-auto border border-slate-800 text-xs font-mono text-slate-200 shadow-xl leading-relaxed">
              <pre>{project.codeSnippet}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
