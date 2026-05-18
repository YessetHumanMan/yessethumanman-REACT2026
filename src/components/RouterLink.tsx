import { Link, NavLink, useInRouterContext } from 'react-router-dom';
import type { ReactNode } from 'react';

type RouterLinkProps = {
  to: string;
  children: ReactNode;
  className?: string;
};

export function RouterLink({ to, children, className }: RouterLinkProps) {
  const isInRouter = useInRouterContext();

  if (!isInRouter) {
    return (
      <a className={className} href={to}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  );
}

export function RouterNavLink({ to, children }: RouterLinkProps) {
  const isInRouter = useInRouterContext();

  if (!isInRouter) {
    return <a href={to}>{children}</a>;
  }

  return <NavLink to={to}>{children}</NavLink>;
}
