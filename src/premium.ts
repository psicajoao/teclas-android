// Biblioteca pessoal do iPad do João: SoundFonts embutidos no app (só na versão VITE_PERSONAL; os arquivos não vão para o repositório
// nem para o site). Cada arquivo tem um timbre só e é carregado quando o timbre é escolhido.
export const PREMIUM_GROUP = 'Meus sons'
export type PremiumItem = { id: string; name: string; file: string; offset: number; mb: number; program: number; note?: string; fam?: string; native?: boolean; url?: string }
// offset = banco MIDI (CC0) reservado para cada arquivo; fica fora dos múltiplos de 8 usados pelos bancos do usuário.
export const PREMIUM: PremiumItem[] = [
  { id: 'pm.cathedral', name: 'Cathedral XP80', file: 'pm-cathedral.sf2', offset: 1, mb: 4, program: 0 },
  { id: 'pm.warmpadpno', name: 'Warm Pad Piano', file: 'pm-warmpadpno.sf2', offset: 2, mb: 13, program: 0, fam: 'Pads' },
  { id: 'pm.hillsong', name: 'Hillsong Pad', file: 'pm-hillsong.sf2', offset: 3, mb: 37, program: 0, fam: 'Pads' },
  { id: 'pm.warmpaddings', name: 'Warm Paddings', file: 'pm-warmpaddings.sf2', offset: 4, mb: 37, program: 0, fam: 'Pads' },
  { id: 'pm.meiolouvores', name: 'No meio dos Louvores', file: 'pm-meiolouvores.sf2', offset: 5, mb: 50, program: 1 },
  { id: 'pm.motif80s', name: 'Motif XS7 80s', file: 'pm-motif80s.sf2', offset: 6, mb: 52, program: 0 },
  { id: 'pm.redambient', name: 'Nord Red Ambient Pad', file: 'pm-redambient.sf2', offset: 7, mb: 77, program: 0, fam: 'Pads' },
  { id: 'pm.steinway', name: 'Steinway & Sons', file: 'pm-steinway.sf2', offset: 9, mb: 121, program: 0, fam: 'Pianos', native: true },
  { id: 'pm.concertgrand', name: 'Concert Grand (Montage 8)', file: 'pm-concertgrand.sf2', offset: 10, mb: 211, program: 0, fam: 'Pianos', native: true },
  { id: 'pm.nordvelvet', name: 'Nord Velvet (pesado)', file: 'pm-nordvelvet.sf2', offset: 11, mb: 381, program: 0, note: 'experimental', native: true },
]
export const premiumEnabled = import.meta.env.VITE_PERSONAL === '1'
/** Timbres do Palco Keys em SF3 (compacto): ficam no site e só são carregados quando o cliente escolhe o timbre; depois de carregados uma vez, tocam sem internet. */
export const SONS_BASE = import.meta.env.BASE_URL + 'sounds/palco/'
const son = (id: string, name: string, file: string, offset: number, mb: number, fam: string, program = 0): PremiumItem => ({ id: 'pk.s-' + id, name, file, offset, mb, program, fam, url: SONS_BASE + file })
export const PALCO_SONS: PremiumItem[] = [
  son('pad-sino', 'Pad Sino Palco', 'pad-sino.sf3', 101, 3, 'Pads', 6),
  son('pad-worship', 'Pad Worship Palco', 'pad-worship.sf3', 102, 2, 'Pads'),
  son('lead-palco', 'Lead 2 Palco', 'lead-palco.sf3', 103, 1, 'Leads'),
  son('synth-bells', 'Synth Bells Palco', 'synth-bells.sf3', 105, 3, 'Percussão Melódica'),
  son('trance', 'Trance Palco', 'trance-palco.sf3', 106, 18, 'Efeitos Sintéticos'),
  son('ep2', 'EP2 Palco', 'ep2-palco.sf3', 107, 9, 'Pianos'),
  son('piano-ep', 'Piano EP Palco', 'piano-ep-palco.sf3', 109, 6, 'Pianos'),
  son('ep-pad', 'Ep Pad Palco', 'ep-pad-palco.sf3', 110, 18, 'Pianos'),
  // O arquivo tem 17 programas, mas só 7 sons diferentes (o resto repete as mesmas gravações): entram só os 7.
  ...[0, 1, 2, 3, 4, 5, 10].map((prog, i) => son('wpad' + (i + 1), `Worship Pad Palco ${String(i + 1).padStart(2, '0')}`, 'worship-pads.sf3', 111, 7, 'Pads', prog)),
]
export const premiumByOffset = (bank: number) => (premiumEnabled ? PREMIUM.find((p) => p.offset === bank) : undefined) ?? PALCO_SONS.find((p) => p.offset === bank)
