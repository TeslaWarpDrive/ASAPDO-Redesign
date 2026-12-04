import { hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const root = document.getElementById('root')!;
hydrateRoot(root, <App path={root.dataset.path ?? ''} />);
