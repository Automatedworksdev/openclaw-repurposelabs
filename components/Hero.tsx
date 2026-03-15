export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-50" />
      <div className="relative container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Turn <span className="text-primary-600">One Blog</span> into{' '}
            <span className="text-primary-600">10+ Formats</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            AI‑powered content repurposing that saves hours, boosts SEO, and multiplies your reach.
            From blog to social posts, newsletter, script, carousel—in one click.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition shadow-lg hover:shadow-xl">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl border-2 border-primary-200 hover:border-primary-300 transition shadow-md">
              Watch Demo (2 min)
            </button>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">24h</div>
              <div className="text-sm text-gray-500">Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">80%</div>
              <div className="text-sm text-gray-500">Cost saving</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">10×</div>
              <div className="text-sm text-gray-500">More reach</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">£0</div>
              <div className="text-sm text-gray-500">Startup cost</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}