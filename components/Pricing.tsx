export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '£19',
      period: '/month',
      description: 'For solo creators & side projects',
      features: [
        '5 repurposes per month',
        '5 output formats',
        'Basic SEO optimization',
        'Email support',
        'Export to PDF/CSV',
        '1 user seat',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Pro',
      price: '£49',
      period: '/month',
      description: 'For marketers & small teams',
      features: [
        'Unlimited repurposes',
        'All 10+ formats',
        'Advanced SEO + answer‑engine optimization',
        'Priority support',
        'Export to Canva, Buffer, HubSpot',
        '3 user seats',
        'API access',
        'White‑label reports',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Team',
      price: '£99',
      period: '/month',
      description: 'For agencies & SaaS companies',
      features: [
        'Everything in Pro',
        '10 user seats',
        'Custom workflow automation',
        'Dedicated account manager',
        'SLA & onboarding',
        'Custom format templates',
        'Advanced analytics',
        'SSO & security audit',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600">
            Start free, upgrade as you grow. No contracts, cancel anytime.
          </p>
          <div className="mt-8 inline-flex items-center bg-white rounded-full p-1 border border-gray-300">
            <button className="px-6 py-2 rounded-full bg-primary-600 text-white font-medium">
              Monthly
            </button>
            <button className="px-6 py-2 rounded-full text-gray-600 font-medium">
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-2xl border-2 p-8 relative ${
                plan.popular
                  ? 'border-primary-500 shadow-xl scale-105'
                  : 'border-gray-200 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center">
                    <svg className="w-5 h-5 text-primary-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-bold transition ${
                  plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          All plans include a 14‑day free trial. No credit card required.
          <br />
          Need a custom plan? <a href="#" className="text-primary-600 font-medium">Contact us</a>.
        </div>
      </div>
    </section>
  )
}