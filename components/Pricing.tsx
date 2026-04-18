'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    description: 'Perfect for side projects and individual developers.',
    features: [
      '1 project',
      'Up to 1,000 users',
      '5GB storage',
      'Basic analytics',
      'Community support',
      'API access',
    ],
    notIncluded: ['Advanced analytics', 'Team collaboration', 'Priority support', 'Custom integrations'],
    cta: 'Get started free',
    highlight: false,
    badge: null,
  },
  {
    name: 'Pro',
    monthly: 49,
    annual: 39,
    description: 'For growing teams building production products.',
    features: [
      'Unlimited projects',
      'Up to 50,000 users',
      '100GB storage',
      'Advanced analytics',
      'Team collaboration (5 seats)',
      'Priority support',
      'Custom integrations',
      'Automated workflows',
    ],
    notIncluded: ['SSO & SAML', 'Dedicated infrastructure'],
    cta: 'Start Pro trial',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    monthly: 199,
    annual: 159,
    description: 'For large organizations with advanced needs.',
    features: [
      'Unlimited everything',
      'Unlimited users',
      '1TB storage',
      'AI-powered analytics',
      'Unlimited team seats',
      '24/7 dedicated support',
      'Custom integrations',
      'Automated workflows',
      'SSO & SAML',
      'Dedicated infrastructure',
    ],
    notIncluded: [],
    cta: 'Contact sales',
    highlight: false,
    badge: null,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Pricing
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Simple, transparent
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              pricing
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            No hidden fees. No surprise charges. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                !annual ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Annual
              <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-semibold">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 border ${
                plan.highlight
                  ? 'bg-gradient-to-b from-blue-600 to-indigo-700 border-blue-500 shadow-2xl text-white'
                  : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-lg font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <p className={`text-sm ${plan.highlight ? 'text-blue-200' : 'text-gray-500'}`}>{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className={`text-5xl font-extrabold ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    ${annual ? plan.annual : plan.monthly}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-blue-200' : 'text-gray-400'}`}>/month</span>
                </div>
                {annual && plan.monthly !== plan.annual && (
                  <p className={`text-xs mt-1 ${plan.highlight ? 'text-blue-200' : 'text-gray-400'}`}>
                    Billed annually — save ${(plan.monthly - plan.annual) * 12}/yr
                  </p>
                )}
              </div>

              <a
                href="#"
                className={`block text-center font-semibold text-sm py-3 px-6 rounded-xl mb-8 transition-all ${
                  plan.highlight
                    ? 'bg-white text-blue-600 hover:bg-blue-50 shadow-lg'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg'
                }`}
              >
                {plan.cta}
              </a>

              <div className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-blue-200' : 'text-blue-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-sm ${plan.highlight ? 'text-blue-100' : 'text-gray-600'}`}>{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-blue-400' : 'text-gray-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className={`text-sm ${plan.highlight ? 'text-blue-300' : 'text-gray-400'}`}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
