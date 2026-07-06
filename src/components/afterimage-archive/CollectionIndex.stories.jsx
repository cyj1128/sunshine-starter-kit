import { MemoryRouter } from 'react-router-dom';

import CollectionIndex from './CollectionIndex';

export default {
  title: 'Page/AfterimageCollectionIndex',
  component: CollectionIndex,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Docs = {
  render: () => (
    <MemoryRouter initialEntries={['/collections']}>
      <CollectionIndex />
    </MemoryRouter>
  ),
};
