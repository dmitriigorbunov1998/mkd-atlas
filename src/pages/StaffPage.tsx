import { useAsync } from '../hooks/useAsync';
import { PageHint, PagePanel, PageTitle } from '../components/Page/Page';
import { ListGroup } from '../components/ListGroup/ListGroup';
import { ListRow } from '../components/ListRow/ListRow';
import { pluralize } from '../utils/pluralize';
import { getStaff } from '../data/api';

export function StaffPage() {
  const state = useAsync(getStaff);

  return (
    <PagePanel>
      <PageTitle>Персонал</PageTitle>

      {state.status === 'loading' && <PageHint>Загрузка...</PageHint>}
      {state.status === 'error' && (
        <PageHint>Не удалось загрузить список домов</PageHint>
      )}

      {state.status === 'success' && (
        <ListGroup>
          {state.data.map((person) => {
            const housesCount = person.houseIds.length;

            return (
              <ListRow
                key={person.id}
                icon="👤"
                title={person.name}
                subtitle={`${person.role} · ${housesCount} ${pluralize(person.houseIds.length, ['дом', 'дома', 'домов'])}`}
                to={`/staff/${person.id}`}
              />
            );
          })}
        </ListGroup>
      )}
    </PagePanel>
  );
}
