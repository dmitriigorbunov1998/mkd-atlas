import type { ComponentPropsWithoutRef } from 'react';
import { Link, type LinkProps } from 'react-router';
import { classNames } from '../../utils/classNames';
import { GlassPanel } from '../GlassPanel/GlassPanel';
import styles from './Page.module.css';

export function PagePanel({
  className,
  ...rest
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <GlassPanel className={classNames(styles.panel, className)} {...rest} />
  );
}

export function PageTitle({
  className,
  ...rest
}: ComponentPropsWithoutRef<'h1'>) {
  return <h1 className={classNames(styles.title, className)} {...rest} />;
}

export function PageHint({
  className,
  ...rest
}: ComponentPropsWithoutRef<'p'>) {
  return <p className={classNames(styles.hint, className)} {...rest} />;
}

type BackLinkProps = Omit<LinkProps, 'className'> & {
  className?: string;
};

export function BackLink({ className, children, ...rest }: BackLinkProps) {
  return (
    <Link className={classNames(styles.back, className)} {...rest}>
      ‹ {children}
    </Link>
  );
}
