const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string, basePath = siteBasePath): string {
  return `${basePath}${path}`;
}
