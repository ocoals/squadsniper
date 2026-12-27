import { Language } from './translations';

export interface Position {
  shortName: string;
  fullName: string;
  color: string;
}

export const CORE_POSITIONS: Position[] = [
  { shortName: 'GK', fullName: 'Goalkeeper', color: 'bg-yellow-500' },
  { shortName: 'RB', fullName: 'Right Back', color: 'bg-cyan-500' },
  { shortName: 'RCB', fullName: 'Right Center Back', color: 'bg-indigo-500' },
  { shortName: 'LCB', fullName: 'Left Center Back', color: 'bg-indigo-600' },
  { shortName: 'LB', fullName: 'Left Back', color: 'bg-cyan-600' },
  { shortName: 'CDM', fullName: 'Defensive Mid', color: 'bg-teal-600' },
  { shortName: 'LW', fullName: 'Left Wing', color: 'bg-blue-600' },
  { shortName: 'CM', fullName: 'Center Mid', color: 'bg-green-600' },
  { shortName: 'ST', fullName: 'Striker', color: 'bg-red-600' },
  { shortName: 'RW', fullName: 'Right Wing', color: 'bg-blue-500' },
  { shortName: 'CAM', fullName: 'Attacking Mid', color: 'bg-purple-600' },
  { shortName: 'MGR', fullName: 'Manager', color: 'bg-gray-800' },
];

/** 풋살은 수비를 나누지 않고 하나로 쓴다 */
const FUTSAL_DEFENDER: Position = { shortName: 'DF', fullName: 'Defender', color: 'bg-indigo-500' };

/** 정원보다 인원이 많을 때 쓰는 후보와 스태프 */
export const EXTRA_POSITIONS: Position[] = [
  { shortName: 'SUB1', fullName: 'Substitute #1', color: 'bg-slate-600' },
  { shortName: 'SUB2', fullName: 'Substitute #2', color: 'bg-slate-500' },
  { shortName: 'SUB3', fullName: 'Substitute #3', color: 'bg-slate-400' },
  { shortName: 'RES', fullName: 'Reserve Player', color: 'bg-zinc-600' },
  { shortName: 'MED', fullName: 'Team Medic', color: 'bg-emerald-600' },
  { shortName: 'KIT', fullName: 'Kit Manager', color: 'bg-amber-600' },
  { shortName: 'VAR', fullName: 'VAR Referee', color: 'bg-rose-600' },
  { shortName: 'H2O', fullName: 'Water Boy', color: 'bg-sky-600' },
  { shortName: 'ASST', fullName: 'Assistant Coach', color: 'bg-violet-600' },
  { shortName: 'SCT', fullName: 'Scout', color: 'bg-lime-600' },
  { shortName: 'PHYS', fullName: 'Physio', color: 'bg-pink-600' },
  { shortName: 'ANL', fullName: 'Data Analyst', color: 'bg-fuchsia-600' },
  { shortName: 'GKC', fullName: 'GK Coach', color: 'bg-yellow-600' },
  { shortName: 'FAN', fullName: 'Super Fan', color: 'bg-red-500' },
];

export const POSITIONS: Position[] = [...CORE_POSITIONS, FUTSAL_DEFENDER, ...EXTRA_POSITIONS];

/** SUB4부터는 목록에 없으므로 번호로 만든다 */
export const getPosition = (shortName: string): Position =>
  POSITIONS.find(p => p.shortName === shortName) ?? {
    shortName,
    fullName: `Substitute #${shortName.replace('SUB', '')}`,
    color: 'bg-slate-600',
  };

export type Format = 'soccer11' | 'futsal5' | 'futsal6';

export interface Lineup {
  /** 정원 */
  size: number;
  /** [선수 이름, 포지션]. 인원이 적으면 앞에서부터 인원수만큼 쓴다 */
  cards: [name: string, position: string][];
}

const FUTSAL_CARDS: Lineup['cards'] = [
  ['Buffon', 'GK'],
  ['Maradona', 'ST'],
  ['Maldini', 'DF'],
  ['Ronaldo', 'LW'],
  ['Messi', 'RW'],
];

export const LINEUPS: Record<Format, Lineup> = {
  soccer11: {
    size: 11,
    cards: [
      ['Buffon', 'GK'],
      ['Maradona', 'ST'],
      ['Ramos', 'LCB'],
      ['Iniesta', 'CM'],
      ['Maldini', 'RCB'],
      ['Ronaldo', 'LW'],
      ['Messi', 'RW'],
      ['Carlos', 'LB'],
      ['Cafu', 'RB'],
      ['Xavi', 'CDM'],
      ['Zidane', 'CAM'],
      ['Guardiola', 'MGR'],
      ...EXTRA_POSITIONS.map((p): [string, string] => ['', p.shortName]),
    ],
  },
  futsal5: { size: 5, cards: FUTSAL_CARDS },
  futsal6: { size: 6, cards: [...FUTSAL_CARDS, ['Iniesta', 'CM']] },
};

// 포지션별 기본 미션 (민준 피셜)
const POSITION_MISSIONS: Record<string, { ko: string; en: string }> = {
  // Core positions
  'ST': { ko: '솔로런 성공하기 ⚽', en: 'Score a solo goal ⚽' },
  'LW': { ko: '사이드에서 사포 성공하기 🌀', en: 'Complete a skill move 🌀' },
  'RW': { ko: '컷인 후 슛 성공하기 🎯', en: 'Score after a cut-in 🎯' },
  'CAM': { ko: '결정적인 스루패스 성공하기 🎁', en: 'Make a key through pass 🎁' },
  'CM': { ko: '경기당 패스 성공률 80% 이상 📊', en: 'Achieve 80%+ pass accuracy 📊' },
  'CDM': { ko: '상대 공격 차단하기 🛡️', en: 'Block an opponent attack 🛡️' },
  'LB': { ko: '오버래핑 후 크로스 올리기 ➡️', en: 'Overlap and cross ➡️' },
  'LCB': { ko: '공중볼 경합 승리하기 ✈️', en: 'Win an aerial duel ✈️' },
  'RCB': { ko: '클린시트 달성하기 🧤', en: 'Keep a clean sheet 🧤' },
  'RB': { ko: '태클 성공하기 🦵', en: 'Make a successful tackle 🦵' },
  'GK': { ko: '1대1 세이브 성공하기 🥅', en: 'Make a 1v1 save 🥅' },
  'DF': { ko: '상대 슛 몸으로 막기 🧱', en: 'Block a shot 🧱' },
  'MGR': { ko: '전술 변경으로 역전 이끌기 📋', en: 'Lead a tactical comeback 📋' },
  // Extra positions
  'SUB1': { ko: '교체 투입 후 득점 기여하기 🔥', en: 'Impact the game as sub 🔥' },
  'SUB2': { ko: '경기 흐름 바꾸기 💫', en: 'Change the game flow 💫' },
  'SUB3': { ko: '막판 체력 보여주기 🏃', en: 'Show late-game stamina 🏃' },
  'RES': { ko: '열심히 응원하기 📣', en: 'Cheer for the team 📣' },
  'MED': { ko: '부상자 없이 경기 마치기 🏥', en: 'Keep everyone healthy 🏥' },
  'KIT': { ko: '유니폼 완벽하게 준비하기 👕', en: 'Prepare perfect kits 👕' },
  'VAR': { ko: '공정한 판정 내리기 📺', en: 'Make fair decisions 📺' },
  'H2O': { ko: '선수들 수분 보충시키기 💧', en: 'Keep players hydrated 💧' },
  'ASST': { ko: '감독 보조하기 📝', en: 'Assist the manager 📝' },
  'SCT': { ko: '상대팀 약점 분석하기 🔍', en: 'Analyze opponent weakness 🔍' },
  'PHYS': { ko: '선수 컨디션 관리하기 💆', en: 'Manage player fitness 💆' },
  'ANL': { ko: '통계 분석 제공하기 📈', en: 'Provide data analysis 📈' },
  'GKC': { ko: '골키퍼 훈련시키기 🥊', en: 'Train the goalkeeper 🥊' },
  'FAN': { ko: '응원가 부르기 🎵', en: 'Lead the chants 🎵' },
};

export const getDefaultMission = (position: string, language: Language): string =>
  (POSITION_MISSIONS[position] ?? POSITION_MISSIONS.SUB1)[language];
