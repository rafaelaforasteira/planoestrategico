import type { ReactNode, AnchorHTMLAttributes } from "react";
type P = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode; prefetch?: boolean; scroll?: boolean; replace?: boolean };
export default function Link({ href, children, prefetch, scroll, replace, onClick, ...r }: P) {
  void prefetch; void scroll; void replace;
  return <a href={href} {...r} onClick={(e) => { e.preventDefault(); onClick?.(e); }}>{children}</a>;
}
