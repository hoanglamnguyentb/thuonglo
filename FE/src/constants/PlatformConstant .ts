import { createConstant } from './Constant';

const PlatformConstant = createConstant(
  {
    PC: 'PC',
    Mobile: 'MOBILE',
  } as const,
  {
    PC: { displayName: 'Pc' },
    Mobile: { displayName: 'Mobile' },
  }
);

export default PlatformConstant;
