import { Template } from '@/templates/templates';
import { FaRocket } from 'react-icons/fa';

interface TemplateGalleryProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
}

export default function TemplateGallery({ templates, onSelectTemplate }: TemplateGalleryProps) {
  const categories = ['All', 'SaaS', 'Agency', 'E-commerce', 'Business', 'Personal'];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Template
        </h2>
        <p className="text-xl text-gray-600">
          Select a template to start building your landing page
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            className="px-6 py-2 rounded-full bg-white text-gray-700 hover:bg-blue-600 hover:text-white transition-colors shadow-md"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer group"
            onClick={() => onSelectTemplate(template)}
          >
            {/* Template Preview */}
            <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 p-8 flex items-center justify-center relative overflow-hidden">
              <div className="text-white text-center z-10">
                <h3 className="text-2xl font-bold mb-2">{template.name}</h3>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {template.category}
                </span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            </div>

            {/* Template Info */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-bold text-lg text-gray-900">{template.name}</h4>
                  <p className="text-sm text-gray-500">{template.sections.length} sections</p>
                </div>
              </div>

              {/* Color Palette */}
              <div className="flex gap-2 mb-4">
                <div
                  className="w-8 h-8 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: template.colors.primary }}
                ></div>
                <div
                  className="w-8 h-8 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: template.colors.secondary }}
                ></div>
                <div
                  className="w-8 h-8 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: template.colors.accent }}
                ></div>
              </div>

              <button
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTemplate(template);
                }}
              >
                <FaRocket />
                Use This Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
