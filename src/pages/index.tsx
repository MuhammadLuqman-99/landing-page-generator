import { useState } from 'react';
import Head from 'next/head';
import { templates, Template } from '@/templates/templates';
import TemplateGallery from '@/components/TemplateGallery';
import Editor from '@/components/Editor';
import { FaRocket, FaLightbulb, FaCode, FaMagic } from 'react-icons/fa';

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [showEditor, setShowEditor] = useState(false);

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setShowEditor(true);
  };

  const handleBackToGallery = () => {
    setShowEditor(false);
    setSelectedTemplate(null);
  };

  return (
    <>
      <Head>
        <title>Landing Page Generator | Create Beautiful Landing Pages</title>
        <meta name="description" content="Create stunning, professional landing pages in minutes. No coding required!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {!showEditor ? (
          <>
            {/* Hero Section */}
            <section className="relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center">
                  <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
                    Landing Page Generator
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                    Create stunning, high-converting landing pages in minutes. No coding required!
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                      <FaRocket className="text-4xl text-blue-600 mb-4 mx-auto" />
                      <h3 className="font-bold text-lg mb-2">Quick Start</h3>
                      <p className="text-gray-600 text-sm">Launch in minutes</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                      <FaLightbulb className="text-4xl text-yellow-500 mb-4 mx-auto" />
                      <h3 className="font-bold text-lg mb-2">Smart Templates</h3>
                      <p className="text-gray-600 text-sm">Pre-designed layouts</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                      <FaMagic className="text-4xl text-purple-600 mb-4 mx-auto" />
                      <h3 className="font-bold text-lg mb-2">Customize</h3>
                      <p className="text-gray-600 text-sm">Make it yours</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                      <FaCode className="text-4xl text-green-600 mb-4 mx-auto" />
                      <h3 className="font-bold text-lg mb-2">Export Code</h3>
                      <p className="text-gray-600 text-sm">Download HTML/CSS</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Template Gallery */}
            <TemplateGallery
              templates={templates}
              onSelectTemplate={handleSelectTemplate}
            />

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 mt-20">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-gray-400">
                  Made with ❤️ by Muhammad Luqman | Digital Marketer & Developer
                </p>
                <p className="text-gray-500 mt-2">
                  © 2024 Landing Page Generator. All rights reserved.
                </p>
              </div>
            </footer>
          </>
        ) : (
          <Editor
            template={selectedTemplate!}
            onBack={handleBackToGallery}
          />
        )}
      </main>
    </>
  );
}
