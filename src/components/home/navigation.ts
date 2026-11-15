'use client';

import { usePathname } from 'next/navigation';

// Moving between rooms only swaps the URL in the address bar. Next.js picks up
// history.pushState/replaceState, so usePathname updates (and the back button
// works) without a reload or a request to the server. Loading a room's URL
// directly renders it on the server, which is what search engines index.
export function goTo(path: string, { replace = false } = {}) {
  if (replace) window.history.replaceState(null, '', path);
  else window.history.pushState(null, '', path);
}

// True for a normal left click. Cmd/ctrl/shift-clicks and middle clicks are
// left to the browser, so a room can still be opened in a new tab.
export function isPlainClick(e: React.MouseEvent) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

// onClick for a link to a room.
export function linkTo(path: string, options?: { replace?: boolean }) {
  return (e: React.MouseEvent) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    goTo(path, options);
  };
}

// "/projects/rauva-app" → { room: 'projects', sub: 'rauva-app' }
export function useRoomPath() {
  const [room, sub] = usePathname().split('/').filter(Boolean);
  return { room, sub };
}
