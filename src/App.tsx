import {useEffect} from 'react';
import {Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {Shell} from './components/Shell';
import {inertialScroll} from './inertialScroll';
import {HomePage} from './pages/HomePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ToolsPage} from './pages/ToolsPage';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Arin Kumar — Robotics Software Engineer',
  '/projects': 'Projects — Arin Kumar',
  '/tools': 'Tools — Arin Kumar',
};

function RouteEffects() {
  const {pathname} = useLocation();

  useEffect(() => {
    return inertialScroll.mount();
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES['/'];
    inertialScroll.scrollTo(0, {immediate: true});
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </>
  );
}
