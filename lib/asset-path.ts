export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_PAGES === "true" ? "/MaanAlly" : "");

export function assetPath(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  const path = src.startsWith("/") ? src : `/${src}`;
  return `${basePath}${path}`;
}
