import { useState } from 'react'
import { analysisAPI, complaintsAPI } from '../utils/api'
import { analyzeComplaint } from '../utils/legalMapper' // Fallback
import { useAuth } from '../contexts/AuthContext'

export default function Chat() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState('')
  const { user } = useAuth()

  async function onAnalyze() {
    setLoading(true)
    setError(null)
    setSuccess('')
    try {
      let analysisResult;
      // Try backend API first
      try {
        const response = await analysisAPI.analyze(text)
        analysisResult = response.analysis
        setResult(analysisResult)
      } catch (apiError) {
        // Fallback to client-side analysis if backend is unavailable
        console.warn('Backend API unavailable, using client-side analysis:', apiError)
      const res = await analyzeComplaint(text)
        analysisResult = res
        setResult(analysisResult)
      }

      // Automatically save complaint to database after analysis
      if (analysisResult && user) {
        await saveComplaint(text, analysisResult)
      }
    } catch (err) {
      setError(err.message || 'Failed to analyze complaint. Please try again.')
      console.error('Analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  async function saveComplaint(complaintText, analysisData) {
    setSaving(true)
    try {
      await complaintsAPI.create({
        complaintText,
        analysis: analysisData,
        status: 'draft'
      })
      setSuccess('Complaint saved successfully!')
    } catch (err) {
      console.error('Failed to save complaint:', err)
      // Don't show error to user, just log it
      // The analysis still worked, saving is optional
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header Box */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-100">
        <h2 className="text-3xl font-bold text-brand-plum mb-2">File a Complaint</h2>
        <p className="text-gray-600">Describe your issue. We will map it to relevant legal sections and share reporting links.</p>
      </div>

      {/* Complaint Input Box */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-100">
        <label htmlFor="complaint-text" className="block text-sm font-medium text-gray-700 mb-3">
          Describe your complaint
        </label>
      <textarea
          id="complaint-text"
          className="w-full min-h-40 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-plum focus:border-transparent transition-all duration-200 resize-none"
          placeholder="Type your complaint here in detail..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={onAnalyze}
        disabled={loading || !text.trim()}
          className="btn btn-block mt-4"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </span>
          ) : (
            'Analyze Complaint'
          )}
      </button>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
          <p className="font-medium">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border-l-4 border-green-500 text-green-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
          <p className="font-medium flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {success}
          </p>
        </div>
      )}

      {saving && (
        <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
          <p className="font-medium flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Saving your complaint...
          </p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          {/* Interpretation Box */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-brand-plum mb-3 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Legal Interpretation
            </h3>
            <p className="text-gray-700 leading-relaxed">{result.interpretation}</p>
          </div>

          {/* Relevant Sections Box */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-brand-plum mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Relevant Legal Sections
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {result.sections.map((s, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <p className="font-bold text-brand-plum text-lg mb-2">{s.section}</p>
                  <p className="text-sm text-gray-600 mb-2">{s.act}</p>
                  <p className="text-sm font-semibold text-gray-800 mb-2">{s.title}</p>
                  <p className="text-sm text-gray-700 mb-3">{s.description}</p>
                  {s.penalties && (
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-gray-600">Penalties: </span>
                      <span className="text-xs text-gray-700">{s.penalties}</span>
                    </div>
                  )}
                  {s.procedure && (
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-gray-600">Procedure: </span>
                      <span className="text-xs text-gray-700">{s.procedure}</span>
                    </div>
                  )}
                  {Array.isArray(s.sources) && s.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs font-semibold text-gray-600 mb-1">Sources:</p>
                      <ul className="space-y-1">
                      {s.sources.map((u, i) => (
                          <li key={i}>
                            <a className="text-xs text-brand-pink hover:text-brand-plum underline" href={u} target="_blank" rel="noreferrer">{u}</a>
                          </li>
                      ))}
                    </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Support & Next Steps Box */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-md p-6 border border-blue-100">
            <h3 className="text-xl font-bold text-brand-plum mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Support & Next Steps
            </h3>
            <ul className="space-y-3 text-gray-700">
              {Array.isArray(result.support) && result.support.map((t, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-brand-pink mr-2">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            {Array.isArray(result.helplines) && result.helplines.length > 0 && (
              <div className="mt-4 pt-4 border-t border-blue-200">
                <p className="font-semibold text-gray-800 mb-2">Emergency Helplines:</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {result.helplines.map((h, i) => (
                    <div key={i} className="bg-white rounded-lg p-3 shadow-sm">
                      <span className="font-semibold text-gray-700">{h.name}:</span>
                      <span className="ml-2 text-brand-plum font-bold">{h.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reporting Portals Box */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-brand-plum mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              Reporting Portals
            </h3>
            <ul className="space-y-2">
              {result.portals.map((p, idx) => (
                <li key={idx}>
                  <a 
                    className="text-brand-pink hover:text-brand-plum underline font-medium flex items-center" 
                    href={p.url} 
                    target="_blank" 
                    rel="noreferrer"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <p className="text-xs text-yellow-800">
                <span className="font-semibold">Disclaimer:</span> This tool provides information only and is not legal advice. Please consult with a qualified lawyer for specific legal matters.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 