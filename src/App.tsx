import React, { useState } from 'react';
import type { NavSection } from './types';
import { CharanProvider } from './store/useCharanStore';
import { ThemeProvider } from './store/useTheme';
import { Layout } from './components/Layout';
import { OverviewView } from './components/views/OverviewView';
import { RoadmapView } from './components/views/RoadmapView';
import { PMCareerView } from './components/views/PMCareerView';
import { EnglishGymView } from './components/views/EnglishGymView';
import { GermanAcademyView } from './components/views/GermanAcademyView';
import { YouTubeStudioView } from './components/views/YouTubeStudioView';
import { ReviewsView } from './components/views/ReviewsView';
import { ResourcesView } from './components/views/ResourcesView';
import { SettingsView } from './components/views/SettingsView';

const AppShell: React.FC = () => {
  const [section, setSection] = useState<NavSection>('overview');

  const renderView = () => {
    switch (section) {
      case 'overview':
        return <OverviewView onNavigate={setSection} />;
      case 'roadmap':
        return <RoadmapView />;
      case 'pm':
        return <PMCareerView />;
      case 'english':
        return <EnglishGymView />;
      case 'german':
        return <GermanAcademyView />;
      case 'youtube':
        return <YouTubeStudioView />;
      case 'reviews':
        return <ReviewsView />;
      case 'resources':
        return <ResourcesView />;
      case 'settings':
        return <SettingsView />;
    }
  };

  return (
    <Layout active={section} onNavigate={setSection}>
      {renderView()}
    </Layout>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <CharanProvider>
        <AppShell />
      </CharanProvider>
    </ThemeProvider>
  );
}

export default App;
