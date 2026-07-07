import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import AfterimagePressPage from './AfterimagePressPage';

describe('AfterimagePressPage', () => {
  it('renders the institution and every archive section', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <AfterimagePressPage />
      </MemoryRouter>,
    );

    expect(html).toContain('AFTERIMAGE PRESS');
    expect(html).toContain('A Publishing House for Things That No Longer Exist.');

    ['top', 'issue', 'archive', 'proofs', 'journal', 'closing-record'].forEach((id) => {
      expect(html).toContain(`id="${id}"`);
    });

    ['top', 'archive'].forEach((id) => {
      expect(html).toContain(`href="#${id}"`);
    });
  });
});
