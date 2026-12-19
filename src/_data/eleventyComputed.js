// Values computed for every page.
export default {
  // Canonical absolute URL for the current page (used in <head>).
  canonicalUrl: (data) => (data.page?.url ? new URL(data.page.url, data.site.url).href : data.site.url),
};
