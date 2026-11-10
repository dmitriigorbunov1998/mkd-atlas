import { GlassPanel } from '../components/GlassPanel/GlassPanel';
import styles from './PlaceholderPage.module.css';

type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <GlassPanel className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.hint}>Раздел в разработке</p>
    </GlassPanel>
  );
}
