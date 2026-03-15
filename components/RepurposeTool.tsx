'use client'

import { useState } from 'react'

const FORMATS = [
  { id: 'twitter', name: 'Twitter Thread', description: '5‑7 tweet thread with hooks' },
  { id: 'linkedin', name: 'LinkedIn Post', description: 'Long‑form professional post' },
  { id: 'newsletter', name: 'Newsletter', description: 'Email‑ready HTML with personal tone' },
  { id: 'script', name: 'YouTube Script', description: 'Video outline with hooks & timestamps' },
  { id: 'carousel', name: 'Instagram Carousel', description: '10 slides + captions' },
  { id: 'summary', name: 'Blog Summary', description: 'TL;DR + key takeaways' },
  { id: 'faq', name: 'FAQ Page', description: 'Q&A extracted from content' },
  { id: 'press', name: 'Press Release', description: 'Professional PR format' },
  { id: 'podcast', name: 'Podcast Outline', description: 'Episode structure & talking points' },
  { id: 'seo', name: 'SEO Meta', description: 'Title, description, keywords' },
]

export default function RepurposeTool() {
  const [content, setContent] = useState('')
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['twitter', 'linkedin'])
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const [url, setUrl] = useState('')

  const handleFormatToggle = (formatId: string) => {
    setSelectedFormats(prev =>
      prev.includes(formatId)
        ? prev.filter(id => id !== formatId)
        : [...prev, formatId]
    )
  }

  const handleRepurpose = async () => {
    if (!content.trim() && !url.trim()) {
      alert('Please enter content or a URL')
      return
    }

    if (selectedFormats.length === 0) {
      alert('Please select at least one format')
      return
    }

    setLoading(true)
    setResults([])

    try {
      const inputContent = url.trim() ? `URL: ${url}\n\nExtract and repurpose this content.` : content

      const response = await fetch('/api/repurpose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: inputContent,
          formats: selectedFormats,
        }),
      })

      if (!response.ok) {
        throw new Error('Repurposing failed')
      }

      const data = await response.json()
      setResults(data.outputs || [])
    } catch (error) {
      console.error(error)
      alert('Failed to repurpose content. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  const handleExport = (format: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `repurposed-${format}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-bold mb-8 text-center">AI Repurposing Tool</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left column: Input */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">URL (optional)</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/blog/post"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <div className="text-sm text-gray-500 mt-1">Paste a blog, article, or YouTube URL</div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Or paste content directly</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your blog post, article, transcript, or any content here..."
              rows={10}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />
            <div className="text-sm text-gray-500 mt-1">
              {content.length} characters • Aim for 500‑5000 characters for best results
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Select Output Formats</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {FORMATS.map((format) => (
                <button
                  key={format.id}
                  onClick={() => handleFormatToggle(format.id)}
                  className={`p-3 border rounded-xl text-left transition ${
                    selectedFormats.includes(format.id)
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="font-medium">{format.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{format.description}</div>
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-500 mt-3">
              {selectedFormats.length} format(s) selected
            </div>
          </div>

          <button
            onClick={handleRepurpose}
            disabled={loading || (!content.trim() && !url.trim())}
            className="w-full py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Repurposing...
              </span>
            ) : (
              '✨ Repurpose Content Now'
            )}
          </button>
        </div>

        {/* Right column: Results */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Results</h3>
          
          {results.length === 0 && !loading ? (
            <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-300 rounded-xl">
              <div className="text-4xl mb-4">📄</div>
              <div>Your repurposed content will appear here</div>
              <div className="text-sm mt-2">Select formats and click "Repurpose"</div>
            </div>
          ) : (
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
              {results.map((result, idx) => (
                <div key={idx} className="border border-gray-200 rounded-xl p-5 bg-gray-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-lg capitalize">{result.format}</h4>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCopy(result.content)}
                        className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
                      >
                        Copy
                      </button>
                      <button
                        onClick={() => handleExport(result.format, result.content)}
                        className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
                      >
                        Export
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-gray-700 whitespace-pre-wrap bg-white p-4 rounded-lg border">
                    {result.content}
                  </div>
                  {result.suggestions && (
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-2">💡 Suggestions</div>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {result.suggestions.map((suggestion: string, sIdx: number) => (
                          <li key={sIdx}>• {suggestion}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {results.length > 0 && (
            <div className="pt-4 border-t">
              <div className="text-sm text-gray-600 mb-3">Export all results:</div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                  Export as ZIP
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">
                  Share via Link
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">
                  Schedule to Buffer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}