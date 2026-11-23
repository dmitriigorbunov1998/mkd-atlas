import { useCallback } from 'react';
import { useParams } from 'react-router';
import { ListGroup } from '../components/ListGroup/ListGroup';
import { ListRow } from '../components/ListRow/ListRow';
import {
  BackLink,
  PageHint,
  PagePanel,
  PageTitle,
} from '../components/Page/Page';
import { getHouse } from '../data/api';
import { useAsync } from '../hooks/useAsync';
import { pluralize } from '../utils/pluralize';

const FLOORS = ['этаж', 'этажа', 'этажей'] as const;
const ENTRANCES = ['подъезд', 'подъезда', 'подъездов'] as const;

export function HouseDetailPage() {
  const { houseId = '' } = useParams();
  const load = useCallback(() => getHouse(houseId), [houseId]);
  const state = useAsync(load);
  const house = state.status === 'success' ? state.data : undefined;

  return (
    <PagePanel>
      <BackLink to="/houses">Все дома</BackLink>

      {state.status === 'loading' && <PageHint>Загрузка…</PageHint>}

      {state.status === 'error' && (
        <PageHint role="alert">Не удалось загрузить дом</PageHint>
      )}

      {state.status === 'success' && !house && (
        <PageHint>Дом не найден</PageHint>
      )}

      {house && (
        <>
          <PageTitle>{house.name}</PageTitle>
          <PageHint>{house.address}</PageHint>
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
    </PagePanel>
  );
}
