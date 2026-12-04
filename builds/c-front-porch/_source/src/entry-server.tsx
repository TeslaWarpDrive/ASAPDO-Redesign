import { renderToString } from 'react-dom/server';
import { App } from './App';
import { ROUTES } from './pages';

export const routes = ROUTES.map(({ path, title, desc }) => ({ path, title, desc }));
export const render = (path: string) => renderToString(<App path={path} />);
