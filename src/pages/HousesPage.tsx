import { ListGroup } from '../components/ListGroup/ListGroup';
import { ListRow } from '../components/ListRow/ListRow';
import { PageHint, PagePanel, PageTitle } from '../components/Page/Page';
import { getHouses } from '../data/api';
import { useAsync } from '../hooks/useAsync';
import { pluralize } from '../utils/pluralize';

const FLOORS = ['этаж', 'этажа', 'этажей'] as const;
const ENTRANCES = ['подъезд', 'подъезда', 'подъездов'] as const;

export function HousesPage() {
  const state = useAsync(getHouses);

  return (
    <PagePanel>
      <PageTitle>МКД</PageTitle>

      {state.status === 'loading' && <PageHint>Загрузка...</PageHint>}

      {state.status === 'error' && (
        <PageHint>Не удалось загрузить список домов</PageHint>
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
    </PagePanel>
  );
}
