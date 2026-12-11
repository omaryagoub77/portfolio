import { renderToString } from 'react-dom/server';
import { pages } from './pages.jsx';

export function prerenderPage(html) {
  return html.replace(/(<div id="root" data-page="(\w+)">)<\/div>/, (_, opening, name) => {
    const Page = pages[name];
    if (!Page) throw new Error(`Unknown portfolio page: ${name}`);
    return `${opening}${renderToString(<Page />)}</div>`;
  });
}
