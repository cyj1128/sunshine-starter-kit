import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import AfterimagePressPage from './AfterimagePressPage';

describe('AfterimagePressPage', () => {
  it('renders the institution and every navigable archive section', () => {
    const html = renderToStaticMarkup(<AfterimagePressPage />);

    expect(html).toContain('AFTERIMAGE PRESS');
    expect(html).toContain('A Publishing House for Things That No Longer Exist.');

    ['issue', 'archive', 'journal', 'about'].forEach((id) => {
      expect(html).toContain(`id="${id}"`);
      expect(html).toContain(`href="#${id}"`);
    });
  });
});
