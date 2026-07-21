import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Layout = lazy(() => import('./components/Layout'));
const ProjectDetail = lazy(() => import('./components/ProjectDetail'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">Loading portfolio…</div>}>
        <Routes>
          <Route path="/" element={<Layout />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}