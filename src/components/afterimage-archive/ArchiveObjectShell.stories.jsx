import Box from '@mui/material/Box';

import { collectionsBySlug } from '../../data/afterimage';
import ArchiveObjectShell from './ArchiveObjectShell';
import { colors } from './archiveTokens';

export default {
  title: 'Template/ArchiveObjectShell',
  component: ArchiveObjectShell,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    collection: {
      control: 'select',
      options: Object.keys(collectionsBySlug),
      mapping: collectionsBySlug,
      description: '컬렉션 데이터 (slug 로 선택)',
    },
    objectType: {
      control: 'select',
      options: ['book', 'film', 'blueprint-case', 'envelope', 'map-tube', 'frame'],
      description: '오브젝트 종류 (기본: collection.objectType)',
    },
    initialState: {
      control: 'select',
      options: ['idle', 'opened'],
      description: '시작 상태',
    },
  },
};

export const Default = {
  args: {
    collection: collectionsBySlug['last-summer'],
    initialState: 'idle',
  },
  render: (args) => (
    <Box sx={{ minHeight: '100vh', bgcolor: colors.bg, p: { xs: 2, md: 4 } }}>
      <ArchiveObjectShell
        key={`${args.collection?.slug}-${args.objectType}-${args.initialState}`}
        {...args}
      />
    </Box>
  ),
};
