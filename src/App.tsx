import { ReactFlowProvider } from '@xyflow/react';
import { AtlasCanvas } from './components/canvas/AtlasCanvas';
import { TopBar } from './components/hud/TopBar';
import { SearchModal } from './components/hud/SearchModal';
import { TourOverlay } from './components/hud/TourOverlay';
import { ProgressModal } from './components/hud/ProgressModal';
import { ConceptDrawer } from './components/drawer/ConceptDrawer';

export function App() {
  return (
    <ReactFlowProvider>
      <main className="relative w-screen h-screen overflow-hidden">
        <TopBar />
        <AtlasCanvas />
        <ConceptDrawer />
        <SearchModal />
        <ProgressModal />
        <TourOverlay />
      </main>
    </ReactFlowProvider>
  );
}

export default App;
