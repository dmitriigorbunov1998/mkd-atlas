import { useCallback } from 'react';
import { Link, useParams } from 'react-router';
import { GlassPanel } from '../components/GlassPanel/GlassPanel';
import { ListGroup } from '../components/ListGroup/ListGroup';
import { ListRow } from '../components/ListRow/ListRow';
import { getHouse } from '../data/api';
import { useAsync } from '../hooks/useAsync';
import { pluralize } from '../utils/pluralize';
import styles from './HouseDetailsPage.module.css';

const FLOORS = ['этаж', 'этажа', 'этажей'] as const;
const ENTRANCES = ['подъезд', 'подъезда', 'подъездов'] as const;

export function HouseDetailPage() {
  const { houseId = '' } = useParams();
  const load = useCallback(() => getHouse(houseId), [houseId]);
  const state = useAsync(load);
  const house = state.status === 'success' ? state.data : undefined;

  return (
    <GlassPanel className={styles.page}>
      <Link to="/houses" className={styles.back}>
        ‹ Все дома
      </Link>

      {state.status === 'loading' && <p className={styles.hint}>Загрузка…</p>}

      {state.status === 'error' && (
        <p role="alert" className={styles.hint}>
          Не удалось загрузить дом
        </p>
      )}

      {state.status === 'success' && !house && (
        <p className={styles.hint}>Дом не найден</p>
      )}

      {house && (
        <>
          <h1 className={styles.title}>{house.name}</h1>
          <p className={styles.address}>{house.address}</p>
          <ListGroup>
            <ListRow
              icon="🏢"
              title="Этажность"
              subtitle={`${house.floors} ${pluralize(house.floors, FLOORS)}`}
            />
            <ListRow
              icon="🏢"
              title="Подъезды"
              subtitle={`${house.entrances} ${pluralize(house.entrances, ENTRANCES)}`}
            />
          </ListGroup>
        </>
      )}
    </GlassPanel>
  );
}
