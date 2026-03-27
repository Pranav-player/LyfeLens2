import React from 'react';
import { Link } from 'react-router-dom';

export default function QuickOnboarding() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary/30 min-h-screen">
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 h-20 bg-background/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>sensors</span>
          <span className="font-headline font-black tracking-widest text-primary uppercase text-lg">LyeLens AI</span>
        </div>
        <Link to="/" className="text-on-surface-variant font-label text-sm font-medium tracking-widest uppercase hover:text-primary transition-colors">Skip</Link>
      </header>

      <main className="relative pt-24 pb-12 flex flex-col items-center">
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-5xl px-6 md:px-12 lg:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center min-h-[calc(100vh-10rem)]">
          <div className="md:col-span-7 flex justify-center">
            <div className="relative w-full aspect-[4/5] max-w-md rounded-[2.5rem] overflow-hidden glass-card border border-outline-variant/20 flex items-center justify-center p-8 shadow-2xl">
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-full opacity-30"></div>
                <div className="relative flex flex-col items-center">
                  <div className="w-56 h-56 md:w-64 md:h-64 border-2 border-dashed border-primary/30 rounded-full flex items-center justify-center animate-[pulse_3s_infinite]">
                    <div className="w-40 h-40 border border-primary/20 rounded-full flex items-center justify-center bg-primary/5">
                      <span className="material-symbols-outlined text-primary text-7xl md:text-8xl" style={{ fontVariationSettings: "'wght' 100" }}>center_focus_weak</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-card px-5 py-3 rounded-2xl border border-primary/30 shadow-2xl flex items-center gap-3 whitespace-nowrap">
                    <div className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-on-surface-variant leading-none mb-0.5">Scanning System</span>
                      <span className="text-xs font-bold text-on-surface">Human Detected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-8 md:gap-10">
            <div className="space-y-6">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-label text-[10px] font-bold uppercase tracking-widest border border-primary/20 mb-6">Step 01</span>
                <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-on-surface leading-[1.1]">
                  Point your camera at the victim
                </h1>
              </div>
              <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-md">
                Our AI instantly identifies symptoms and provides life-saving guidance in real-time.
              </p>
            </div>

            <div className="flex gap-2.5 items-center">
              <div className="h-1.5 w-6 bg-[#acc7ff] active-dot rounded-full"></div>
              <div className="h-1.5 w-1.5 bg-surface-container-highest rounded-full"></div>
              <div className="h-1.5 w-1.5 bg-surface-container-highest rounded-full"></div>
            </div>

            <div className="flex flex-col gap-6">
              <Link to="/step-guidance" className="w-full h-16 md:h-20 rounded-2xl md:rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-headline font-bold text-lg md:text-xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 group">
                Continue
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
              
              <div className="flex items-center gap-3 h-8">
                <div className="flex -space-x-3">
                  <div className="w-8 h-8 rounded-full border-2 border-background bg-surface-container overflow-hidden">
                    <img alt="Responder" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAbtxQkSbFU8Sg2faG25cTg7YJnm7NwGwGSUi0H1D8x0ywU_-zoo3Qw2BmLcjBHEYyNLzzDwgYhoKt9anvv_7loRVSTxfIR9OQwGyPLM_-5PTkXyNJlpuiMoAAuWA7ZFSCnx5lJgQeTEvQfceWpuPNrJDOwuwTdy4XddNKfWGbLXvSBjr4EwxpaBlkQNx2Ai2SaUyKrFrm4k_Rvjs-sgMlD3RdMGPMtTK_D34PZbrXISaGvihgQ4UsbC-Z6H6fhB0hoBvU72ZIni0" />
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-background bg-surface-container overflow-hidden">
                    <img alt="Responder" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEYXieBrhMMBeM5fbaq3fCxt_YegFx8d98kjOzp9T1t3kr-U2tuZU094CSQ-zJm0xjXQnlOFglinvBMU7rJ6Hj8ZQMS6pY2bDKHNeMAyxcVi8R8tx6tlOy_vb6-dldu8rjIwp85YQnNZyo-vUvNUMtQ6Eo3PvIWBkoqBTbUjDG9Qu8-r60IdaNTwj0EQeQqqb-lRrf7EyqGvGSZYJo6de3jU_UIj31N0t8F4EXsMY-HVABtOiS6Ukw222C68C-pETZgILkRbEFebc" />
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-background bg-surface-container flex items-center justify-center text-[8px] font-bold text-primary bg-primary/10">
                    10k+
                  </div>
                </div>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest pt-0.5">Trusted by 10k+ Responders</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="w-full max-w-5xl mx-auto px-6 md:px-12 lg:px-16 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Link to="/step-guidance" className="bg-surface-container-low p-8 rounded-[2rem] border border-outline-variant/10 flex flex-col justify-between aspect-square group hover:bg-surface-container transition-all hover:-translate-y-1">
            <span className="material-symbols-outlined text-secondary text-4xl" style={{ fontVariationSettings: "'FILL' 0" }}>query_stats</span>
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-xl">Follow AR Instructions</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Step-by-step visual overlays guide your hands in critical moments.</p>
            </div>
          </Link>
          <Link to="/emergency-alert" className="bg-surface-container-low p-8 rounded-[2rem] border border-outline-variant/10 flex flex-col justify-between aspect-square group hover:bg-surface-container transition-all hover:-translate-y-1">
            <span className="material-symbols-outlined text-tertiary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>emergency</span>
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-xl">Call Help Instantly</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">One-tap connection to emergency services with GPS and diagnostics.</p>
            </div>
          </Link>
          <div className="glass-card p-8 rounded-[2rem] border border-primary/20 flex flex-col justify-between aspect-square relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-3xl"></div>
            <div className="z-10 flex flex-col h-full justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Live Accuracy</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-headline font-bold text-xl">99.2% Precision</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Medical grade computer vision trained on clinical datasets.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="fixed bottom-0 w-full h-16 flex items-center justify-center px-6 border-t border-outline-variant/10 bg-background/80 backdrop-blur-md z-50">
        <p className="text-[10px] text-on-surface-variant/50 font-label uppercase tracking-[0.4em] text-center">Advanced Medical AI Intelligence — v2.0.4</p>
      </footer>
    </div>
  );
}
