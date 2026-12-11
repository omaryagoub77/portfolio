import { createRoot, hydrateRoot } from 'react-dom/client';
import { pages } from './pages.jsx';

const root = document.getElementById('root');
const Page = pages[root.dataset.page];

if (root.hasChildNodes()) hydrateRoot(root, <Page />);
else createRoot(root).render(<Page />);
