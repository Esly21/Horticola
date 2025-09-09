export function createPageUrl(page, params = {}) {
  let url = `/${page}`;
  const query = Object.entries(params)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
  return query ? `${url}?${query}` : url;
}