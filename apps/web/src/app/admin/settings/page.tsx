'use client';

import { useState } from 'react';
import { Settings, Palette, Mail, Bell, CheckCircle2, Save } from 'lucide-react';

export default function AdminSettingsPage() {
  const [theme, setTheme] = useState('dark_emerald');
  const [institutionName, setInstitutionName] = useState('Stanford Institute of Technology');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Institution Settings & White-labeling</h1>
        <p className="text-sm text-gray-400 mt-1">Configure portal branding, themes, subscription limits, and email integration templates.</p>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-2xl border-gray-800 space-y-6 max-w-2xl">
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Institution Display Name
          </label>
          <input
            type="text"
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white font-medium focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Portal Color Theme
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white font-medium focus:outline-none focus:border-blue-500 text-sm"
          >
            <option value="dark_emerald">Dark Emerald (Default)</option>
            <option value="ocean_blue">Ocean Blue</option>
            <option value="royal_purple">Royal Purple</option>
          </select>
        </div>

        {saved && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> Settings updated successfully!
          </div>
        )}

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-blue-500 text-gray-950 font-bold text-sm hover:bg-blue-400 shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
        >
          <Save className="h-4 w-4" /> Save Institution Configuration
        </button>
      </form>
    </div>
  );
}
