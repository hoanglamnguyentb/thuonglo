import { createConstant } from './Constant';

const GameAliasConstant = createConstant(
  {
    VALORANT: 'VLR',
    DELTA_FORCE: 'DF',
    VALORANT_MOBILE: 'VLRM',
  } as const,
  {
    VALORANT: {
      displayName: 'VLR',
      color: 'red',
      icon: '/img/logo Valorant.png',
      image: '/img/tag-valo.png',
    },
    DELTA_FORCE: {
      displayName: 'DF',
      color: 'blue',
      icon: '/img/logo delta force.png',
      image: '/img/tag-delta.png',
    },
    VALORANT_MOBILE: {
      displayName: 'VLRM',
      color: 'green',
      icon: '/img/logo Valorant.png',
      image: '/img/tag-valo.png',
    },
  }
);

export default GameAliasConstant;
