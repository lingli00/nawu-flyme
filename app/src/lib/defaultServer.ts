/**
 * 默认生产服务器地址（固定，不再让用户选）。
 * - App（原生）：从构建期环境变量 VITE_DEFAULT_SERVER 注入真实域名（仓库脱敏，CI 构建时注入）。
 * - 网页：用 window.location.origin（自己就是生产站点）。
 */
export const DEFAULT_SERVER_ORIGIN: string =
  ((import.meta.env.VITE_DEFAULT_SERVER as string | undefined) ?? '').trim().replace(/\/+$/, '');
