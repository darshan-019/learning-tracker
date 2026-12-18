import { useEffect, useState } from 'react';

/** Tiny hash router: "#/subjects/abc" -> ["subjects", "abc"]. No dependency needed. */
export function useRoute(): string[] {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
}

export const navigate = (path: string): void => {
  window.location.hash = `/${path}`;
};
