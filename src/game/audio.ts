let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  frequency: number,
  duration: number,
  startOffset = 0,
  volume = 0.08,
  type: OscillatorType = 'sine',
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoftClick(muted: boolean): void {
  if (muted) return;
  try {
    playTone(520, 0.09, 0, 0.045, 'triangle');
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playCorrectChime(muted: boolean): void {
  if (muted) return;
  try {
    playTone(523.25, 0.22, 0, 0.07, 'sine'); // C5
    playTone(659.25, 0.28, 0.08, 0.075, 'sine'); // E5
    playTone(783.99, 0.4, 0.16, 0.08, 'triangle'); // G5
  } catch {
    // Ignore audio errors
  }
}

export function playWrongTone(muted: boolean): void {
  if (muted) return;
  try {
    playTone(260, 0.22, 0, 0.06, 'triangle');
    playTone(207.65, 0.34, 0.1, 0.055, 'sine');
  } catch {
    // Ignore audio errors
  }
}

export function playFinishFanfare(muted: boolean): void {
  if (muted) return;
  try {
    playTone(392.0, 0.26, 0, 0.065, 'sine'); // G4
    playTone(523.25, 0.28, 0.1, 0.07, 'sine'); // C5
    playTone(659.25, 0.34, 0.2, 0.075, 'triangle'); // E5
    playTone(783.99, 0.55, 0.32, 0.085, 'sine'); // G5
  } catch {
    // Ignore audio errors
  }
}
