import type { ReactNode } from 'react';
import styles from './ListRow.module.css';

type ListRowProps = {
  icon: ReactNode;
  title: string;
  subtitle?: string;
};

export function ListRow({ icon, title, subtitle }: ListRowProps) {
  return (
    <li className={styles.row}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </span>
    </li>
  );
}
