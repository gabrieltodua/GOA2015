import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [cur, setCur] = useState("")
  const [nextId, setNextId] = useState(1)
  const [onlyImportant, setOnlyImportant] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleChange(e) {
    setCur(e.target.value)
  }

  function addNote() {
    if (cur.trim() === "") return
    setNotes(prev => [...prev, { id: nextId, text: cur, important: false }])
    setNextId(prev => prev + 1)
    setCur("")
    setSaved(true)
  }

  function deleteNote(id) {
    setNotes(prev => prev.filter(n => n.id !== id))
  }

  function toggleImportant(id) {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, important: !n.important } : n))
  }

  useEffect(() => {
    document.title = notes.length > 0 ? `ჩანაწერები (${notes.length})` : `ჩანაწერები (ცარიელი)`
  }, [notes])

  useEffect(() => {
    if (!saved) return
    const timer = setTimeout(() => setSaved(false), 2000)
    return () => clearTimeout(timer)
  }, [saved])

  const visibleNotes = onlyImportant ? notes.filter(n => n.important) : notes

  return (
    <>
      <input type="text" value={cur} onChange={handleChange} />
      <button onClick={addNote}>დამატება</button>
      {saved && <p>შენახულია!</p>}

      <p>სულ ჩანაწერი: {notes.length}</p>

      <label>
        <input
          type="checkbox"
          checked={onlyImportant}
          onChange={e => setOnlyImportant(e.target.checked)}
        />
        მხოლოდ მნიშვნელოვანი
      </label>

      <div>
        {visibleNotes.map(n => (
          <div key={n.id}>
            <h3>{n.important ? "⭐ " : ""}{n.text}</h3>
            <button onClick={() => toggleImportant(n.id)}>
              {n.important ? "მოხსნა" : "მნიშვნელოვნად მონიშვნა"}
            </button>
            <button onClick={() => deleteNote(n.id)}>წაშლა</button>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
