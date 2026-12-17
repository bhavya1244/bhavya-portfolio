import React, { useCallback, useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';
import { CONTACT_INFO, getProjectBySlug } from './data/projects';

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [activeCategory, setActiveCategory] = useState('ALL');

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (nextPath, scrollTargetId = null) => {
      const normalized = normalizePath(nextPath);
      if (normalized !== path) {
        window.history.pushState({}, '', normalized);
        setPath(normalized);
      }

      if (scrollTargetId) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(scrollTargetId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 40);
        });
      } else {
        window.scrollTo(0, 0);
      }
    },
    [path]
  );

  const openProject = useCallback(
    (slug) => {
      navigate(`/work/${slug}`);
    },
    [navigate]
  );

  const closeToShowcase = useCallback(() => {
    navigate('/', 'showcase');
  }, [navigate]);

  useEffect(() => {
    const workMatch = path.match(/^\/(?:work|case-study)\/([^/]+)$/);
    if (workMatch) {
      const project = getProjectBySlug(workMatch[1]);
      document.title = project
        ? `${project.title} — ${CONTACT_INFO.name}`
        : `Case Study — ${CONTACT_INFO.name}`;
      return;
    }
    document.title = `${CONTACT_INFO.name} — Brand Identity Designer`;
  }, [path]);

  const workMatch = path.match(/^\/(?:work|case-study)\/([^/]+)$/);

  return (
    <div className="swiss-root">
      <CustomCursor routeKey={path} />
      {workMatch ? (
        <CaseStudyPage
          key={workMatch[1]}
          slug={workMatch[1]}
          onCloseToShowcase={closeToShowcase}
          onOpenProject={openProject}
        />
      ) : (
        <HomePage
          key="home"
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onOpenProject={openProject}
        />
      )}
    </div>
  );
}
