import { NavLink, type NavLinkProps } from 'react-router';
import { classNames } from '../../utils/classNames';
import styles from './NavTab.module.css';

type NavTabProps = Omit<NavLinkProps, 'className'> & {
  className?: string;
};

export function NavTab({ className, ...rest }: NavTabProps) {
  return (
    <NavLink
      end
      className={({ isActive }) =>
        classNames(styles.tab, isActive && styles.active, className)
      }
      {...rest}
    />
  );
}
