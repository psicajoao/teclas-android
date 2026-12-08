import { createValue } from './signal'
import type { SndPatch } from './chanfx'
import type { FxSlot } from './fx'

/** "Meus sons": o músico guarda um timbre com todos os ajustes (compressor, equalizador, espaço, filtro, envelope…) e um nome dele. Fica neste aparelho e vai junto no backup. */
export type MySound = { id: string; name: string; timbre: string; snd?: SndPatch; fx?: FxSlot[]; vol?: number }
export const MINE_GROUP = 'Meus sons'
const KEY = 'teclas-android.meus-sons'

const load = (): MySound[] => {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(a) ? a.filter((x) => x && typeof x.id === 'string' && typeof x.name === 'string' && typeof x.timbre === 'string') : []
  } catch {
    return []
  }
}
export const mySounds = createValue<MySound[]>(load())
const save = (l: MySound[]) => {
  mySounds.set(l)
  try { localStorage.setItem(KEY, JSON.stringify(l)) } catch { /* sem armazenamento */ }
}
export const mySoundOf = (id: string) => mySounds.get().find((s) => s.id === id)
export const addMySound = (name: string, s: Omit<MySound, 'id' | 'name'>): MySound => {
  const m: MySound = { ...JSON.parse(JSON.stringify(s)), id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: name.trim().slice(0, 40) || 'Meu som' }
  save([...mySounds.get(), m])
  return m
}
export const renameMySound = (id: string, name: string) => save(mySounds.get().map((s) => (s.id === id ? { ...s, name: name.trim().slice(0, 40) || s.name } : s)))
export const removeMySound = (id: string) => save(mySounds.get().filter((s) => s.id !== id))
