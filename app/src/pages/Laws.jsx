import laws from '../assets/data/laws.json'
import { useMemo, useState } from 'react'

export default function Laws() {
  const [q, setQ] = useState('')
  const [openDetails, setOpenDetails] = useState({})
  const [openSources, setOpenSources] = useState({})

  const filtered = useMemo(() => {
    const term = q.toLowerCase()
    return laws.filter(l => {
      const haystack = [
        l.section || '',
        l.act || '',
        l.title || '',
        l.description || '',
        l.penalties || '',
        l.procedure || '',
        ...(Array.isArray(l.keywords) ? l.keywords : []),
        ...(Array.isArray(l.sources) ? l.sources : []),
      ].join(' ').toLowerCase()
    	return haystack.includes(term)
    })
  }, [q])

  function toggleDetails(idx) {
    setOpenDetails(prev => ({ ...prev, [idx]: !prev[idx] }))
  }
  function toggleSources(idx) {
    setOpenSources(prev => ({ ...prev, [idx]: !prev[idx] }))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-12 sm:px-16 lg:px-20 xl:px-24 2xl:px-32">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Law Library</h1>

        <input
          type="text"
          placeholder="Search by act, section, keyword, title..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
        />

        <div className="mt-6 space-y-6">
          {filtered.map((l, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {l.section} — {l.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">{l.description}</p>

              <div className="mt-4 flex items-center gap-6">
                {(l.penalties || l.procedure) && (
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); toggleDetails(idx) }}
                    className="text-sm text-blue-600 underline"
                  >
                    Details (penalties & procedure)
                  </a>
                )}
                {Array.isArray(l.sources) && l.sources.length > 0 && (
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); toggleSources(idx) }}
                    className="text-sm text-blue-600 underline"
                  >
                    Sources
                  </a>
                )}
              </div>

              {openDetails[idx] && (
                <div className="mt-3 space-y-2 text-gray-800 text-sm">
                  {l.penalties && (
                    <div><span className="font-medium">Penalties:</span> {l.penalties}</div>
                  )}
                  {l.procedure && (
                    <div><span className="font-medium">Procedure:</span> {l.procedure}</div>
                  )}
                </div>
              )}

              {openSources[idx] && Array.isArray(l.sources) && l.sources.length > 0 && (
                <ul className="mt-3 list-disc pl-5 text-sm text-gray-700">
                  {l.sources.map((s, i) => (
                    <li key={i}><a className="text-pink-600 underline" href={s} target="_blank" rel="noreferrer">{s}</a></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 