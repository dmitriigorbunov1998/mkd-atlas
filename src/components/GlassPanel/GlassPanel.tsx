import type { HTMLAttributes } from 'react';
import styles from './GlassPanel.module.css';
import { classNames } from '../../utils/classNames';

type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

export function GlassPanel({ className, ...rest }: GlassPanelProps) {
  return <div className={classNames(styles.glass, className)} {...rest} />;
}
