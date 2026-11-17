import type { ComponentPropsWithoutRef } from 'react';
import { classNames } from '../../utils/classNames';
import styles from './ListGroup.module.css';

type ListGroupProps = ComponentPropsWithoutRef<'ul'>;

export function ListGroup({ className, ...rest }: ListGroupProps) {
  return <ul className={classNames(styles.group, className)} {...rest} />;
}
