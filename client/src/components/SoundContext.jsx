import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

const SoundContext = createContext(null);

const packProfiles = {
  Calm: { click: [180, 0.08], menu: [420, 0.05], filter: [240, 0.06], success: [520, 0.1], error: [110, 0.09] },
  Glass: { click: [680, 0.06], menu: [860, 0.04], filter: [520, 0.05], success: [740, 0.08], error: [160, 0.07] },
  Minimal: { click: [150, 0.05], menu: [220, 0.04], filter: [190, 0.04], success: [320, 0.07], error: [90, 0.06] }
};

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(() => localStorage.getItem('v4-sound') === 'on');
  const [volume, setVolume] = useState(() => Number(localStorage.getItem('v4-volume') || 0.28));
  const [pack, setPack] = useState(() => localStorage.getItem('v4-pack') || 'Calm');
  const [reduceMotion, setReduceMotion] = useState(() => localStorage.getItem('v4-motion') === 'reduce' || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const contextRef = useRef(null);

  useEffect(() => localStorage.setItem('v4-sound', enabled ? 'on' : 'off'), [enabled]);
  useEffect(() => localStorage.setItem('v4-volume', String(volume)), [volume]);
  useEffect(() => localStorage.setItem('v4-pack', pack), [pack]);
  useEffect(() => localStorage.setItem('v4-motion', reduceMotion ? 'reduce' : 'full'), [reduceMotion]);

  const playSound = (type = 'click') => {
    if (!enabled || reduceMotion) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const audio = contextRef.current || new AudioContext();
    contextRef.current = audio;
    const profile = packProfiles[pack]?.[type] || packProfiles.Calm.click;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type === 'menu' ? 'sine' : 'triangle';
    oscillator.frequency.value = profile[0];
    gain.gain.setValueAtTime(Math.max(0.001, volume * profile[1]), audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.13);
    if (type === 'success') {
      window.setTimeout(() => {
        if (!enabled || !contextRef.current) return;
        const second = contextRef.current.createOscillator();
        const secondGain = contextRef.current.createGain();
        second.type = 'sine';
        second.frequency.value = profile[0] * 1.25;
        secondGain.gain.setValueAtTime(Math.max(0.001, volume * profile[1] * 0.75), contextRef.current.currentTime);
        secondGain.gain.exponentialRampToValueAtTime(0.001, contextRef.current.currentTime + 0.12);
        second.connect(secondGain).connect(contextRef.current.destination);
        second.start();
        second.stop(contextRef.current.currentTime + 0.13);
      }, 105);
    }
  };

  const value = useMemo(() => ({ enabled, setEnabled, volume, setVolume, pack, setPack, reduceMotion, setReduceMotion, playSound }), [enabled, volume, pack, reduceMotion]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  return useContext(SoundContext);
}
