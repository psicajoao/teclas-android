import { useState } from 'react'

/** Botão "Salvar como…" das páginas de som e de efeito: pede o nome e guarda o som em Meus sons. */
export function SaveMine({ initial, onSave }: { initial: string; onSave: (name: string) => void }) {
  const [saving, setSaving] = useState(false)
  const [name, setName] = useState(initial)
  const [done, setDone] = useState('')
  const go = () => {
    const n = name.trim()
    if (!n) return
    onSave(n)
    setSaving(false)
    setDone(`Guardado em Meus sons: ${n}`)
  }
  return (
    <>
      {saving ? (
        <span className="savemine">
          <input autoFocus value={name} maxLength={40} placeholder="Nome do seu som" aria-label="Nome do seu som" onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') go() }} />
          <button className="ghost primary" disabled={!name.trim()} onClick={go}>Guardar</button>
          <button className="ghost" onClick={() => setSaving(false)}>Cancelar</button>
        </span>
      ) : (
        <button className="ghost" onClick={() => { setDone(''); setName(initial); setSaving(true) }}>Salvar como…</button>
      )}
      {done && <small className="savedmsg" role="status">{done}</small>}
    </>
  )
}
