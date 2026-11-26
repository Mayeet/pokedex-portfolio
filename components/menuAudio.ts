type Cue = "tab" | "tick" | "shiny" | "quit" | "power" | "sparkle";
const notes: Record<Cue, number[]> = {
  tab: [740, 990], tick: [1175], shiny: [784, 988, 1319, 1760],
  sparkle: [1047, 1319, 1568],
  quit: [784, 587, 392], power: [523, 784, 1047],
};

let context: AudioContext | undefined;
let enabled = false;
export function setSound(value: boolean) {
  enabled = value;
  if (!value) return;
  try {
    context ??= new AudioContext();
    void context.resume().catch(() => {});
    playCue("tick");
  } catch { /* Navigation works on devices without Web Audio. */ }
}
export function playCue(cue: Cue) {
  if (!enabled || !context) return;
  const step = cue === "tick" || cue === "tab" ? 0.045 : 0.075;
  notes[cue].forEach((frequency, i) => {
    const oscillator = context!.createOscillator();
    const gain = context!.createGain();
    const start = context!.currentTime + i * step;
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(cue === "sparkle" ? 0.024 : 0.055, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + step + 0.025);
    oscillator.connect(gain).connect(context!.destination);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    oscillator.start(start);
    oscillator.stop(start + step + 0.03);
  });
}
