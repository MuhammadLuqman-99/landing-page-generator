export interface Template {
  id: string;
  name: string;
  category: 'Business' | 'SaaS' | 'E-commerce' | 'Agency' | 'Personal';
  thumbnail: string;
  sections: Section[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
}

export interface Section {
  id: string;
  type: 'hero' | 'features' | 'pricing' | 'testimonials' | 'cta' | 'footer';
  content: any;
}

export const templates: Template[] = [
  {
    id: 'saas-modern',
    name: 'Modern SaaS',
    category: 'SaaS',
    thumbnail: '/templates/saas-modern.png',
    colors: {
      primary: '#0ea5e9',
      secondary: '#38bdf8',
      accent: '#f59e0b',
      background: '#ffffff',
      text: '#1f2937'
    },
    sections: [
      {
        id: 'hero-1',
        type: 'hero',
        content: {
          headline: 'Build Your Dream SaaS Product',
          subheadline: 'The all-in-one platform to launch, grow, and scale your business',
          ctaText: 'Start Free Trial',
          ctaLink: '#',
          image: '/images/hero-saas.svg'
        }
      },
      {
        id: 'features-1',
        type: 'features',
        content: {
          title: 'Everything You Need',
          subtitle: 'Powerful features to help you succeed',
          features: [
            { icon: '🚀', title: 'Fast Setup', description: 'Get started in minutes, not days' },
            { icon: '📊', title: 'Analytics', description: 'Track your progress with detailed insights' },
            { icon: '🔒', title: 'Secure', description: 'Enterprise-grade security built-in' },
            { icon: '⚡', title: 'Lightning Fast', description: 'Optimized for speed and performance' }
          ]
        }
      },
      {
        id: 'pricing-1',
        type: 'pricing',
        content: {
          title: 'Simple, Transparent Pricing',
          plans: [
            {
              name: 'Starter',
              price: '$29',
              period: '/month',
              features: ['Up to 10 users', 'Basic analytics', 'Email support'],
              cta: 'Get Started'
            },
            {
              name: 'Pro',
              price: '$99',
              period: '/month',
              featured: true,
              features: ['Unlimited users', 'Advanced analytics', 'Priority support', 'Custom integrations'],
              cta: 'Start Free Trial'
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              period: '',
              features: ['Everything in Pro', 'Dedicated support', 'SLA guarantee', 'Custom development'],
              cta: 'Contact Sales'
            }
          ]
        }
      },
      {
        id: 'cta-1',
        type: 'cta',
        content: {
          title: 'Ready to Get Started?',
          subtitle: 'Join thousands of companies already using our platform',
          ctaText: 'Start Your Free Trial',
          ctaLink: '#'
        }
      }
    ]
  },
  {
    id: 'agency-creative',
    name: 'Creative Agency',
    category: 'Agency',
    thumbnail: '/templates/agency-creative.png',
    colors: {
      primary: '#8b5cf6',
      secondary: '#a78bfa',
      accent: '#ec4899',
      background: '#0f172a',
      text: '#f1f5f9'
    },
    sections: [
      {
        id: 'hero-2',
        type: 'hero',
        content: {
          headline: 'We Create Digital Experiences',
          subheadline: 'Transform your brand with stunning design and development',
          ctaText: 'View Our Work',
          ctaLink: '#',
          image: '/images/hero-agency.svg'
        }
      },
      {
        id: 'features-2',
        type: 'features',
        content: {
          title: 'Our Services',
          subtitle: 'End-to-end digital solutions',
          features: [
            { icon: '🎨', title: 'Brand Design', description: 'Create memorable brand identities' },
            { icon: '💻', title: 'Web Development', description: 'Build fast, responsive websites' },
            { icon: '📱', title: 'Mobile Apps', description: 'Native and cross-platform apps' },
            { icon: '🎬', title: 'Video Production', description: 'Engaging video content' }
          ]
        }
      },
      {
        id: 'testimonials-1',
        type: 'testimonials',
        content: {
          title: 'What Clients Say',
          testimonials: [
            {
              quote: 'Best agency we\'ve worked with. Professional, creative, and on time.',
              author: 'John Doe',
              role: 'CEO, TechCorp',
              avatar: '/images/avatar-1.jpg'
            },
            {
              quote: 'They transformed our brand completely. Couldn\'t be happier!',
              author: 'Jane Smith',
              role: 'Founder, StartupXYZ',
              avatar: '/images/avatar-2.jpg'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'ecommerce-minimal',
    name: 'Minimal E-commerce',
    category: 'E-commerce',
    thumbnail: '/templates/ecommerce-minimal.png',
    colors: {
      primary: '#000000',
      secondary: '#374151',
      accent: '#ef4444',
      background: '#ffffff',
      text: '#111827'
    },
    sections: [
      {
        id: 'hero-3',
        type: 'hero',
        content: {
          headline: 'Premium Quality, Everyday Style',
          subheadline: 'Discover our curated collection of timeless pieces',
          ctaText: 'Shop Now',
          ctaLink: '#',
          image: '/images/hero-ecommerce.svg'
        }
      },
      {
        id: 'features-3',
        type: 'features',
        content: {
          title: 'Why Shop With Us',
          subtitle: 'The best shopping experience',
          features: [
            { icon: '🚚', title: 'Free Shipping', description: 'On orders over $50' },
            { icon: '↩️', title: 'Easy Returns', description: '30-day return policy' },
            { icon: '💳', title: 'Secure Payment', description: 'Safe and encrypted' },
            { icon: '⭐', title: 'Quality Guaranteed', description: 'Premium materials' }
          ]
        }
      }
    ]
  }
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): Template[] => {
  return templates.filter(template => template.category === category);
};
