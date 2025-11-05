import { useState } from 'react';
import { Template } from '@/templates/templates';
import { FaArrowLeft, FaDownload, FaPalette, FaMobile, FaDesktop, FaTablet } from 'react-icons/fa';
import Preview from './Preview';
import ColorPicker from './ColorPicker';

interface EditorProps {
  template: Template;
  onBack: () => void;
}

export default function Editor({ template, onBack }: EditorProps) {
  const [colors, setColors] = useState(template.colors);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const handleExport = () => {
    // Simple HTML export
    const html = generateHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
  };

  const generateHTML = () => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${template.name}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        :root {
            --primary: ${colors.primary};
            --secondary: ${colors.secondary};
            --accent: ${colors.accent};
        }
    </style>
</head>
<body>
    ${renderSections()}
</body>
</html>`;
  };

  const renderSections = () => {
    return template.sections.map(section => {
      if (section.type === 'hero') {
        return `
    <section class="min-h-screen flex items-center justify-center bg-gradient-to-br" style="background: linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})">
        <div class="text-center text-white p-8">
            <h1 class="text-6xl font-bold mb-4">${section.content.headline}</h1>
            <p class="text-2xl mb-8">${section.content.subheadline}</p>
            <a href="${section.content.ctaLink}" class="inline-block px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:shadow-lg transition">
                ${section.content.ctaText}
            </a>
        </div>
    </section>`;
      }
      return '';
    }).join('\n');
  };

  const previewSizes = {
    desktop: 'w-full',
    tablet: 'w-[768px]',
    mobile: 'w-[375px]'
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-full px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left */}
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <FaArrowLeft />
                Back
              </button>
              <div className="border-l border-gray-300 pl-4">
                <h2 className="font-bold text-lg">{template.name}</h2>
                <p className="text-sm text-gray-500">Editing</p>
              </div>
            </div>

            {/* Center - Preview Mode */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`p-2 rounded ${previewMode === 'desktop' ? 'bg-white shadow' : ''}`}
              >
                <FaDesktop />
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`p-2 rounded ${previewMode === 'tablet' ? 'bg-white shadow' : ''}`}
              >
                <FaTablet />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`p-2 rounded ${previewMode === 'mobile' ? 'bg-white shadow' : ''}`}
              >
                <FaMobile />
              </button>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                <FaPalette />
                Colors
              </button>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                <FaDownload />
                Export HTML
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar - Color Picker */}
        {showColorPicker && (
          <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
            <ColorPicker colors={colors} onChange={setColors} />
          </div>
        )}

        {/* Preview Area */}
        <div className="flex-1 p-8 overflow-auto">
          <div className="flex justify-center">
            <div className={`${previewSizes[previewMode]} transition-all duration-300`}>
              <Preview template={template} colors={colors} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
