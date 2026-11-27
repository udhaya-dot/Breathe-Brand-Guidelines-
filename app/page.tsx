import { getPage } from '@/content';
import PageView from '@/components/PageView';

// The root shows the Introduction, like the guide's first page.
export default function Home() {
  return <PageView page={getPage('introduction')!} />;
}
