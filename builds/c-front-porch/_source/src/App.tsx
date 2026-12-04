import { LangProvider } from './i18n';
import { Layout } from './components/Layout';
import { ROUTES } from './pages';

export function App({ path }: { path: string }) {
  const route = ROUTES.find((x) => x.path === path) ?? ROUTES[0];
  const depth = path.split('/').filter(Boolean).length;
  const r = depth ? '../'.repeat(depth) : './';
  const C = route.C;
  return (
    <LangProvider r={r}>
      <Layout path={path}><C /></Layout>
    </LangProvider>
  );
}
