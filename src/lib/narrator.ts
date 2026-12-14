// One narrator voice for every lesson. No voice picker.
// It picks the most natural sounding English voice the device offers and keeps a calm, fixed pace.
export const NARRATOR = { rate: 0.95, pitch: 1 };

const NOVELTY = /compact|novelty|whisper|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|organ|trinoids|zarvox|albert|fred|junior|kathy|princess|ralph|superstar|wobble|jester|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy/i;
let cached: SpeechSynthesisVoice | null | undefined;

function score(v: SpeechSynthesisVoice): number {
  let s = 0;
  if (/natural|neural|online|premium|enhanced/i.test(v.name)) s += 60;
  if (/google uk english female/i.test(v.name)) s += 40;
  else if (/google us english/i.test(v.name)) s += 30;
  if (/samantha|ava\b|allison|serena|karen|moira|susan|zira|jenny|aria|sonia|libby|hazel|stephanie/i.test(v.name)) s += 25;
  if (/^en[-_](GB|US|NG|AU|IE)/i.test(v.lang)) s += 8;
  if (v.localService) s += 2;
  return s;
}

export function pickNarratorVoice(): SpeechSynthesisVoice | null {
  if (cached !== undefined) return cached;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const list = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang) && !NOVELTY.test(v.name));
  if (!list.length) return null; // voices may load a moment later, so do not cache an empty result
  cached = list.sort((a, b) => score(b) - score(a))[0];
  return cached;
}

export function onVoicesReady(cb: () => void): () => void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return () => {};
  const h = () => cb();
  window.speechSynthesis.addEventListener("voiceschanged", h);
  cb();
  return () => window.speechSynthesis.removeEventListener("voiceschanged", h);
}

export function speakText(text: string, onEnd?: () => void): boolean {
  const voice = pickNarratorVoice();
  if (!voice) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice; u.lang = voice.lang; u.rate = NARRATOR.rate; u.pitch = NARRATOR.pitch;
  u.onend = () => onEnd?.(); u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
