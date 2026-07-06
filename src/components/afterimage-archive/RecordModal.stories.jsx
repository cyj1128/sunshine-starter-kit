import { collectionsBySlug } from '../../data/afterimage';
import RecordModal from './RecordModal';

const departureCollection = collectionsBySlug['departure'];

export default {
  title: 'Custom Component/RecordModal',
  component: RecordModal,
  tags: ['autodocs'],
  argTypes: {
    record: { control: 'object', description: '표시할 기록물 데이터' },
    collection: { control: 'object', description: '소속 컬렉션 데이터' },
    isOpen: { control: 'boolean', description: '모달 표시 여부' },
    variant: {
      control: 'select',
      options: ['dark', 'paper'],
      description: '시각 테마 (envelope 컬렉션은 paper)',
    },
    contentLayout: {
      control: 'select',
      options: ['mixed', 'text-first', 'image-first'],
      description: '본문 우선순위',
    },
    onClose: { action: 'closed', description: '닫기 핸들러 (ESC/backdrop/버튼)' },
    onPrev: { action: 'prev', description: '이전 기록물 핸들러' },
    onNext: { action: 'next', description: '다음 기록물 핸들러' },
  },
};

export const Default = {
  args: {
    record: departureCollection.records[0],
    collection: departureCollection,
    isOpen: true,
    variant: 'paper',
    contentLayout: 'text-first',
  },
};
