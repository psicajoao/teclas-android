import { createValue } from './signal'
import { SYN_PRESETS } from './synth'
import { PACK, PACK_BASE, PACK_GROUP, PACK_BUILTIN, ORIGIN_MS, ORIGIN_GU } from './pack'
import type { SndPatch } from './chanfx'
import { PREMIUM, PALCO_SONS, premiumEnabled } from './premium'

export type Timbre = { id: string; name: string; program: number; group: string; drum?: boolean; bank?: number; lsb?: number; src?: string; syn?: string; snd?: SndPatch; origin?: string; fam?: string }

/** Muda quando o banco personalizado é registrado (para redesenhar o seletor). */
export const customVersion = createValue(0)
export const CUSTOM_GROUP = 'Meus bancos'

// As 16 famílias do General MIDI, 8 timbres cada (programas 0 a 127).
const FAMILIES: { group: string; names: string[] }[] = [
  { group: 'Pianos', names: ['Piano de Cauda', 'Piano Brilhante', 'Piano de Cauda Elétrico', 'Piano Honky-tonk', 'Piano Elétrico 1', 'Piano Elétrico 2', 'Cravo', 'Clavinet'] },
  { group: 'Percussão Melódica', names: ['Celesta', 'Glockenspiel', 'Caixa de Música', 'Vibrafone', 'Marimba', 'Xilofone', 'Sinos Tubulares', 'Dulcimer'] },
  { group: 'Órgãos', names: ['Órgão Drawbar', 'Órgão Percussivo', 'Órgão Rock', 'Órgão de Igreja', 'Órgão de Palheta', 'Acordeão', 'Gaita', 'Bandoneon'] },
  { group: 'Violões e Guitarras', names: ['Violão de Nylon', 'Violão de Aço', 'Guitarra Jazz', 'Guitarra Limpa', 'Guitarra Abafada', 'Guitarra Overdrive', 'Guitarra Distorcida', 'Harmônicos de Guitarra'] },
  { group: 'Baixos', names: ['Baixo Acústico', 'Baixo Elétrico (dedo)', 'Baixo Elétrico (palheta)', 'Baixo Fretless', 'Slap Bass 1', 'Slap Bass 2', 'Baixo Sintetizado 1', 'Baixo Sintetizado 2'] },
  { group: 'Cordas', names: ['Violino', 'Viola', 'Violoncelo', 'Contrabaixo', 'Cordas Tremolo', 'Cordas Pizzicato', 'Harpa', 'Tímpano'] },
  { group: 'Conjuntos', names: ['Cordas 1', 'Cordas Lentas', 'Cordas Sintéticas 1', 'Cordas Sintéticas 2', 'Coro Aah', 'Voz Ooh', 'Voz Sintética', 'Orquestra Hit'] },
  { group: 'Metais', names: ['Trompete', 'Trombone', 'Tuba', 'Trompete com Surdina', 'Trompa', 'Seção de Metais', 'Metais Sintéticos 1', 'Metais Sintéticos 2'] },
  { group: 'Palhetas', names: ['Sax Soprano', 'Sax Alto', 'Sax Tenor', 'Sax Barítono', 'Oboé', 'Corne Inglês', 'Fagote', 'Clarinete'] },
  { group: 'Flautas', names: ['Piccolo', 'Flauta', 'Flauta Doce', 'Flauta de Pã', 'Garrafa Soprada', 'Shakuhachi', 'Apito', 'Ocarina'] },
  { group: 'Leads', names: ['Lead Quadrada', 'Lead Dente de Serra', 'Lead Calliope', 'Lead Chiff', 'Lead Charang', 'Lead Voz', 'Lead Quintas', 'Lead Baixo + Lead'] },
  { group: 'Pads', names: ['Pad New Age', 'Pad Quente', 'Pad Polysynth', 'Pad Coral', 'Pad Arco', 'Pad Metálico', 'Pad Halo', 'Pad Sweep'] },
  { group: 'Efeitos Sintéticos', names: ['Chuva', 'Trilha Sonora', 'Cristal', 'Atmosfera', 'Brilho', 'Goblins', 'Ecos', 'Ficção Científica'] },
  { group: 'Étnicos', names: ['Sitar', 'Banjo', 'Shamisen', 'Koto', 'Kalimba', 'Gaita de Fole', 'Rabeca', 'Shanai'] },
  { group: 'Percussivos', names: ['Sino de Tinir', 'Agogô', 'Tambor de Aço', 'Woodblock', 'Taiko', 'Tom Melódico', 'Tambor Sintético', 'Prato Reverso'] },
  { group: 'Efeitos Sonoros', names: ['Ruído de Guitarra', 'Respiração', 'Praia', 'Pássaros', 'Telefone', 'Helicóptero', 'Aplausos', 'Tiro'] },
]

// Kits de bateria do GM (tocam no canal 9; o número é o programa do kit).
const DRUM_KITS: [number, string][] = [
  [0, 'Bateria Padrão'], [8, 'Bateria Room'], [16, 'Bateria Power'], [24, 'Bateria Eletrônica'],
  [25, 'Bateria TR-808'], [32, 'Bateria Jazz'], [40, 'Bateria Brush'], [48, 'Percussão Orquestral'],
]

const MELODIC: Timbre[] = FAMILIES.flatMap((f, fi) =>
  f.names.map((name, i) => ({
    id: `gm${fi * 8 + i}`,
    name,
    program: fi * 8 + i,
    group: f.group,
  })),
)

/** Família de instrumento de um timbre do Worship: ele aparece na aba Worship e também na família dele. */
const famOf = (program: number) => FAMILIES[Math.floor(program / 8)].group

// Pads e leads sintetizados (não são SoundFont): ficam num grupo próprio.
export const SYNTH_GROUP = 'Sintetizadores'
const SYNTHS: Timbre[] = SYN_PRESETS.map((p) => ({ id: 'syn.' + p.id, name: p.name, program: 0, group: SYNTH_GROUP, syn: p.id }))

export const TIMBRES: Timbre[] = [
  ...MELODIC,
  ...SYNTHS,
  ...PACK_BUILTIN.map((p) => ({ id: p.id, name: p.name, program: p.program, group: PACK_GROUP, fam: famOf(p.program), snd: p.snd, origin: ORIGIN_GU })),
  ...SYN_PRESETS.map((p) => ({ id: 'pk.syn-' + p.id, name: p.name, program: 0, group: PACK_GROUP, syn: p.id, origin: 'Palco Keys' })),
  ...DRUM_KITS.map(([program, name]) => ({ id: `drum${program}`, name, program, group: 'Bateria', drum: true })),
]

// Os timbres de SoundFonts do usuário e do pacote só existem depois que o banco carrega (pode levar segundos).
// Guardamos a lista da última vez para os nomes aparecerem logo na abertura, em vez de camadas vazias.
const CACHE_KEY = 'pk-timbres-cache-1'
const isCachedKind = (t: Timbre) => (t.group === CUSTOM_GROUP && !t.id.startsWith('nb.')) || (t.group === PACK_GROUP && t.origin === ORIGIN_MS)
let cachedTim: Timbre[] = []
try {
  const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || '[]') as Timbre[]
  if (Array.isArray(raw)) cachedTim = raw.filter((t) => t && typeof t.id === 'string' && isCachedKind(t))
} catch { /* */ }
for (const t of cachedTim) if (!TIMBRES.some((x) => x.id === t.id)) TIMBRES.push(t)

type Patch = { name: string; program: number; bankMSB: number; bankLSB: number; isDrum: boolean }
/** Registra os timbres dos SoundFonts do usuário (grupo "Meus bancos"). */
export function registerCustom(banks: { bank: { slot: number; name: string }; patches: Patch[] }[], final = false) {
  for (let i = TIMBRES.length - 1; i >= 0; i--) if ((TIMBRES[i].group === CUSTOM_GROUP && !TIMBRES[i].id.startsWith('nb.')) || (TIMBRES[i].group === PACK_GROUP && TIMBRES[i].origin === ORIGIN_MS)) TIMBRES.splice(i, 1)
  for (const { bank, patches } of banks) {
    const label = bank.name.replace(/\.sf[23]$/i, '')
    // Pacote do app: quando o banco base está instalado, os timbres do pacote passam a existir.
    if (label.toLowerCase() === PACK_BASE.toLowerCase() && !TIMBRES.some((t) => t.group === PACK_GROUP && t.origin === ORIGIN_MS)) {
      // O banco base é um arquivo conhecido: não depende da lista de presets, que pode chegar incompleta durante o carregamento.
      // Os pianos vão para o começo do grupo Worship.
      const at = Math.max(0, TIMBRES.findIndex((t) => t.group === PACK_GROUP))
      TIMBRES.splice(at, 0, ...PACK.map((p) => ({ id: p.id, name: p.name, program: p.program, group: PACK_GROUP, fam: famOf(p.program), bank: bank.slot * 8, lsb: 0, snd: p.snd, origin: ORIGIN_MS })))
    }
    // O banco do pacote do app é interno: só os timbres do Worship dele aparecem, sem listar o banco inteiro em "Meus bancos".
    if (label.toLowerCase() === PACK_BASE.toLowerCase()) continue
    const list = [...patches].filter((p) => !p.isDrum).sort((a, b) => a.bankMSB - b.bankMSB || a.bankLSB - b.bankLSB || a.program - b.program)
    const seen = new Set<string>()
    for (const p of list) {
      const orig = p.bankMSB - bank.slot * 8
      const id = `bk${bank.slot}.${orig}.${p.bankLSB}.${p.program}`
      if (seen.has(id)) continue
      seen.add(id)
      TIMBRES.push({ id, name: p.name || `Preset ${p.program}`, program: p.program, group: CUSTOM_GROUP, bank: p.bankMSB, lsb: p.bankLSB, src: label })
    }
  }
  if (final) {
    cachedTim = TIMBRES.filter(isCachedKind)
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cachedTim)) } catch { /* */ }
  } else {
    // Bancos que ainda não carregaram continuam aparecendo (a partir da lista guardada) até chegar a vez deles.
    const loaded = new Set(banks.map((b) => b.bank.slot))
    const msLoaded = banks.some((b) => b.bank.name.replace(/\.sf[23]$/i, '').toLowerCase() === PACK_BASE.toLowerCase())
    for (const t of cachedTim) {
      if (TIMBRES.some((x) => x.id === t.id)) continue
      if (t.origin === ORIGIN_MS) { if (!msLoaded) TIMBRES.push(t); continue }
      const m = /^bk(\d+)\./.exec(t.id)
      if (m && !loaded.has(+m[1])) TIMBRES.push(t)
    }
  }
  customVersion.set(customVersion.get() + 1)
}

export const GROUPS = [...FAMILIES.map((f) => f.group), SYNTH_GROUP, PACK_GROUP, 'Bateria']
if (premiumEnabled) for (const m of PREMIUM) TIMBRES.push({ id: m.id, name: m.name, program: m.program, group: m.fam ?? PACK_GROUP, fam: m.fam ?? PACK_GROUP, bank: m.offset, lsb: 0 })
// Timbres do Palco Keys baixados sob demanda: aparecem no Worship e também na família de cada um.
for (const m of PALCO_SONS) TIMBRES.push({ id: m.id, name: m.name, program: m.program, group: PACK_GROUP, fam: m.fam, bank: m.offset, lsb: 0, origin: 'Palco Keys' })

// Timbres de louvor mais usados, para acesso rápido.
export const FAVORITES = ['gm0', 'gm4', 'gm19', 'gm48', 'gm49', 'gm52', 'gm89', 'gm94']
