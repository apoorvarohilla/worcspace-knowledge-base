import React, { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import KnowledgeBase from './pages/KnowledgeBase';
import CreateKnowledgeBaseDrawer from './components/CreateKnowledgeBaseDrawer';

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-64px)] flex flex-col bg-[#F9FAFB]">
          <KnowledgeBase onCreateNew={() => setIsDrawerOpen(true)} />
        </main>
      </div>

      {/* Create Knowledge Base Drawer */}
      <CreateKnowledgeBaseDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
