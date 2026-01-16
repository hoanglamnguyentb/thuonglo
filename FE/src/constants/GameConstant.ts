import { createConstant } from './Constant';

const GameConstant = createConstant(
  {
    VALORANT: 'VALORANT',
    DELTA_FORCE: 'DELTA_FORCE',
    VALORANT_MOBILE: 'VALORANT_MOBILE',
  } as const,
  {
    VALORANT: {
      displayName: 'Valorant',
      color: 'red',
      icon: '/img/logo Valorant.png',
      image: '/img/tag-valo.png',
    },
    DELTA_FORCE: {
      displayName: 'Delta Force',
      color: 'blue',
      icon: '/img/logo delta force.png',
      image: '/img/tag-delta.png',
    },
    VALORANT_MOBILE: {
      displayName: 'Valorant Mobile',
      color: 'green',
      icon: '/img/logo Valorant.png',
      image: '/img/tag-valo.png',
    },
  }
);

export default GameConstant;
