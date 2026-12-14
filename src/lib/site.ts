export const SITE_URL = "https://sief.is-a.dev";
export const SITE_HOST = new URL(SITE_URL).hostname;

// The secondary hostname is kept usable as an alias, but redirects to the
// canonical host so search engines do not index duplicate copies of the site.
export const SITE_ALIASES = new Set(["sief-ali.is-a.dev"]);
