import { PageHint, PagePanel, PageTitle } from '../components/Page/Page';

type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <PagePanel>
      <PageTitle>{title}</PageTitle>
      <PageHint>Раздел в разработке</PageHint>
    </PagePanel>
  );
}
