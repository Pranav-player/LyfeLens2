import React from 'react';
import { Link } from 'react-router-dom';

export default function StepGuidance() {
  return (
    <div className="font-body antialiased overflow-hidden h-screen w-full flex flex-col bg-[#111318] text-[#e2e2e8]">
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/60 dark:bg-[#111318]/60 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#acc7ff] text-2xl" data-icon="sensors">sensors</span>
          <h1 className="font-headline font-black tracking-widest text-[#acc7ff] text-lg uppercase">LyeLens AI</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-[#acc7ff]/10 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[#acc7ff]" data-icon="emergency">emergency</span>
          </button>
        </div>
      </header>

      <main className="relative flex-grow flex items-center justify-center pt-16">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-surface-container-lowest flex items-center justify-center">
            <div className="absolute top-12 left-6 right-6 max-w-4xl mx-auto pointer-events-none">
              <div className="bg-surface-container-high/40 backdrop-blur-md p-4 w-fit rounded-xl border-l-4 border-primary shadow-lg">
                <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-semibold">Vitals Detection</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-headline font-extrabold text-primary">72</span>
                  <span className="text-sm font-label text-on-surface-variant">BPM</span>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-32 h-32 rounded-full border-2 border-primary/20 animate-ping"></div>
                <div className="absolute w-24 h-24 rounded-full border-2 border-primary/40"></div>
                <span className="material-symbols-outlined text-primary text-5xl" data-icon="target" style={{ fontVariationSettings: "'FILL' 1" }}>target</span>
              </div>
            </div>
            <img alt="Medical scenario background" className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDst_vBfxgoln4V4ZcwAe5VNLcVkigot3qXzLGMS4tMio5pvD8OLbTqKnuw1FKd8M-RK5b-5cnQFhd8eHQEz8gsDaijjP6vGe3f1QkmBFZh-1v4-GoFvV2qfxo5esM-Ris4GuEAIR1pIUZsKcI675Ohir5r2cfJMz4_HTrysLMvShQg3J0_A1QCQx3OyRQexcQogAPmgTQeRYkhpL_UZEe06WD26U67BWVCnYJXTcBl7xorHPSGanesqQzJzG7FdfszJIjVcZgy8XY" />
          </div>
        </div>

        <div className="z-10 absolute top-24 right-8 w-64 space-y-4 hidden md:block">
          <div className="bg-surface-container-high/60 backdrop-blur-xl p-6 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-secondary mb-2" data-icon="check_circle">check_circle</span>
            <p className="font-headline font-bold text-on-surface">Safe Zone Confirmed</p>
            <p className="text-sm text-on-surface-variant mt-1">Environment scanned. No immediate hazards detected.</p>
          </div>
        </div>
      </main>

      <section className="fixed bottom-0 left-0 w-full z-[60] flex flex-col items-center">
        <div className="w-12 h-1 bg-on-surface/20 rounded-full mb-3"></div>
        <div className="w-full liquid-glass rounded-t-[2.5rem] px-6 pt-10 pb-10 flex flex-col gap-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-5">
            <div className="flex-shrink-0 w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner">
              <span className="material-symbols-outlined text-primary text-4xl" data-icon="medical_services" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
                <p className="text-primary font-label text-[10px] font-bold uppercase tracking-[0.2em]">Step 3 of 6</p>
              </div>
              <h2 className="font-headline font-extrabold text-xl md:text-2xl text-white leading-tight">Apply Direct Pressure to Wound</h2>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-inner">
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              Use a clean cloth or gauze. Press firmly with both hands until bleeding stops. Do not lift to check.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <button className="liquid-glass-button-secondary h-16 flex items-center justify-center gap-4 rounded-xl text-on-surface font-headline font-bold text-lg hover:bg-white/15 transition-all active:scale-95 group">
              <span className="material-symbols-outlined text-2xl transition-transform group-hover:rotate-180 duration-500" data-icon="refresh" style={{ fontVariationSettings: "'FILL' 0" }}>replay</span>
              Repeat Instruction
            </button>
            <Link to="/ar-camera" className="liquid-glass-button-primary h-16 flex items-center justify-center gap-4 rounded-xl text-white font-headline font-bold text-lg hover:opacity-90 transition-all active:scale-95 group">
              Next Step
              <span className="material-symbols-outlined text-2xl transition-transform group-hover:translate-x-1" data-icon="arrow_forward_ios" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-4 pb-4 pointer-events-none md:hidden">
        <div className="flex flex-col items-center justify-center bg-[#acc7ff] text-[#111318] rounded-2xl p-3 min-h-[4.5rem] w-full mx-1 pointer-events-auto shadow-xl transition-all duration-300">
          <span className="material-symbols-outlined text-2xl" data-icon="front_hand" style={{ fontVariationSettings: "'FILL' 1" }}>front_hand</span>
          <span className="font-inter text-[10px] font-bold uppercase tracking-widest mt-1">Guidance</span>
        </div>
        <Link to="/emergency-alert" className="flex flex-col items-center justify-center text-[#e2e2e8] p-3 min-h-[4.5rem] w-full mx-1 pointer-events-auto hover:bg-[#acc7ff]/10 rounded-2xl transition-all">
          <span className="material-symbols-outlined text-2xl" data-icon="phone_in_talk">phone_in_talk</span>
          <span className="font-inter text-[10px] font-medium uppercase tracking-widest mt-1">Call Help</span>
        </Link>
        <Link to="/ar-camera" className="flex flex-col items-center justify-center text-[#e2e2e8] p-3 min-h-[4.5rem] w-full mx-1 pointer-events-auto hover:bg-[#acc7ff]/10 rounded-2xl transition-all">
          <span className="material-symbols-outlined text-2xl" data-icon="query_stats">query_stats</span>
          <span className="font-inter text-[10px] font-medium uppercase tracking-widest mt-1">Analysis</span>
        </Link>
      </nav>
    </div>
  );
}
