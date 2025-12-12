import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import GraiWizard from './components/GraiWizard';
import ScenariosView from './components/ScenariosView';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onStart={() => setCurrentView('grai')} />;
      case 'grai':
        return <GraiWizard />;
      case 'scenarios':
        return <ScenariosView />;
      default:
        return <HomeView onStart={() => setCurrentView('grai')} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow w-full pt-6 bg-[#f5f5f0]">
        {renderView()}
      </main>
    </div>
  );
};

export default App;