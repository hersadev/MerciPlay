/**
 * Voz francesa: la síntesis de voz del propio dispositivo (Web Speech API).
 *
 * Se busca una voz en francés de Francia (fr-FR) y, si no la hay, cualquier francesa
 * (Canadá, Bélgica, Suiza). Si el sistema tiene varias, los personajes masculinos usan
 * otra distinta; si solo hay una, se le baja un poco el tono.
 */
import { useEffect, useState } from 'react';
import { frText } from '../data/line';
import { tokenSpeech } from '../data/speechText';
import type { Line, Token, Voice } from '../types';

// ---------- Ajustes ----------
let enabled = true;
/** Velocidad normal (1 = natural). La lenta es bastante más pausada. */
let speed = 1;
export function configureSpeech(opts: { enabled: boolean; rate: number }) {
  enabled = opts.enabled;
  speed = opts.rate;
  if (!enabled) stop();
}

// Lo que está sonando ahora: se cumple al acabar o al interrumpirse.
let playId = 0;
let quiet: Promise<void> = Promise.resolve();
let release = () => {};
function track(p: Promise<void>): Promise<void> {
  quiet = new Promise((r) => {
    release = r;
    void p.then(r);
  });
  return p;
}

export function stop() {
  playId++;
  release();
  if (supported) window.speechSynthesis.cancel();
}

// ---------- Elegir voz ----------
const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
const voices: Record<Voice, SpeechSynthesisVoice | null> = { f: null, m: null };
const listeners = new Set<() => void>();

/** Nombres habituales de voces francesas masculinas (iOS, macOS, Windows, Android). */
const MALE = /thomas|daniel|nicolas|paul|henri|guillaume|jacques|fran[cç]ois|male|homme|masculin/i;
/** Y femeninas. */
const FEMALE = /am[eé]lie|audrey|aur[eé]lie|marie|julie|hortense|denise|c[eé]line|virginie|female|femme|f[eé]minin|google/i;

function pickVoice() {
  if (!supported) return;
  const all = window.speechSynthesis.getVoices();
  const fr = all.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('fr'));
  const france = fr.filter((v) => /fr-fr/i.test(v.lang.replace('_', '-')));
  const pool = france.length ? france : fr;
  // Mejor las de Google o las «mejoradas» del sistema, que suenan más naturales.
  const ranked = [...pool].sort((a, b) => score(b) - score(a));
  voices.f = ranked.find((v) => FEMALE.test(v.name) && !MALE.test(v.name)) ?? ranked[0] ?? null;
  voices.m = ranked.find((v) => MALE.test(v.name) && v !== voices.f) ?? null;
  listeners.forEach((l) => l());
}
const score = (v: SpeechSynthesisVoice) => (/google/i.test(v.name) ? 2 : 0) + (/enhanced|premium|natural|mejorad/i.test(v.name) ? 3 : 0) + (v.localService ? 1 : 0);

if (supported) {
  pickVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

const PAUSE = /[,.;:!?…]/;
/** Lo mínimo que tarda la voz en decir un texto, a velocidad 1: ~65 ms por letra más las pausas. */
function minSpeechMs(text: string): number {
  let ms = 0;
  for (const ch of text) ms += PAUSE.test(ch) ? 200 : ch.trim() ? 55 : 20;
  return ms;
}

function speakWithSystem(text: string, slow: boolean, voice: Voice): Promise<void> {
  if (!supported) return Promise.resolve();
  const synth = window.speechSynthesis;
  synth.cancel();
  const id = playId;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR';
  const v = voices[voice] ?? voices.f;
  if (v) u.voice = v;
  // Sin una voz masculina propia, la misma con el tono algo más grave.
  if (voice === 'm' && !voices.m) u.pitch = 0.75;
  u.rate = slow ? Math.min(0.65, 0.6 * speed) : 0.95 * speed;
  // Algunos navegadores (Safari en iOS, Chrome en Android) lanzan «end» —y apagan
  // «speaking»— antes de acabar la frase. Para encadenar voces sin que se pisen, no se da
  // por terminada hasta que el sintetizador calla y ha pasado al menos lo que se tarda en
  // decirla, contado desde que empieza a sonar de verdad (el móvil tarda en arrancar).
  const minMs = minSpeechMs(text) / u.rate;
  return new Promise((resolve) => {
    let startedAt = 0;
    let endedAt = 0;
    const finish = () => {
      if (id !== playId) return;
      endedAt ||= Date.now();
      // Tope por si algún navegador deja «speaking» encendido para siempre.
      const stillTalking = synth.speaking && Date.now() - endedAt < 4000;
      if (stillTalking || Date.now() - startedAt < minMs) {
        setTimeout(finish, 120);
        return;
      }
      resolve();
    };
    u.onstart = () => {
      if (id === playId) startedAt = Date.now();
    };
    u.onend = finish;
    u.onerror = finish;
    // Chrome en Android a veces ignora un speak() justo después de cancel().
    setTimeout(() => {
      if (id !== playId) return;
      // Si «start» no llega, se cuenta desde aquí más lo que suele tardar en arrancar.
      startedAt = Date.now() + 300;
      synth.speak(u);
    }, 60);
  });
}

export const speechSupported = () => supported;
export const hasFrenchVoice = () => voices.f !== null;

export function useFrenchVoice(): boolean {
  const [ok, setOk] = useState(hasFrenchVoice());
  useEffect(() => {
    const l = () => setOk(hasFrenchVoice());
    listeners.add(l);
    pickVoice();
    return () => {
      listeners.delete(l);
    };
  }, []);
  return ok;
}

// ---------- API ----------
export interface SpeakOptions {
  slow?: boolean;
  /** Suena aunque el audio esté en pausa (botón «Probar la voz»). */
  force?: boolean;
  voice?: Voice;
}

/** Pronuncia un texto. La promesa se cumple al terminar (no si se interrumpe o el audio está en pausa). */
export function speakText(text: string, opts: SpeakOptions = {}): Promise<void> {
  if (!enabled && !opts.force) return new Promise(() => {});
  stop();
  return track(speakWithSystem(text, !!opts.slow, opts.voice ?? 'f'));
}

/**
 * Espera a que no suene nada (si mientras tanto empieza otra frase, también a esa).
 * Con tope, por si algún navegador nunca avisa de que ha terminado.
 */
export function whenQuiet(maxMs = 8000): Promise<void> {
  const wait = async () => {
    let q: Promise<void>;
    do {
      q = quiet;
      await q;
    } while (q !== quiet);
  };
  return Promise.race([wait(), new Promise<void>((r) => setTimeout(r, maxMs))]);
}

export const speakLine = (line: Line, opts?: SpeakOptions) => speakText(frText(line), opts);

/** Silencio entre dos frases encadenadas; no se cumple si mientras tanto suena otra cosa. */
export function pause(ms: number): Promise<void> {
  const id = playId;
  return new Promise((resolve) => setTimeout(() => id === playId && resolve(), ms));
}

/** Una ficha suelta (al tocarla en los ejercicios o en las historias). */
export function speakToken(t: Token) {
  if (t.punct) return;
  void speakText(tokenSpeech(t));
}
