import { useState } from 'react';

interface ColorPickerProps {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  onChange: (colors: any) => void;
}

export default function ColorPicker({ colors, onChange }: ColorPickerProps) {
  const [activeColor, setActiveColor] = useState<string | null>(null);

  const handleColorChange = (key: string, value: string) => {
    onChange({
      ...colors,
      [key]: value
    });
  };

  const colorPresets = [
    { name: 'Blue Theme', colors: { primary: '#0ea5e9', secondary: '#38bdf8', accent: '#f59e0b' } },
    { name: 'Purple Theme', colors: { primary: '#8b5cf6', secondary: '#a78bfa', accent: '#ec4899' } },
    { name: 'Green Theme', colors: { primary: '#10b981', secondary: '#34d399', accent: '#fbbf24' } },
    { name: 'Dark Theme', colors: { primary: '#1f2937', secondary: '#374151', accent: '#f59e0b' } },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold">Customize Colors</h3>

      {/* Color Inputs */}
      <div className="space-y-4">
        {Object.entries(colors).map(([key, value]) => (
          <div key={key}>
            <label className="block text-sm font-semibold mb-2 capitalize">
              {key} Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={value}
                onChange={(e) => handleColorChange(key, e.target.value)}
                className="w-12 h-12 rounded border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={value}
                onChange={(e) => handleColorChange(key, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="#000000"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Preset Themes */}
      <div>
        <h4 className="font-semibold mb-3">Quick Presets</h4>
        <div className="grid grid-cols-2 gap-3">
          {colorPresets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => onChange({ ...colors, ...preset.colors })}
              className="p-3 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition text-left"
            >
              <p className="text-sm font-semibold mb-2">{preset.name}</p>
              <div className="flex gap-1">
                <div
                  className="w-6 h-6 rounded"
                  style={{ backgroundColor: preset.colors.primary }}
                ></div>
                <div
                  className="w-6 h-6 rounded"
                  style={{ backgroundColor: preset.colors.secondary }}
                ></div>
                <div
                  className="w-6 h-6 rounded"
                  style={{ backgroundColor: preset.colors.accent }}
                ></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
