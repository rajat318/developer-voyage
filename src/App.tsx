import { VoyageCanvas } from './components/canvas';
import { ScrollController } from './components/navigation';
import { LoadingOverlay, VoyageHUD } from './components/ui';
import { useReducedMotionSync, useViewportProfileSync } from './utils';

export function App() {
  useReducedMotionSync();
  useViewportProfileSync();

  return (
    <main className="voyage-shell">
      <VoyageCanvas />
      <VoyageHUD />
      <ScrollController />
      <LoadingOverlay />
    </main>
  );
}

export default App;
