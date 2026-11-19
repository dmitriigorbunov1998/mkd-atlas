import { ListGroup } from '../components/ListGroup/ListGroup';
import { ListRow } from '../components/ListRow/ListRow';
import { GlassPanel } from '../components/GlassPanel/GlassPanel';
import { getHouses } from '../data/api';
import { useAsync } from '../hooks/useAsync';
import { pluralize } from '../utils/pluralize';
import styles from './HousesPage.module.css';

const FLOORS = ['этаж', 'этажа', 'этажей'] as const;
const ENTRANCES = ['подъезд', 'подъезда', 'подъездов'] as const;

export function HousesPage() {
  const state = useAsync(getHouses);

  return (
    <GlassPanel className={styles.page}>
      <h1 className={styles.title}>МКД</h1>

      {state.status === 'loading' && <p className={styles.hint}>Загрузка...</p>}

      {state.status === 'error' && (
        <p role="alert" className={styles.hint}>
          Не удалось загрузить список домов
        </p>
      )}

      {state.status === 'success' && (
        <ListGroup>
          {state.data.map((house) => (
            <ListRow
              key={house.id}
              icon="🏢"
              title={house.name}
              subtitle={`${house.floors} ${pluralize(house.floors, FLOORS)} · ${house.entrances} ${pluralize(house.entrances, ENTRANCES)}`}
              to={`/houses/${house.id}`}
            />
          ))}
        </ListGroup>
      )}
    </GlassPanel>
  );
}
