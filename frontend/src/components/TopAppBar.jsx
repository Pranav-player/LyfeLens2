import React from 'react';

export default function TopAppBar({ title = "LyeLens AI", icon = "sensors" }) {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/80 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary scale-90" data-icon={icon}>{icon}</span>
        <span className="font-headline font-extrabold tracking-widest text-primary text-sm uppercase">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors active:scale-95">
          <span className="material-symbols-outlined text-on-surface-variant text-[22px]" data-icon="settings">settings</span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors active:scale-95">
          <span className="material-symbols-outlined text-on-surface-variant text-[22px]" data-icon="emergency">emergency</span>
        </button>
      </div>
    </header>
  );
}
