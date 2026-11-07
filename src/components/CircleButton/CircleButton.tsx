import type { ButtonHTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import styles from './CircleButton.module.css';

type CircleButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
};

export function CircleButton({ label, className, ...rest }: CircleButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={classNames(styles.circle, className)}
      {...rest}
    />
  );
}
