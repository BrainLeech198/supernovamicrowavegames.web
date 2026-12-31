import { withBasePath } from "./sitePath";

/**
 * 把 Shoreleave 子页面的素材路径解析成带站点 base 的地址。
 *
 * @param path 相对于 public/shoreleave/ 的路径，例如 `game-art/shoreleave.webp`
 */
export function shoreleavePath(path: string): string {
  return withBasePath(`shoreleave/${path.replace(/^\/+/, "")}`);
}
