import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { collectionOrder } from '../../data/afterimage';
import CollectionDetailPage from './CollectionDetailPage';

export default {
  title: 'Page/AfterimageCollectionDetail',
  component: CollectionDetailPage,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    slug: {
      control: 'select',
      options: collectionOrder.map((collection) => collection.slug),
      description: '컬렉션 slug (라우트 파라미터)',
    },
  },
};

export const Docs = {
  args: {
    slug: 'last-summer',
  },
  render: ({ slug }) => (
    <MemoryRouter key={slug} initialEntries={[`/collections/${slug}`]}>
      <Routes>
        <Route path="/collections/:slug" element={<CollectionDetailPage />} />
        <Route path="/collections" element={<CollectionDetailPage />} />
      </Routes>
    </MemoryRouter>
  ),
};
