import { useState } from 'react';
import { SleepProvider } from './contexts/SleepContext';
import { SleepTracker } from './components/SleepTracker';
import { SoundLibrary } from './components/SoundLibrary';
import { SleepAnalysis } from './components/SleepAnalysis';
import { HealthBenefits } from './components/HealthBenefits';
import { Settings } from './components/Settings';

type TabType = 'tracker' | 'sounds' | 'analysis' | 'benefits' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('tracker');

  const tabs = [
    { id: 'tracker' as TabType, name: 'Monitor', icon: '🌙' },
    { id: 'sounds' as TabType, name: 'Sons', icon: '🎵' },
    { id: 'analysis' as TabType, name: 'Análise', icon: '📊' },
    { id: 'benefits' as TabType, name: 'Benefícios', icon: '✨' },
    { id: 'settings' as TabType, name: 'Config', icon: '⚙️' },
  ];

  return (
    <SleepProvider>
      <div className="min-h-screen pb-24 px-4 md:px-8 py-8">
        {/* Header */}
        <header className="max-w-6xl mx-auto mb-8">
          <div className="glass-card">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-3xl">😴</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">DreamTrack</h1>
                <p className="text-white/50 text-sm">
                  Seu companheiro para um sono de qualidade
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-6xl mx-auto">
          {activeTab === 'tracker' && <SleepTracker />}
          {activeTab === 'sounds' && <SoundLibrary />}
          {activeTab === 'analysis' && <SleepAnalysis />}
          {activeTab === 'benefits' && <HealthBenefits />}
          {activeTab === 'settings' && <Settings />}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-dark-900/95 backdrop-blur-lg border-t border-white/10 shadow-2xl">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-1 py-3 px-4 transition-all ${
                    activeTab === tab.id
                      ? 'text-primary-400'
                      : 'text-white/50 hover:text-white/70'
                  }`}
                >
                  <span className="text-2xl">{tab.icon}</span>
                  <span className="text-xs font-medium">{tab.name}</span>
                  {activeTab === tab.id && (
                    <div className="w-1 h-1 bg-primary-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </SleepProvider>
  );
}

export default App;
