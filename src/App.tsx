import { lazy, Suspense, useEffect } from 'react';
import { Layout } from './components/Layout';
import { useRoute } from './hooks/useRoute';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import SubjectDetail from './pages/SubjectDetail';
import Roadmap from './pages/Roadmap';
import DailyTracker from './pages/DailyTracker';
import Tools from './pages/Tools';
import SettingsPage from './pages/SettingsPage';

// Analytics (and the charting library behind it) is only downloaded when that page is opened.
const Analytics = lazy(() => import('./pages/Analytics'));

export default function App() {
  const route = useRoute();
  const section = route[0] ?? '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section, route[1]]);

  let page;
  switch (section) {
    case '':
      page = <Dashboard />;
      break;
    case 'subjects':
      page = route[1] ? <SubjectDetail subjectId={route[1]} /> : <Subjects />;
      break;
    case 'roadmap':
      page = <Roadmap />;
      break;
    case 'tracker':
      page = <DailyTracker />;
      break;
    case 'tools':
      page = <Tools />;
      break;
    case 'analytics':
      page = <Analytics />;
      break;
    case 'settings':
      page = <SettingsPage />;
      break;
    default:
      page = <Dashboard />;
  }

  return (
    <Layout section={section in { '': 1, subjects: 1, roadmap: 1, tracker: 1, tools: 1, analytics: 1, settings: 1 } ? section : ''}>
      <Suspense fallback={<div className="muted">Loading…</div>}>{page}</Suspense>
    </Layout>
  );
}
