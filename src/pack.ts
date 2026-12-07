import type { SndPatch } from './chanfx'

// Pacote de timbres do app: sons do banco MuseScore General Lite (licença MIT, ver tela de créditos),
// cada um com nome próprio e ajustes salvos (equalizador, compressor, vozes).
// Eles só aparecem depois que o banco MuseScore General Lite estiver instalado na biblioteca.

export const PACK_GROUP = 'Worship'
/** Nome do arquivo do banco base (como a biblioteca guarda). */
export const PACK_BASE = 'MuseScore_General_Lite'

export type PackTimbre = { id: string; name: string; program: number; snd: SndPatch }

export const ORIGIN_MS = 'MuseScore General Lite'
export const ORIGIN_GU = 'GeneralUser GS'

export const PACK: PackTimbre[] = [
  {
    // Piano de cauda com mais corpo: reforça os graves e tira um pouco do brilho metálico.
    id: 'pk.piano-cauda-worship', name: 'Piano Cauda Worship', program: 0,
    snd: { eq: { on: true, bands: [4, 3, 1, 0, 0, -1, -2, -3] }, set: { voices: 32 } },
  },
  {
    // Piano de cauda brilhante, com presença e um pouco de peso.
    id: 'pk.piano-brilhante-louvor', name: 'Piano Brilhante Louvor', program: 1,
    snd: { eq: { on: true, bands: [2, 1, 0, 0, 2, 2, 1, 0] }, set: { voices: 32 } },
  },
  {
    // Piano elétrico de lâminas, macio, com agudos mais suaves e compressão leve.
    id: 'pk.piano-eletrico-suave', name: 'Piano Elétrico Suave', program: 4,
    snd: { eq: { on: true, bands: [2, 2, 1, 0, -1, -2, -3, -4] }, comp: { on: true, ratio: 2, threshold: -18 }, set: { voices: 32 } },
  },
  {
    // Piano elétrico FM, cristalino, com mais ar nos agudos.
    id: 'pk.piano-eletrico-cristal', name: 'Piano Elétrico Cristal', program: 5,
    snd: { eq: { on: true, bands: [0, 0, 0, 0, 1, 3, 3, 2] }, set: { voices: 32 } },
  },
]

// Timbres de louvor feitos sobre o banco que já vem dentro do app (GeneralUser GS, banco 0 do GM):
// aparecem para todos, sem baixar nada. Cada um tem equalizador (60 Hz … 16 kHz) e vozes ajustados.
const PAD = (extra?: Partial<NonNullable<SndPatch['set']>>) => ({ voices: 32, ...extra })
export const PACK_BUILTIN: PackTimbre[] = [
  // Pianos com corpo: o peso do piano está em 150–400 Hz; o "som de lata" vem de 2–10 kHz. Aqui sobe o corpo, tira a lata,
  // e o compressor deixa as notas mais cheias e longas. Do mais leve (Corpo) ao mais encorpado (Grande); Concerto é mais limpo e com sala.
  { id: 'pk.piano-corpo', name: 'Piano Cauda Corpo', program: 0, snd: { eq: { on: true, bands: [3, 5, 3, 0, -1, -2, -3, -4] }, comp: { on: true, ratio: 3, threshold: -22, attack: 15, release: 250, mix: 100, outGain: 3 }, space: { rev: 0.2, dly: 0, shim: 0 }, set: PAD({ voices: 48 }) } },
  { id: 'pk.piano-grande', name: 'Piano Cauda Grande', program: 0, snd: { eq: { on: true, bands: [4, 6, 4, 1, -1, -3, -4, -5] }, comp: { on: true, ratio: 4, threshold: -26, attack: 18, release: 300, mix: 100, outGain: 4 }, space: { rev: 0.35, dly: 0, shim: 0 }, set: PAD({ voices: 48 }) } },
  { id: 'pk.piano-concerto', name: 'Piano Cauda Concerto', program: 0, snd: { eq: { on: true, bands: [2, 4, 3, 1, 0, -1, -2, -2] }, comp: { on: true, ratio: 2.5, threshold: -20, attack: 20, release: 280, mix: 100, outGain: 2 }, space: { rev: 0.5, dly: 0, shim: 0 }, set: PAD({ voices: 48 }) } },
  // Pianos de peso (estilo Nord): graves e médios-graves bem cheios, agudos sem lata, compressor firme para as notas ficarem largas.
  { id: 'pk.piano-full-palco', name: 'Piano Full Palco', program: 0, snd: { eq: { on: true, bands: [6, 7, 4, 1, -2, -4, -5, -6] }, comp: { on: true, ratio: 5, threshold: -28, attack: 18, release: 320, mix: 100, outGain: 5 }, space: { rev: 0.3, dly: 0, shim: 0 }, set: PAD({ voices: 48 }) } },
  { id: 'pk.piano-forte-palco', name: 'Palco Piano Forte', program: 1, snd: { eq: { on: true, bands: [5, 5, 3, 1, 0, -1, -3, -4] }, comp: { on: true, ratio: 4, threshold: -24, attack: 8, release: 260, mix: 100, outGain: 4 }, space: { rev: 0.2, dly: 0, shim: 0 }, set: PAD({ voices: 48 }) } },
  // Piano digital de palco: claro e direto, graves enxutos, médios definidos, quase sem sala e compressão leve (caráter dos pianos digitais compactos).
  { id: 'pk.piano-digital-palco', name: 'Piano Digital Palco', program: 0, snd: { eq: { on: true, bands: [-2, 0, -1, 1, 3, 2, 0, -2] }, comp: { on: true, ratio: 2.5, threshold: -20, attack: 10, release: 180, mix: 100, outGain: 3 }, space: { rev: 0.08, dly: 0, shim: 0 }, set: PAD({ voices: 32 }) } },
  // Camada de apoio: o mesmo piano uma oitava abaixo, só com graves. Use numa 2ª camada com volume baixo (25–40) para dar peso.
  { id: 'pk.piano-base-grave', name: 'Piano Base Grave', program: 0, snd: { eq: { on: true, bands: [3, 3, 0, -4, -9, -14, -18, -18] }, comp: { on: true, ratio: 3, threshold: -22, attack: 15, release: 250, mix: 100, outGain: 2 }, set: PAD({ voices: 32, transpose: -12 }) } },
  // Pianos com espaço (reverb profundo e eco no andamento)
  { id: 'pk.piano-profundo', name: 'Piano Cauda Profundo', program: 0, snd: { eq: { on: true, bands: [3, 2, 1, 0, 0, -1, -1, -2] }, space: { rev: 0.8, dly: 0, shim: 0 }, set: PAD() } },
  { id: 'pk.piano-eco', name: 'Piano Eco Ambiente', program: 0, snd: { eq: { on: true, bands: [3, 2, 1, 0, 0, -1, -1, -2] }, space: { rev: 0.6, dly: 0.4, shim: 0 }, set: PAD() } },
  { id: 'pk.epiano-ambiente', name: 'Piano Elétrico Ambiente', program: 4, snd: { eq: { on: true, bands: [2, 2, 1, 0, -1, -2, -3, -4] }, comp: { on: true, ratio: 2, threshold: -18 }, space: { rev: 0.55, dly: 0.35, shim: 0 }, set: PAD() } },
  // Pads com shimmer
  { id: 'pk.pad-shimmer-celestial', name: 'Pad Shimmer Celestial', program: 94, snd: { eq: { on: true, bands: [0, 0, 0, -1, 0, 1, 1, 1] }, space: { rev: 0.35, dly: 0, shim: 0.8 }, set: PAD() } },
  { id: 'pk.pad-shimmer-quente', name: 'Pad Shimmer Quente', program: 89, snd: { eq: { on: true, bands: [1, 1, 0, -1, -1, 0, 0, -1] }, space: { rev: 0.3, dly: 0, shim: 0.6 }, set: PAD() } },
  // Órgãos com shimmer
  { id: 'pk.orgao-shimmer', name: 'Órgão Shimmer Celestial', program: 19, snd: { eq: { on: true, bands: [2, 2, 0, -1, 0, 1, 1, 0] }, space: { rev: 0.4, dly: 0, shim: 0.55 }, set: PAD() } },
  { id: 'pk.hammond-shimmer', name: 'Órgão Hammond Shimmer', program: 16, snd: { eq: { on: true, bands: [1, 1, 0, 0, 1, 1, 0, -1] }, space: { rev: 0.3, dly: 0, shim: 0.4 }, set: PAD() } },
  // Pads
  { id: 'pk.pad-calor', name: 'Pad Calor Worship', program: 89, snd: { eq: { on: true, bands: [1, 1, 0, -1, -1, 0, 0, -1] }, set: PAD() } },
  { id: 'pk.pad-halo', name: 'Pad Halo Celestial', program: 94, snd: { eq: { on: true, bands: [0, 0, 0, -1, 0, 1, 2, 2] }, space: { rev: 0.25, dly: 0, shim: 0.3 }, set: PAD() } },
  { id: 'pk.pad-fantasia', name: 'Pad Fantasia', program: 88, snd: { eq: { on: true, bands: [0, 0, -1, 0, 1, 2, 2, 1] }, set: PAD() } },
  { id: 'pk.pad-atmosfera', name: 'Pad Atmosfera', program: 99, snd: { eq: { on: true, bands: [1, 1, 0, 0, 0, 0, -1, -2] }, set: PAD() } },
  { id: 'pk.pad-vidro', name: 'Pad Vidro de Arco', program: 92, snd: { eq: { on: true, bands: [0, 0, 0, 0, 0, 1, 1, 0] }, set: PAD() } },
  { id: 'pk.pad-espaco', name: 'Pad Voz do Espaço', program: 91, snd: { eq: { on: true, bands: [0, 1, 0, 0, 0, 1, 1, 0] }, set: PAD() } },
  // Cordas e vozes
  { id: 'pk.cordas-lentas', name: 'Cordas Lentas Louvor', program: 49, snd: { eq: { on: true, bands: [1, 1, 0, 0, 0, 1, 1, 0] }, set: PAD() } },
  { id: 'pk.cordas-amplas', name: 'Cordas Sintéticas Amplas', program: 50, snd: { eq: { on: true, bands: [0, 1, 0, -1, 0, 1, 1, 0] }, set: PAD() } },
  { id: 'pk.cordas-suaves', name: 'Cordas Sintéticas Suaves', program: 51, snd: { eq: { on: true, bands: [0, 1, 1, 0, -1, 0, 0, -1] }, set: PAD() } },
  { id: 'pk.coro', name: 'Coro Celestial', program: 52, snd: { eq: { on: true, bands: [0, 1, 1, 0, 0, 0, -1, -2] }, set: PAD() } },
  { id: 'pk.voz-ooh', name: 'Voz Ooh Suave', program: 53, snd: { eq: { on: true, bands: [0, 1, 1, 0, 0, -1, -1, -2] }, set: PAD() } },
  // Órgãos
  { id: 'pk.orgao-igreja', name: 'Órgão de Igreja', program: 19, snd: { eq: { on: true, bands: [2, 2, 0, -1, 0, 1, 1, 0] }, set: PAD() } },
  { id: 'pk.orgao-hammond', name: 'Órgão Hammond Louvor', program: 16, snd: { eq: { on: true, bands: [1, 1, 0, 0, 1, 1, 0, -1] }, set: PAD() } },
  // Leads
  { id: 'pk.lead-saw', name: 'Lead Saw Louvor', program: 81, snd: { eq: { on: true, bands: [-2, -1, 0, 1, 2, 1, 0, -1] }, comp: { on: true, ratio: 3, threshold: -16 }, set: { voices: 16 } } },
  { id: 'pk.lead-quadrada', name: 'Lead Quadrada Cantora', program: 80, snd: { eq: { on: true, bands: [-2, -1, 0, 1, 1, 0, -1, -2] }, comp: { on: true, ratio: 3, threshold: -16 }, set: { voices: 16 } } },
  { id: 'pk.lead-voz', name: 'Lead Voz Solo', program: 85, snd: { eq: { on: true, bands: [-2, -1, 0, 1, 1, 0, -1, -2] }, comp: { on: true, ratio: 2, threshold: -18 }, set: { voices: 16 } } },
  { id: 'pk.lead-chiff', name: 'Lead Chiff Sopro', program: 83, snd: { eq: { on: true, bands: [-2, -1, 0, 0, 1, 1, 0, -1] }, set: { voices: 16 } } },
]
