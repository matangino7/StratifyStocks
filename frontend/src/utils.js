export function createPageUrl(pageName) {
  // Simple example: lowercase and replace spaces with dashes
  return "/" + pageName.toLowerCase().replace(/\s+/g, "-");
}
