import { useCallback } from 'react';
import { useParams } from 'react-router';
import {
  BackLink,
  PageHint,
  PagePanel,
  PageTitle,
} from '../components/Page/Page';
import { getHousesForStaff, getStaffMember } from '../data/api';
import { useAsync } from '../hooks/useAsync';
import { ListGroup } from '../components/ListGroup/ListGroup.tsx';
import { ListRow } from '../components/ListRow/ListRow.tsx';

export function StaffDetailsPage() {
  const { staffId } = useParams();
  const load = useCallback(() => getStaffMember(staffId ?? ''), [staffId]);
  const state = useAsync(load);
  const member = state.status === 'success' ? state.data : undefined;

  const housesLoad = useCallback(
    () => getHousesForStaff(staffId ?? ''),
    [staffId],
  );
  const housesState = useAsync(housesLoad);

  return (
    <PagePanel>
      <BackLink to="/staff">Персонал</BackLink>

      {state.status === 'loading' && <PageHint>Загрузка...</PageHint>}
      {state.status === 'error' && (
        <PageHint role="alert">Не удалось загрузить дом</PageHint>
      )}
      {state.status === 'success' && !member && (
        <PageHint>Сотрудник не найден</PageHint>
      )}

      {member && (
        <>
          <PageTitle>{member.name}</PageTitle>
          <PageHint>{member.role}</PageHint>

          {housesState.status === 'error' && (
            <PageHint role="alert">Не удалось загрузить дом</PageHint>
          )}

          {housesState.status === 'success' &&
            (housesState.data.length > 0 ? (
              <ListGroup>
                {housesState.data.map((house) => (
                  <ListRow
                    key={house.id}
                    icon="🏢"
                    title={house.name}
                    subtitle={house.address}
                    to={`/houses/${house.id}`}
                  />
                ))}
              </ListGroup>
            ) : (
              <PageHint>Дома не закреплены</PageHint>
            ))}
        </>
      )}
    </PagePanel>
  );
}
