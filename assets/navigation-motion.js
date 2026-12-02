// Cross-document transitions are decorative. Observe the lifecycle promises at
// both ends of navigation so an interrupted transition cannot leave a rejected
// promise unhandled. Unexpected errors still surface as runtime errors.
(() => {
 const observed = new WeakSet();
 const onFailure = error => {
  if (error?.name === 'AbortError' ||
      (error?.name === 'InvalidStateError' && error.message === 'Transition was aborted because of invalid state. Page already revealed')) return;
  if (typeof window.reportError === 'function') window.reportError(error);
  else window.setTimeout(() => { throw error; }, 0);
 };
 const observe = event => {
  const transition = event.viewTransition;
  if (!transition || observed.has(transition)) return;
  observed.add(transition);
  for (const promise of [transition.ready, transition.updateCallbackDone, transition.finished]) {
   if (promise && typeof promise.catch === 'function') promise.catch(onFailure);
  }
 };
 window.addEventListener('pageswap', observe, {capture: true});
 window.addEventListener('pagereveal', observe, {capture: true});
})();
