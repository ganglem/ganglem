import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Variant = 'fill' | 'outline' | 'light';
type Size = 'lg' | 'md' | 'sm';

const cls = (variant: Variant, size: Size, extra?: string) =>
  ['btn', `btn--${variant}`, `btn--${size}`, extra].filter(Boolean).join(' ');

export function ButtonLink({
  variant = 'fill',
  size = 'md',
  className,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size }) {
  return <a className={cls(variant, size, className)} {...rest} />;
}

export function Button({
  variant = 'fill',
  size = 'md',
  className,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button type={type} className={cls(variant, size, className)} {...rest} />;
}
