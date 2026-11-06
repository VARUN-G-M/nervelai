'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Cpu,
  Layers,
  ShoppingBag,
  Video,
  Code2,
  Play,
  RotateCcw,
  Zap,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Clock,
  Tv
} from 'lucide-react';
import { generateProjectFromPrompt } from '@/lib/ai-engine';
import { IoTProject } from '@/data/projects';
import { SimulatorCanvas } from '@/components/simulator/SimulatorCanvas';

const samplePrompts = [
  'Make me a light using the arduino with the camera when the camera detect the person the light must be glow',
  'Automated plant watering system with soil moisture sensor and 5V water pump',
  'Ultrasonic intruder detector with buzzer alarm and red warning strobe',
  'Smart temperature fan controller with DHT11 sensor and LCD screen',
  'Smart street lighting system that dims at night and ramps to 100% when cars pass',
];

export default function AiGeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState(0);
  const [generatedProject, setGeneratedProject] = useState<IoTProject | null>(null);
  const [activeTab, setActiveTab] = useState<'simulator' | 'components' | 'steps' | 'code'>('simulator');

  const stages = [
    'Parsing natural language intent & peripheral requirements...',
    'Synthesizing MCU pinout mapping & voltage regulators...',
    'Generating interactive breadboard simulator schematics...',
    'Fetching pricing links across Amazon, Flipkart & Robu...',
    'Compiling verified Arduino C++ firmware...',
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedProject(null);
    setGenerationStage(0);

    let stageIdx = 0;
    const interval = setInterval(() => {
      stageIdx++;
      if (stageIdx < stages.length) {
        setGenerationStage(stageIdx);
      } else {
        clearInterval(interval);
        const result = generateProjectFromPrompt(prompt);
        setGeneratedProject(result);
        setIsGenerating(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-nervel-700 text-xs font-semibold mb-3 border border-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-nervel-600 animate-spin" />
            <span>Generative IoT Engine</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight">
            Turn Any IoT Prompt into a Virtual Model
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-600 leading-relaxed">
            Type your project in plain words. Nervelai will build the interactive virtual circuit, calculate store prices, write the Arduino sketch, and curate guided video steps.
          </p>
        </div>

        {/* Prompt Input Box */}
        <div className="p-4 sm:p-6 rounded-3xl bg-white border border-gray-200 shadow-xl ring-1 ring-gray-950/5 mb-8">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            Describe your IoT Idea:
          </label>
          <div className="relative">
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Make me a light using the arduino with the camera when the camera detect the person the light must be glow..."
              className="w-full p-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-nervel-500/20 focus:border-nervel-500 text-sm sm:text-base leading-relaxed transition-all resize-none"
            />
          </div>

          {/* Quick Prompt Ideas */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-gray-400">Try sample prompt:</span>
            {samplePrompts.slice(0, 3).map((sp, idx) => (
              <button
                key={idx}
                onClick={() => setPrompt(sp)}
                className="text-left text-xs px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors truncate max-w-xs"
              >
                &ldquo;{sp.slice(0, 42)}...&rdquo;
              </button>
            ))}
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="px-8 py-3.5 rounded-2xl bg-nervel-600 hover:bg-nervel-700 disabled:opacity-50 text-white font-bold text-sm transition-all shadow-lg shadow-nervel-600/25 flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Model...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Working Model</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Loading Progress State */}
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 text-center space-y-4 my-8"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto animate-pulse">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">AI Neural Engine Active</h3>
            <p className="text-xs font-mono text-emerald-400">
              {stages[generationStage]}
            </p>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden max-w-md mx-auto">
              <div
                className="bg-blue-500 h-full transition-all duration-300"
                style={{ width: `${((generationStage + 1) / stages.length) * 100}%` }}
              />
            </div>
          </motion.div>
        )}

        {/* Generated Output Showcase */}
        {generatedProject && !isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Generated Project Header Card */}
            <div className="p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    AI Model Synthesized
                  </span>
                  <span className="text-xs font-mono text-slate-400">•</span>
                  <span className="text-xs font-mono text-slate-400">{generatedProject.duration}</span>
                  <span className="text-xs font-mono text-slate-400">•</span>
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    Est. Cost: {generatedProject.totalCost}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {generatedProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
                  {generatedProject.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    setPrompt('');
                    setGeneratedProject(null);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  New Prompt
                </button>
              </div>
            </div>

            {/* Generated Model Tabs */}
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              {[
                { id: 'simulator', label: 'Virtual Simulator', icon: Play },
                { id: 'components', label: 'Components & Store Links', icon: ShoppingBag },
                { id: 'steps', label: 'AI Video Steps', icon: Video },
                { id: 'code', label: 'Firmware Code', icon: Code2 },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive ? 'bg-gray-950 text-white' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content per tab */}
            {activeTab === 'simulator' && (
              <div className="space-y-4">
                <SimulatorCanvas
                  nodes={generatedProject.simulatorNodes}
                  wires={generatedProject.simulatorWires}
                  projectTitle={generatedProject.title}
                />
              </div>
            )}

            {activeTab === 'components' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {generatedProject.components.map((comp) => (
                  <div
                    key={comp.id}
                    className="p-6 rounded-3xl bg-white border border-gray-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h4 className="font-bold text-gray-900 text-base">{comp.name}</h4>
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          {comp.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-4">{comp.description}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                        eCommerce Purchase Links:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {comp.purchaseLinks.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-800"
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
            )}

            {activeTab === 'steps' && (
              <div className="space-y-4">
                {generatedProject.steps.map((st) => (
                  <div key={st.step} className="p-6 rounded-3xl bg-white border border-gray-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center">
                          {st.step}
                        </span>
                        <div>
                          <h4 className="font-bold text-gray-900 text-base">{st.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{st.description}</p>
                          <ul className="mt-3 space-y-1">
                            {st.details.map((dt, dIdx) => (
                              <li key={dIdx} className="text-xs text-gray-700 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                <span>{dt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <a
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(st.videoKeywords)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold flex items-center gap-1.5 border border-red-200 transition-colors whitespace-nowrap"
                      >
                        <Tv className="w-3.5 h-3.5" />
                        <span>AI Video Tutorial</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'code' && (
              <div className="rounded-3xl bg-slate-950 p-6 overflow-x-auto border border-slate-800 text-xs font-mono text-slate-200">
                <pre>{generatedProject.codeSnippet}</pre>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
