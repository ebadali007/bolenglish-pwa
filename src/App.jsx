import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/layout/AppShell.jsx';
import { TasksView } from './components/TasksView.jsx';
import { PracticeView } from './components/PracticeView.jsx';
import { SituationsView } from './components/SituationsView.jsx';
import { LibraryView } from './components/LibraryView.jsx';
import { RevisionCenter } from './components/RevisionCenter.jsx';
import { GrammarModule } from './components/modules/GrammarModule.jsx';
import { HelpingVerbsModule } from './components/modules/HelpingVerbsModule.jsx';
import { VocabModule } from './components/modules/VocabModule.jsx';
import { CommunicationModule } from './components/modules/CommunicationModule.jsx';
import { ConversationsModule } from './components/modules/ConversationsModule.jsx';
import { SpellingModule } from './components/modules/SpellingModule.jsx';
import { ReadingModule } from './components/modules/ReadingModule.jsx';
import { ListeningModule } from './components/modules/ListeningModule.jsx';
import { PronunciationModule } from './components/modules/PronunciationModule.jsx';
import { stopSpeaking } from './utils/speech.js';

const VALID_MODULES = new Set([
  'tasks',
  'practice',
  'stories',
  'situations',
  'library',
  'home',
  'grammar',
  'helping-verbs',
  'vocab',
  'communication',
  'conversations',
  'spelling',
  'reading',
  'listening',
  'pronunciation',
  'revise',
]);

function parseHash() {
  if (typeof window === 'undefined') return 'tasks';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (!raw || raw === 'home') return 'tasks';
  return VALID_MODULES.has(raw) ? raw : 'tasks';
}

export default function App() {
  const [activeModule, setActiveModule] = useState(parseHash);
  const [routeParams, setRouteParams] = useState({});
  const [navNonce, setNavNonce] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      stopSpeaking();
      setActiveModule(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((moduleId, params = {}) => {
    const normalized = moduleId === 'home' ? 'tasks' : moduleId;
    const target = VALID_MODULES.has(normalized) ? normalized : 'tasks';
    stopSpeaking();
    setRouteParams(params);
    setNavNonce((n) => n + 1);
    setActiveModule(target);
    if (typeof window !== 'undefined') {
      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderContent = () => {
    switch (activeModule) {
      case 'practice':
        return <PracticeView key={`practice-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'stories':
      case 'reading':
        return <ReadingModule key={`stories-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'situations':
        return (
          <SituationsView
            key={`situations-${navNonce}`}
            initialItemId={routeParams?.itemId}
            onNavigate={handleNavigate}
          />
        );
      case 'library':
        return <LibraryView onNavigate={handleNavigate} />;
      case 'grammar':
        return <GrammarModule key={`grammar-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'helping-verbs':
        return <HelpingVerbsModule key={`hv-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'vocab':
        return <VocabModule key={`vocab-${navNonce}`} initialParams={routeParams} />;
      case 'communication':
        return <CommunicationModule key={`comm-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'conversations':
        return <ConversationsModule key={`conv-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'spelling':
        return <SpellingModule key={`spell-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'listening':
        return <ListeningModule key={`listen-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'pronunciation':
        return <PronunciationModule key={`pron-${navNonce}`} initialItemId={routeParams?.itemId} />;
      case 'revise':
        return (
          <RevisionCenter
            key={`revise-${navNonce}`}
            initialParams={routeParams}
            onNavigate={handleNavigate}
          />
        );
      case 'tasks':
      case 'home':
      default:
        return (
          <TasksView
            key={`tasks-${navNonce}`}
            initialItemId={routeParams?.itemId}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <AppShell activeModule={activeModule} onNavigate={handleNavigate}>
      {renderContent()}
    </AppShell>
  );
}
