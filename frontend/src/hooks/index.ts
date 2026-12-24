/* ===================================================
 * HOOKS
 * =================================================== */

import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/* True once the page has scrolled past `offset` pixels */
export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return scrolled;
}

/* Scrolls to a section on the home page, navigating there first if needed.
 * Home reads the `scrollTo` state on arrival. (The app uses HashRouter, so
 * plain #anchors would be read as routes.) */
export function useSectionLink() {
  const location = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (id: string) => (e: React.MouseEvent) => {
      e.preventDefault();
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/', { state: { scrollTo: id } });
      }
    },
    [location.pathname, navigate],
  );
}
