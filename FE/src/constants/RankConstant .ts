import { createConstant } from './Constant';

const RankConstant = createConstant(
  {
    Unranked: 'UNRANKED',
    Iron: 'IRON',
    Bronze: 'BRONZE',
    Silver: 'SILVER',
    Gold: 'GOLD',
    Platinum: 'PLATINUM',
    Diamond: 'DIAMOND',
    Ascendant: 'ASCENDANT',
    Immortal: 'IMMORTAL',
    Radiant: 'RADIANT',
  } as const,
  {
    Unranked: { displayName: 'Unranked' },
    Iron: { displayName: 'Iron' },
    Bronze: { displayName: 'Bronze' },
    Silver: { displayName: 'Silver' },
    Gold: { displayName: 'Gold' },
    Platinum: { displayName: 'Platinum' },
    Diamond: { displayName: 'Diamond' },
    Ascendant: { displayName: 'Ascendant' },
    Immortal: { displayName: 'Immortal' },
    Radiant: { displayName: 'Radiant' },
  }
);

export default RankConstant;
