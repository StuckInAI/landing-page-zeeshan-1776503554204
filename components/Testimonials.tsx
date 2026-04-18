const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Nexus AI',
    avatar: 'SC',
    color: 'bg-blue-500',
    content: 'LaunchPad transformed how our engineering team operates. We shipped 3x faster in the first month and our infrastructure costs dropped by 40%. Absolutely game-changing.',
    stars: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Founder at BuildFast',
    avatar: 'MR',
    color: 'bg-indigo-500',
    content: 'I was skeptical at first, but after one week I was completely sold. The automation features alone save us 20+ hours a week. Worth every penny.',
    stars: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Head of Product at Flowly',
    avatar: 'PP',
    color: 'bg-purple-500',
    content: 'The analytics dashboard is incredible. We finally have visibility into what our users are actually doing, and the insights have driven a 60% improvement in retention.',
    stars: 5,
  },
  {
    name: 'James Wilson',
    role: 'Engineering Lead at Stackr',
    avatar: 'JW',
    color: 'bg-pink-500',
    content: 'Security was our biggest concern but LaunchPad\'s enterprise features made our security team happy from day one. The compliance tooling is best-in-class.',
    stars: 5,
  },
  {
    name: 'Aisha Johnson',
    role: 'CEO at Orbit SaaS',
    avatar: 'AJ',
    color: 'bg-rose-500',
    content: 'We evaluated 12 platforms before choosing LaunchPad. Nothing else comes close for the combination of power, simplicity, and price. Our team loves it.',
    stars: 5,
  },
  {
    name: 'Tom Nakamura',
    role: 'VP Engineering at Relay',
    avatar: 'TN',
    color: 'bg-teal-500',
    content: 'The integrations work flawlessly. We connected all our existing tools in under an hour and had our first automated workflow running the same day. Remarkable.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Loved by teams
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              worldwide
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Join thousands of companies building their products with LaunchPad.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {/* Content */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
