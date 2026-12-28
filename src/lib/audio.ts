let context: AudioContext | null = null;
export function playSound(kind: 'click'|'success'|'open'='click', enabled = true) {
  if(!enabled || typeof window==='undefined') return;
  try {
    context ??= new AudioContext();
    if(context.state==='suspended') void context.resume();
    const now=context.currentTime;
    const oscillator=context.createOscillator(), gain=context.createGain();
    oscillator.type='sine';
    oscillator.frequency.setValueAtTime(kind==='success'?650:kind==='open'?420:510,now);
    oscillator.frequency.exponentialRampToValueAtTime(kind==='success'?940:kind==='open'?530:330,now+.085);
    gain.gain.setValueAtTime(.035,now); gain.gain.exponentialRampToValueAtTime(.001,now+.10);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(now); oscillator.stop(now+.11);
  } catch { /* Silent fallback when device audio is unavailable. */ }
}
