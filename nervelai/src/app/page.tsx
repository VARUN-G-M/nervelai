'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Cpu,
  Sparkles,
  ArrowRight,
  Layers,
  ShoppingBag,
  Video,
  Play,
  Zap,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Sliders,
  Shield,
  Activity,
  Code2,
  Wrench,
  Lightbulb
} from 'lucide-react';
import { getFeaturedProjects } from '@/data/projects';

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="relative overflow-hidden bg-white text-gray-900 pt-16">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        {/* Release Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-nervel-700 text-xs sm:text-sm font-medium mb-8 hover:bg-blue-100/60 transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-nervel-600 animate-pulse" />
          <span>Announcing Nervelai 2.0 • Real-World IoT Virtual Simulation Platform</span>
          <ChevronRight className="w-3.5 h-3.5 text-nervel-600" />
        </motion.div>

        {/* Big Bold Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-gray-950 max-w-5xl mx-auto leading-[1.08]"
        >
          Turn Real-World IoT Ideas into <span className="bg-gradient-to-r from-nervel-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">Virtual Working Models</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto font-normal leading-relaxed"
        >
          Design circuits, simulate sensors and actuators in real-time, source components with 1-click links on Amazon & Flipkart, and follow step-by-step AI video tutorials to assemble.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/projects"
            className="px-8 py-4 rounded-2xl bg-gray-950 hover:bg-nervel-600 text-white font-semibold text-base transition-all duration-300 shadow-xl hover:shadow-nervel-600/30 flex items-center gap-2 group"
          >
            <span>Explore Pre-built Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/ai-generator"
            className="px-8 py-4 rounded-2xl bg-white text-gray-900 font-semibold text-base border border-gray-200 hover:border-gray-300 hover:bg-gray-50/80 transition-all duration-200 shadow-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-nervel-600" />
            <span>Generate with AI</span>
          </Link>
        </motion.div>

        {/* Live Simulator Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-5xl mx-auto rounded-3xl border border-gray-200/80 bg-white p-3 sm:p-4 shadow-2xl ring-1 ring-gray-950/5"
        >
          <div className="bg-slate-950 rounded-2xl p-6 sm:p-8 text-left text-white relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">nervelai-simulator // live_interactive_circuit.iot</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                VIRTUAL ENGINE READY
              </div>
            </div>

            {/* Interactive Preview Mock */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-2 text-blue-400 mb-2 font-mono text-xs">
                  <Cpu className="w-4 h-4" /> ATmega328P Microcontroller
                </div>
                <p className="text-xs text-slate-400">Running C++ loop at 16MHz. Monitoring digital Pin 2 for sensor pulse.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-blue-500/40 shadow-lg shadow-blue-500/10">
                <div className="flex items-center gap-2 text-emerald-400 mb-2 font-mono text-xs">
                  <Activity className="w-4 h-4" /> AI Vision & PIR Sensor
                </div>
                <p className="text-xs text-slate-300">Live human presence detected. Signal HIGH dispatched.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/40 shadow-lg shadow-amber-500/10">
                <div className="flex items-center gap-2 text-amber-400 mb-2 font-mono text-xs">
                  <Zap className="w-4 h-4" /> 5V Relay & Illuminator
                </div>
                <p className="text-xs text-amber-300 font-semibold">Light Module: GLOWING (100% Brightness)</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
              <span>Interactive Breadboard + Real-time Serial Logs + Step-by-Step AI Guidance</span>
              <Link href="/projects/smart-motion-light" className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                Launch Full Simulator <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Metrics Bar */}
      <section className="border-y border-gray-100 bg-gray-50/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-gray-950">100%</div>
            <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">In-Browser Circuit Simulation</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-nervel-600">Amazon & Flipkart</div>
            <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">Direct Component Sourcing</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-gray-950">AI Prompt Engine</div>
            <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">Instant Idea-to-Circuit Generator</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-nervel-600">AI Video Steps</div>
            <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">Guided Assembly for Students</div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-nervel-600 uppercase mb-3">
            Simple 4-Step Pipeline
          </h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-gray-950 tracking-tight">
            How Nervelai Bridges Virtual & Real
          </p>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            From the initial spark of an idea to physical hardware sitting on your desk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: '01',
              title: 'Dream or Pick',
              desc: 'Select from pre-built projects like Smart Home & Weather Stations, or type a custom prompt in our AI Generator.',
              icon: Lightbulb,
              color: 'text-blue-600 bg-blue-50',
            },
            {
              step: '02',
              title: 'Virtual Simulator',
              desc: 'Interact with sensors, toggle motion, adjust moisture sliders, and watch LEDs glow on the virtual breadboard.',
              icon: Cpu,
              color: 'text-indigo-600 bg-indigo-50',
            },
            {
              step: '03',
              title: 'Source Parts',
              desc: 'Check the exact bill of materials with instant 1-click links to purchase parts on Amazon, Flipkart, and Robu.in.',
              icon: ShoppingBag,
              color: 'text-emerald-600 bg-emerald-50',
            },
            {
              step: '04',
              title: 'Build & Flash',
              desc: 'Follow curated AI video tutorials and copy verified Arduino C++ code to complete your physical build.',
              icon: Wrench,
              color: 'text-purple-600 bg-purple-50',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-white border border-gray-200/80 hover:border-nervel-500/40 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="text-xs font-mono font-bold text-gray-400 mb-4">{item.step}</div>
              <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold text-nervel-600 uppercase tracking-widest">Ready to Explore</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mt-1">Curated IoT Working Models</h2>
            </div>
            <Link
              href="/projects"
              className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-nervel-600 hover:text-nervel-700"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="group flex flex-col bg-white rounded-3xl border border-gray-200/80 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Visual Top Header */}
                <div className="h-44 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 flex flex-col justify-between text-white relative">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{project.duration}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-mono">Difficulty: {project.difficulty}</span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-gray-600 line-clamp-3 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                      <span>{project.components.length} Components</span>
                      <span className="font-semibold text-gray-900">{project.totalCost}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/simulator/${project.id}`}
                        className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current text-emerald-400" />
                        Simulate
                      </Link>
                      <Link
                        href={`/projects/${project.id}`}
                        className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold text-center transition-colors"
                      >
                        Build Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Generator Teaser Banner */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-400/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Prompt-to-IoT Engine
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              &quot;Make me a light using Arduino with a camera when it detects a person.&quot;
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg">
              Type your dream concept. Nervelai compiles the hardware schematics, connects virtual wires, writes Arduino code, and creates buy links in seconds.
            </p>
            <div className="mt-8">
              <Link
                href="/ai-generator"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-gray-950 font-bold hover:bg-blue-50 transition-colors shadow-lg"
              >
                <span>Try AI Idea Generator Free</span>
                <ArrowRight className="w-4 h-4 text-nervel-600" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
