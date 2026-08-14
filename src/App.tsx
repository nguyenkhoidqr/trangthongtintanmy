import React, { useState } from 'react';
import { TabType } from './types';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { HomeView } from './components/HomeView';
import { GioiThieuView } from './components/GioiThieuView';
import { SoDoView } from './components/SoDoView';
import { BanDoView } from './components/BanDoView';
import { BaoCaoDtiView } from './components/BaoCaoDtiView';
import { DiemDtiView } from './components/DiemDtiView';
import { KhoiKhuPhoView } from './components/KhoiKhuPhoView';
import { ThuTucHanhChinhView } from './components/ThuTucHanhChinhView';
import { PhanAnhView } from './components/PhanAnhView';
import { LienHeView } from './components/LienHeView';
import { AiChatbotModal } from './components/AiChatbotModal';
import { Footer } from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [aiPrompt, setAiPrompt] = useState<string | null>(null);

  const handleSelectTab = (tab: TabType) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAiWithPrompt = (promptText: string) => {
    setAiPrompt(promptText);
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-slate-900 flex flex-col font-sans selection:bg-[#004282] selection:text-white">
      {/* Header Bar */}
      <Header
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Banner Image Section - Visible on Home Tab */}
      {currentTab === 'home' && (
        <HeroBanner onSelectTab={handleSelectTab} />
      )}

      {/* Main Dynamic View Content Container */}
      <main className="flex-1 w-full my-4">
        {currentTab === 'home' && (
          <HomeView onSelectTab={handleSelectTab} searchQuery={searchQuery} />
        )}

        {currentTab === 'gioithieu' && (
          <GioiThieuView />
        )}

        {currentTab === 'sodo' && (
          <SoDoView />
        )}

        {currentTab === 'bando' && (
          <BanDoView />
        )}

        {currentTab === 'baocao' && (
          <BaoCaoDtiView />
        )}

        {currentTab === 'diemdti' && (
          <DiemDtiView />
        )}

        {currentTab === 'khoikhupho' && (
          <KhoiKhuPhoView onSelectTab={setCurrentTab} />
        )}

        {currentTab === 'thutuc' && (
          <ThuTucHanhChinhView onOpenAiWithPrompt={handleOpenAiWithPrompt} />
        )}

        {currentTab === 'phananh' && (
          <PhanAnhView />
        )}

        {currentTab === 'lienhe' && (
          <LienHeView />
        )}
      </main>

      {/* Floating AI Assistant Chatbot Modal */}
      <AiChatbotModal
        initialPrompt={aiPrompt}
        onClearInitialPrompt={() => setAiPrompt(null)}
      />

      {/* Official Government Portal Footer */}
      <Footer />
    </div>
  );
}
