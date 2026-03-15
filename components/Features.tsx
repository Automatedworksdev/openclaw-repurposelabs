export default function Features() {
  const features = [
    {
      title: 'Paste URL or Text',
      description: 'Drop a blog link, YouTube URL, or paste raw text. Our AI extracts key insights.',
      icon: '📋',
    },
    {
      title: 'Choose Formats',
      description: 'Select from 10+ output formats: Twitter threads, LinkedIn posts, newsletter, script, carousel, FAQ.',
      icon: '🎯',
    },
    {
      title: 'AI Repurposing',
      description: 'Context‑aware AI rewrites content for each platform, preserving core message while optimizing tone.',
      icon: '🤖',
    },
    {
      title: 'SEO Optimization',
      description: 'All outputs include SEO‑friendly keywords, meta descriptions, and answer‑engine formatting.',
      icon: '🔍',
    },
    {
      title: 'Export & Schedule',
      description: 'One‑click export to Canva, Buffer, HubSpot, or download as PDF/CSV.',
      icon: '📤',
    },
    {
      title: 'Analytics',
      description: 'Track performance across platforms, see what content works best, iterate faster.',
      icon: '📊',
    },
  ]

  const formats = [
    { name: 'Twitter Thread', count: '5‑7 tweets' },
    { name: 'LinkedIn Post', count: 'Long‑form + carousel' },
    { name: 'Newsletter', count: 'Email‑ready HTML' },
    { name: 'YouTube Script', count: 'Video outline + hooks' },
    { name: 'Instagram Carousel', count: '10 slides + captions' },
    { name: 'Blog Summary', count: 'TL;DR + key takeaways' },
    { name: 'FAQ Page', count: 'Q&A from content' },
    { name: 'Press Release', count: 'Professional PR format' },
    { name: 'Podcast Outline', count: 'Episode structure' },
    { name: 'SEO Meta', count: 'Title, description, tags' },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
          <p className="text-xl text-gray-600">
            From one piece of content to a complete multi‑channel campaign in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feat, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-primary-300 transition">
              <div className="text-4xl mb-4">{feat.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feat.title}</h3>
              <p className="text-gray-600">{feat.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-10">10+ Output Formats</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {formats.map((format, idx) => (
              <div key={idx} className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-center hover:bg-primary-100 transition">
                <div className="font-bold text-primary-800">{format.name}</div>
                <div className="text-sm text-primary-600 mt-1">{format.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}