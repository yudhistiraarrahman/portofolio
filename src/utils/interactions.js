/**
 * Updates CSS custom properties (--mouse-x, --mouse-y) for cursor spotlight sheen.
 */
export function handleSpotlightMove(event) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
  el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
}

/**
 * Navigates using the View Transitions API when supported and motion is allowed.
 */
export function navigateWithViewTransition(navigate, to, onBeforeTransition) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (onBeforeTransition) {
    onBeforeTransition();
  }

  if (typeof document === 'undefined' || !document.startViewTransition || prefersReduced) {
    navigate(to);
    return;
  }

  document.startViewTransition(() => {
    navigate(to);
  });
}
