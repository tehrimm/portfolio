import { useState, useEffect, useCallback } from 'react';
import { PROJECTS } from '../data/projects';

const VALID_ROUTES = new Set(['home', 'projects', 'project', 'about', 'experience', 'contact']);

function parseHash() {
  if (typeof window === 'undefined') {
    return { route: 'home', projectId: PROJECTS[0].id };
  }

  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home', projectId: PROJECTS[0].id };

  const [segment, param] = raw.split('/');

  if (segment === 'project' && param) {
    const matched = PROJECTS.find((p) => p.id === param);
    return { route: 'project', projectId: matched ? matched.id : PROJECTS[0].id };
  }

  if (VALID_ROUTES.has(segment)) {
    return { route: segment === 'project' ? 'projects' : segment, projectId: PROJECTS[0].id };
  }

  return { route: 'home', projectId: PROJECTS[0].id };
}

/**
 * Lightweight hash-based router compatible with GitHub Pages static hosting
 * (deep links and page refreshes never trigger 404 errors).
 */
export function useHashRoute() {
  const [state, setState] = useState(parseHash);

  useEffect(() => {
    const handleHashChange = () => setState(parseHash());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((nextRoute, projectId = null) => {
    const targetHash =
      nextRoute === 'home'
        ? '#/'
        : nextRoute === 'project' && projectId
        ? `#/project/${projectId}`
        : `#/${nextRoute}`;

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    setState((prev) => ({
      route: nextRoute,
      projectId: projectId || prev.projectId,
    }));

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    route: state.route,
    activeProjectId: state.projectId,
    navigateTo,
  };
}
