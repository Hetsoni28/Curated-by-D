export const INTRO_KEY = "cbd-intro-seen";

/**
 * Runs before the page renders (see the <Script> in app/layout.tsx): marks
 * visitors who have already seen the welcome intro this session, so CSS can
 * hide it before first paint.
 */
export const INTRO_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_KEY}"))document.documentElement.dataset.introSeen="1"}catch(e){}`;

/** Hides the intro for browsers without JavaScript. */
export function IntroNoScript() {
  return (
    <noscript>
      <style>{`.cbd-intro{display:none!important}`}</style>
    </noscript>
  );
}
