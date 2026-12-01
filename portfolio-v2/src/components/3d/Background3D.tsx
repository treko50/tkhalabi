import { lazy, Suspense, useSyncExternalStore } from 'react';

// Loaded on demand so three.js (~290 KB gzip) stays off the critical path.
const Scene3D = lazy(() => import('./Scene3D'));

const SKIP_QUERY = '(prefers-reduced-motion: reduce), (max-width: 767px)';

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function isLowPowerDevice() {
  const nav = navigator as NavigatorHints;
  return (
    (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 4) ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
    nav.connection?.saveData === true
  );
}

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(SKIP_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

function getShouldRender3D() {
  return !window.matchMedia(SKIP_QUERY).matches && !isLowPowerDevice();
}

function StaticBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-500/20 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-accent-500/20 blur-3xl" />
    </div>
  );
}

export default function Background3D() {
  const shouldRender3D = useSyncExternalStore(subscribe, getShouldRender3D, () => false);

  if (!shouldRender3D) return <StaticBackground />;

  return (
    <Suspense fallback={<StaticBackground />}>
      <Scene3D />
    </Suspense>
  );
}
