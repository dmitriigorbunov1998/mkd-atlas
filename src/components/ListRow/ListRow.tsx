import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { classNames } from '../../utils/classNames';
import styles from './ListRow.module.css';

type ListRowProps = {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  to?: string;
};

export function ListRow({ icon, title, subtitle, to }: ListRowProps) {
  const content = (
    <>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </span>
      {to && (
        <span className={styles.chevron} aria-hidden="true">
          ›
        </span>
      )}
    </>
  );

  return (
    <li>
      {to ? (
        <Link to={to} className={classNames(styles.row, styles.interactive)}>
          {content}
        </Link>
      ) : (
        <div className={styles.row}>{content}</div>
      )}
    </li>
  );
}
