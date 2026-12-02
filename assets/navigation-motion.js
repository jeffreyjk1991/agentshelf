// Native cross-document transitions are decorative, and a fast second navigation
// can cancel their ready promise. Observe only that promise, before page reveal.
// Other runtime errors remain visible; links and reduced-motion CSS stay native.
(() => {
 const observe = event => {
  const transition = event.viewTransition;
  if (!transition) return;
  transition.ready.catch(error => {
   if (error instanceof DOMException && (error.name === 'AbortError' || (error.name === 'InvalidStateError' && error.message.includes('Page already revealed')))) return;
   throw error;
  });
 };
 window.addEventListener('pageswap', observe);
 window.addEventListener('pagereveal', observe);
})();
