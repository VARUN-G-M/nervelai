'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  Terminal,
  Cpu,
  Eye,
  Sliders,
  Activity,
  Layers,
  Sparkles,
  Info,
  Maximize2
} from 'lucide-react';
import { SimulatorNode, SimulatorWire } from '@/data/projects';

interface SimulatorCanvasProps {
  nodes: SimulatorNode[];
  wires: SimulatorWire[];
  projectTitle: string;
}

export function SimulatorCanvas({ nodes: initialNodes = [], wires: initialWires = [], projectTitle }: SimulatorCanvasProps) {
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [nodes, setNodes] = useState<SimulatorNode[]>(initialNodes);
  const [sensorTriggered, setSensorTriggered] = useState<boolean>(false);

  useEffect(() => {
    setNodes(initialNodes);
    setSensorTriggered(false);
  }, [initialNodes, projectTitle]);
  const [sensorValue, setSensorValue] = useState<number>(50); // e.g. distance or moisture
  const [temperature, setTemperature] = useState<number>(26);
  const [logs, setLogs] = useState<string[]>([
    `[SYS INIT] Virtual IoT Engine loaded: ${projectTitle}`,
    `[CIRCUIT] 5V Rail & Common Ground established.`,
    `[SERIAL] Ready for real-time sensor stimuli...`,
  ]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Simulation tick logic
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // Dynamic logic depending on trigger
      if (sensorTriggered) {
        setNodes((prevNodes) =>
          prevNodes.map((n) => {
            if (n.type === 'actuator') {
              return {
                ...n,
                state: { ...n.state, on: true, running: true, sounding: true, locked: false, brightness: 100 },
              };
            }
            if (n.type === 'microcontroller') {
              return {
                ...n,
                state: { ...n.state, personDetected: true, processing: true },
              };
            }
            return n;
          })
        );
      } else {
        setNodes((prevNodes) =>
          prevNodes.map((n) => {
            if (n.type === 'actuator') {
              return {
                ...n,
                state: { ...n.state, on: false, running: false, sounding: false, locked: true, brightness: 0 },
              };
            }
            if (n.type === 'microcontroller') {
              return {
                ...n,
                state: { ...n.state, personDetected: false, processing: false },
              };
            }
            return n;
          })
        );
      }
    }, 200);

    return () => clearInterval(interval);
  }, [isRunning, sensorTriggered]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev.slice(-30), `[${timestamp}] ${message}`]);
  };

  const handleToggleSensor = () => {
    const nextState = !sensorTriggered;
    setSensorTriggered(nextState);
    if (nextState) {
      addLog(`▶ [EVENT TRIGGERED] Sensor stimulus detected entity / threshold reached!`);
      addLog(`⚡ [MCU] Pin D2 reading HIGH (5.0V). Interrupt callback fired.`);
      addLog(`💡 [ACTUATOR] Pin D13 energized: Output switched ON.`);
    } else {
      addLog(`⏹ [EVENT CLEARED] Sensor return to idle standby.`);
      addLog(`💡 [ACTUATOR] Holding timeout elapsed. Actuator powered OFF.`);
    }
  };

  const handleReset = () => {
    setSensorTriggered(false);
    setSensorValue(50);
    setTemperature(26);
    addLog(`🔄 Virtual system reset to base state.`);
  };

  // Node position helper
  const getNodeCenter = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return { x: 200, y: 200 };
    return { x: node.x + 80, y: node.y + 45 };
  };

  return (
    <div className="flex flex-col bg-slate-950 text-slate-100 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden font-sans">
      {/* Top Simulator Control Bar */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-nervel-600/20 text-nervel-400 border border-nervel-500/30">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white tracking-tight text-sm md:text-base">
                {projectTitle}
              </h3>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-medium ${
                isRunning ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isRunning ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
                {isRunning ? 'SIMULATION ACTIVE' : 'PAUSED'}
              </span>
            </div>
            <p className="text-xs text-slate-400">Virtual Breadboard & Logic Analyzer</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <button
            onClick={() => {
              setIsRunning(!isRunning);
              addLog(isRunning ? '⏸ Simulator execution paused.' : '▶ Simulator execution resumed.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-all border border-slate-700"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            {isRunning ? 'Pause' : 'Resume'}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-all border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            Reset
          </button>
        </div>
      </div>

      {/* Simulator Main Stage */}
      <div className="relative min-h-[460px] w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] p-6 overflow-x-auto select-none">
        {/* Glow ambient background lights */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Interactive Stimulus Overlay HUD */}
        <div className="absolute top-6 left-6 z-20 flex flex-col gap-2 p-3 rounded-2xl bg-slate-900/90 border border-slate-800/80 backdrop-blur-xl shadow-lg max-w-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1 text-nervel-400">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Stimulator
            </span>
            <span className="text-[10px] text-slate-500 font-mono">LIVE INPUT</span>
          </div>

          <button
            onClick={handleToggleSensor}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              sensorTriggered
                ? 'bg-nervel-600 text-white shadow-lg shadow-nervel-600/30 ring-2 ring-nervel-400'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-750 hover:text-white border border-slate-700'
            }`}
          >
            <Eye className={`w-4 h-4 ${sensorTriggered ? 'animate-bounce text-white' : 'text-slate-400'}`} />
            {sensorTriggered ? 'Simulate: Person In View (Detected)' : 'Trigger Sensor: Walk In Front'}
          </button>

          {/* Sensor Adjustment Slider */}
          <div className="pt-2 border-t border-slate-800">
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>Proximity / Moisture Level</span>
              <span className="font-mono text-nervel-400">{sensorValue}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sensorValue}
              onChange={(e) => {
                const val = Number(e.target.value);
                setSensorValue(val);
                if (val > 60 && !sensorTriggered) {
                  setSensorTriggered(true);
                  addLog(`📈 Threshold reached at ${val}%. Activating trigger.`);
                } else if (val <= 60 && sensorTriggered) {
                  setSensorTriggered(false);
                  addLog(`📉 Dropped below threshold (${val}%).`);
                }
              }}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-nervel-500"
            />
          </div>
        </div>

        {/* SVG Wiring Canvas */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="activeWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#93c5fd" />
            </linearGradient>
            <filter id="wireGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {initialWires.map((wire) => {
            const start = getNodeCenter(wire.from.nodeId);
            const end = getNodeCenter(wire.to.nodeId);
            const isActive = wire.active || (sensorTriggered && wire.id === 'w1') || (sensorTriggered && wire.id === 'w2');

            // Cubic Bezier curve for realistic wire bend
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const cx1 = start.x + dx * 0.5;
            const cy1 = start.y + dy * 0.1;
            const cx2 = start.x + dx * 0.5;
            const cy2 = end.y - dy * 0.1;

            const pathData = `M ${start.x} ${start.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${end.x} ${end.y}`;

            return (
              <g key={wire.id}>
                {/* Background Shadow Line */}
                <path
                  d={pathData}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Active Colored Wire */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={isActive ? wire.color || '#3b82f6' : '#334155'}
                  strokeWidth={isActive ? '3' : '2'}
                  strokeDasharray={isActive ? '6 4' : 'none'}
                  className={isActive ? 'sim-wire animate-data-flow' : ''}
                  filter={isActive ? 'url(#wireGlow)' : undefined}
                />
              </g>
            );
          })}
        </svg>

        {/* Visual Hardware Nodes */}
        <div className="relative z-10 flex flex-wrap gap-8 items-center justify-around min-h-[380px] pt-16">
          {nodes.map((node) => {
            const isActuatorOn = node.type === 'actuator' && (node.state.on || sensorTriggered);
            const isSensorActive = node.type === 'sensor' && (node.state.detected || sensorTriggered);

            return (
              <motion.div
                key={node.id}
                layout
                whileHover={{ scale: 1.03 }}
                className={`relative flex flex-col p-4 rounded-2xl border transition-all duration-300 backdrop-blur-xl ${
                  node.type === 'microcontroller'
                    ? 'w-72 bg-gradient-to-br from-slate-900 to-blue-950/80 border-blue-500/40 shadow-xl shadow-blue-500/10'
                    : node.type === 'sensor'
                    ? `w-60 bg-slate-900/90 border-slate-700/80 ${isSensorActive ? 'border-emerald-500/50 shadow-lg shadow-emerald-500/10' : ''}`
                    : `w-64 bg-slate-900/90 border-slate-700/80 ${isActuatorOn ? 'border-amber-400/60 shadow-2xl shadow-amber-500/20' : ''}`
                }`}
              >
                {/* Node Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      node.type === 'microcontroller' ? 'bg-blue-400' : node.type === 'sensor' ? (isSensorActive ? 'bg-emerald-400 animate-ping' : 'bg-slate-500') : (isActuatorOn ? 'bg-amber-400 animate-pulse' : 'bg-slate-600')
                    }`} />
                    <span className="font-semibold text-xs text-white">{node.label}</span>
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                    {node.type}
                  </span>
                </div>

                {/* Node Interactive Graphic */}
                <div className="flex items-center justify-center p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 my-2 min-h-[90px]">
                  {node.type === 'microcontroller' && (
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-12 bg-slate-800 border-2 border-blue-400/50 rounded-lg flex items-center justify-center shadow-inner">
                        <span className="font-mono text-[9px] text-blue-300 font-bold">ATMEGA328</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-[10px] font-mono text-emerald-400">TX / RX ACTIVE</span>
                      </div>
                    </div>
                  )}

                  {node.type === 'sensor' && (
                    <div className="flex flex-col items-center gap-1">
                      <div className={`p-3 rounded-full transition-all ${
                        isSensorActive ? 'bg-emerald-500/20 text-emerald-400 ring-4 ring-emerald-500/30' : 'bg-slate-800 text-slate-500'
                      }`}>
                        <Eye className="w-8 h-8" />
                      </div>
                      <span className={`text-[11px] font-mono font-medium ${isSensorActive ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {isSensorActive ? '• MOTION DETECTED •' : 'Watching Field...'}
                      </span>
                    </div>
                  )}

                  {node.type === 'actuator' && (
                    <div className="relative flex flex-col items-center gap-1">
                      {/* Glow radiating behind LED when on */}
                      {isActuatorOn && (
                        <div className="absolute w-24 h-24 bg-amber-400/30 rounded-full blur-xl animate-pulse pointer-events-none" />
                      )}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isActuatorOn
                          ? 'bg-amber-300 border-amber-200 text-amber-950 shadow-[0_0_30px_#f59e0b]'
                          : 'bg-slate-800 border-slate-700 text-slate-600 opacity-60'
                      }`}>
                        <Zap className="w-6 h-6 fill-current" />
                      </div>
                      <span className={`text-xs font-mono font-bold mt-1 ${isActuatorOn ? 'text-amber-400' : 'text-slate-500'}`}>
                        {isActuatorOn ? 'LIGHT GLOWING (100%)' : 'STANDBY (OFF)'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Node Pinouts */}
                <div className="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-slate-800/80">
                  {node.pins.map((pin) => (
                    <span
                      key={pin.id}
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                        pin.type === 'power'
                          ? 'bg-red-500/10 border-red-500/30 text-red-400'
                          : pin.type === 'output'
                          ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      }`}
                    >
                      {pin.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Terminal Serial Monitor */}
      <div className="bg-slate-950 border-t border-slate-800 p-4">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-900">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Terminal className="w-4 h-4 text-nervel-400" />
            <span>Serial Monitor (115200 Baud Rate)</span>
          </div>
          <button
            onClick={() => setLogs([`[SYS LOG CLEARED]`])}
            className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors"
          >
            Clear Output
          </button>
        </div>

        <div
          ref={logContainerRef}
          className="h-28 overflow-y-auto font-mono text-xs text-emerald-400/90 space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-900"
        >
          {logs.map((log, i) => (
            <div key={i} className="leading-relaxed">
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
