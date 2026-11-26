import { useCallback } from 'react';
import { useParams } from 'react-router';
import {
  BackLink,
  PageHint,
  PagePanel,
  PageTitle,
} from '../components/Page/Page';
import { getStaffMember } from '../data/api';
import { useAsync } from '../hooks/useAsync';

export function StaffDetailsPage() {
  const { staffId } = useParams();
  const load = useCallback(() => getStaffMember(staffId ?? ''), [staffId]);
  const state = useAsync(load);
  const member = state.status === 'success' ? state.data : undefined;

  return (
    <PagePanel>
      <BackLink to="/staff">Персонал</BackLink>

      {state.status === 'loading' && <PageHint>Загрузка...</PageHint>}
      {state.status === 'error' && (
        <PageHint>/* текст ошибки как в HouseDetailsPage */</PageHint>
      )}
      {state.status === 'success' && !member && (
        <PageHint>Сотрудник не найден</PageHint>
      )}

      {member && (
        <>
          <PageTitle>{member.name}</PageTitle>
          <PageHint>{member.role}</PageHint>
        </>
      )}
    </PagePanel>
  );
}
