import { createConstant } from './Constant';

const KhuVucConstant = createConstant(
  {
    NA: 'NA',
    EU: 'EU',
    AP: 'AP',
    KR: 'KR',
  } as const,
  {
    NA: { displayName: 'NA' },
    EU: { displayName: 'EU' },
    AP: { displayName: 'AP' },
    KR: { displayName: 'KR' },
  }
);

export default KhuVucConstant;
