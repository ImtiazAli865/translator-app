'use client'

import { useState } from 'react'

export default function Home() {
  const [text, setText] = useState('')
  const [translation, setTranslation] = useState('')
  const [direction, setDirection] = useState('en-to-ur')
  const [loading, setLoading] = useState(false)

  async function translate() {
    if (!text.trim()) return
    setLoading(true)
    setTranslation('')

    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, direction })
    })

    const data = await res.json()
    setTranslation(data.translation)
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-slate-900 flex justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold text-sky-400 mb-2 text-center">🌐 AI Translator</h1>
        <p className="text-slate-400 text-center mb-8">Urdu ↔ English — Powered by Claude AI</p>

        {/* Direction Toggle */}
        <div className="flex gap-3 mb-6 justify-center">
          <button
            onClick={() => setDirection('en-to-ur')}
            className={`px-4 py-2 rounded-lg font-medium text-sm ${
              direction === 'en-to-ur'
                ? 'bg-sky-400 text-slate-900'
                : 'bg-slate-700 text-slate-300'
            }`}
          >
            English → اردو
          </button>
          <button
            onClick={() => setDirection('ur-to-en')}
            className={`px-4 py-2 rounded-lg font-medium text-sm ${
              direction === 'ur-to-en'
                ? 'bg-sky-400 text-slate-900'
                : 'bg-slate-700 text-slate-300'
            }`}
          >
            اردو → English
          </button>
        </div>

        {/* Input */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={direction === 'en-to-ur' ? 'Enter English text...' : 'اردو متن یہاں لکھیں...'}
          rows={4}
          className="w-full px-4 py-3 rounded-lg bg-slate-800 text-slate-100 border border-slate-600 focus:outline-none focus:border-sky-400 mb-4 text-base"
          dir={direction === 'ur-to-en' ? 'rtl' : 'ltr'}
        />

        {/* Translate Button */}
        <button
          onClick={translate}
          disabled={loading}
          className="w-full py-3 bg-sky-400 text-slate-900 font-bold rounded-lg hover:bg-sky-300 disabled:opacity-50 mb-6"
        >
          {loading ? '⏳ Translating...' : '🌐 Translate'}
        </button>

        {/* Output */}
        {translation && (
          <div className="bg-slate-800 rounded-lg border border-slate-600 p-4">
            <p className="text-xs text-slate-400 mb-2">Translation:</p>
            <p
              className="text-slate-100 text-base leading-relaxed"
              dir={direction === 'en-to-ur' ? 'rtl' : 'ltr'}
            >
              {translation}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}