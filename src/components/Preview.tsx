import { Template } from '@/templates/templates';

interface PreviewProps {
  template: Template;
  colors: typeof import('@/templates/templates').templates[0]['colors'];
}

export default function Preview({ template, colors }: PreviewProps) {
  return (
    <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
      {template.sections.map((section, index) => (
        <div key={section.id}>
          {section.type === 'hero' && (
            <div
              className="min-h-[500px] flex items-center justify-center p-12 text-white"
              style={{
                background: `linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})`
              }}
            >
              <div className="text-center max-w-4xl">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  {section.content.headline}
                </h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90">
                  {section.content.subheadline}
                </p>
                <button
                  className="px-8 py-4 bg-white font-bold rounded-lg text-gray-900 hover:shadow-xl transition"
                  style={{ color: colors.primary }}
                >
                  {section.content.ctaText}
                </button>
              </div>
            </div>
          )}

          {section.type === 'features' && (
            <div className="py-20 px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>
                    {section.content.title}
                  </h2>
                  <p className="text-xl text-gray-600">{section.content.subtitle}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {section.content.features.map((feature: any, idx: number) => (
                    <div key={idx} className="text-center p-6 rounded-lg hover:shadow-lg transition">
                      <div className="text-5xl mb-4">{feature.icon}</div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section.type === 'pricing' && (
            <div className="py-20 px-8 bg-gray-50">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12" style={{ color: colors.primary }}>
                  {section.content.title}
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {section.content.plans.map((plan: any, idx: number) => (
                    <div
                      key={idx}
                      className={`bg-white rounded-xl p-8 ${plan.featured ? 'ring-4 ring-blue-500 scale-105' : ''}`}
                    >
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <div className="mb-6">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        <span className="text-gray-600">{plan.period}</span>
                      </div>
                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feature: string, i: number) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        className="w-full py-3 rounded-lg font-semibold"
                        style={{
                          backgroundColor: plan.featured ? colors.primary : 'white',
                          color: plan.featured ? 'white' : colors.primary,
                          border: `2px solid ${colors.primary}`
                        }}
                      >
                        {plan.cta}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section.type === 'cta' && (
            <div
              className="py-20 px-8 text-white text-center"
              style={{ backgroundColor: colors.primary }}
            >
              <h2 className="text-4xl font-bold mb-4">{section.content.title}</h2>
              <p className="text-xl mb-8 opacity-90">{section.content.subtitle}</p>
              <button className="px-8 py-4 bg-white font-bold rounded-lg hover:shadow-xl transition"
                style={{ color: colors.primary }}
              >
                {section.content.ctaText}
              </button>
            </div>
          )}

          {section.type === 'testimonials' && (
            <div className="py-20 px-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12" style={{ color: colors.primary }}>
                  {section.content.title}
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {section.content.testimonials.map((testimonial: any, idx: number) => (
                    <div key={idx} className="bg-white p-8 rounded-xl shadow-lg">
                      <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                        <div>
                          <p className="font-bold">{testimonial.author}</p>
                          <p className="text-sm text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
