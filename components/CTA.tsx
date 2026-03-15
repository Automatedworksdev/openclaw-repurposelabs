export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Repurposing in <span className="text-primary-200">60 Seconds</span>
          </h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Join 500+ creators, marketers, and agencies who save 10+ hours per week.
            No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your work email"
              className="px-6 py-4 rounded-xl text-gray-900 flex-grow"
            />
            <button className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition shadow-lg">
              Start Free Trial
            </button>
          </div>
          <div className="mt-8 text-primary-200 text-sm">
            ✅ 14‑day free trial • No setup fee • Cancel anytime
          </div>
          <div className="mt-12 pt-8 border-t border-primary-500">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-primary-200">Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold">10k+</div>
                <div className="text-primary-200">Repurposes</div>
              </div>
              <div>
                <div className="text-3xl font-bold">4.9★</div>
                <div className="text-primary-200">Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold">£0</div>
                <div className="text-primary-200">Startup cost</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}