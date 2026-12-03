// The plan's profile-view and download credits on the recruiter side (sheet case 16). Any page
// calls showCreditsOver(kind) to slide in the "your credits are over" pop-up; CreditsToast,
// mounted once in RecruiterLayout, shows it.
export const CREDITS_OVER_EVENT = 'aligngrad:credits-over';

/** `kind`: 'views' (profile views used up) or 'downloads' (resume downloads used up). */
export function showCreditsOver(kind = 'views') {
  window.dispatchEvent(new CustomEvent(CREDITS_OVER_EVENT, { detail: { kind } }));
}

/** Plan & billing (tabRoutes RECRUITER billing); App.jsx follows pushState. */
export function goToBilling() {
  window.history.pushState({}, '', '/billing');
}

/** The error codes the server answers with once a part of the allowance is used up. */
export const CREDIT_LIMIT_CODES = { PROFILE_VIEW_LIMIT: 'views', PROFILE_DOWNLOAD_LIMIT: 'downloads' };
