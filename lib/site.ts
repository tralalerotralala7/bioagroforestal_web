export const BASE_PATH = "/bioagroforestal_web";

/**
 * Antepone el `basePath` de GitHub Pages a rutas de recursos estáticos locales
 * (por ejemplo, `/images/logo-bioagroforestal.png`).
 */
export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
