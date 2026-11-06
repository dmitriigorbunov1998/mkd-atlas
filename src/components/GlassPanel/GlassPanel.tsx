import type { HTMLAttributes } from 'react';
import styles from './GlassPanel.module.css';

type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

export function GlassPanel({ className, ...rest }: GlassPanelProps) {
  const classes = className ? `${styles.glass} ${className}` : styles.glass;

  return <div className={classes} {...rest} />;
}
