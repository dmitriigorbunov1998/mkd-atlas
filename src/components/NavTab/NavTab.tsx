import type { AnchorHTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import styles from './NavTab.module.css';

type NavTabProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
};

export function NavTab({ active = false, className, ...rest }: NavTabProps) {
  return (
    <a
      aria-current={active ? 'page' : undefined}
      className={classNames(styles.tab, active && styles.active, className)}
      {...rest}
    />
  );
}
