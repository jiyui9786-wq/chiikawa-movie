export interface CreditItem {
  role: string;
  name: string;
}

export interface CharacterProfile {
  id: 'chiikawa' | 'hachiware' | 'usagi';
  name: string;
  roleLabel: string;
  description: string;
  imageUrl: string;
  frameBgClass: string;
}

export interface FeatureItem {
  index: string;
  title: string;
  description: string;
  accentClass: string;
}

export interface ViewingPoint {
  id: string;
  label: string;
  title: string;
  description: string;
  isSpoiler?: boolean;
}

export interface OfficialLinkItem {
  label: string;
  title: string;
  subtitle: string;
  href: string;
}

export interface SceneSlide {
  id: number;
  code: string;
  kicker: string;
  shortLabel: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TrailerChapter {
  id: number;
  tabLabel: string;
  tag: string;
  title: string;
  description: string;
  timestamp: string;
  isNightTone: boolean;
}

export interface TicketFormatOption {
  id: string;
  tag: string;
  name: string;
  basePrice: number;
}

export interface TicketTierOption {
  id: string;
  label: string;
  priceDiff: number;
}

export interface SpecialGoodsOption {
  id: string;
  name: string;
  detail: string;
  price: number;
}

export const CREDITS: CreditItem[] = [
  { role: '원작 · 각본', name: '나가노 (nagano)' },
  { role: '감독', name: '오이카와 케이' },
  { role: '애니메이션 제작', name: 'CygamesPictures' },
  { role: '치이카와 / 하치와레', name: '아오키 하루카 / 타나카 마코토' },
  { role: '우사기', name: '오자와 아리' },
];

export const MAIN_CHARACTERS: CharacterProfile[] = [
  {
    id: 'chiikawa',
    name: '치이카와',
    roleLabel: '소심하지만 다정한 주인공',
    description:
      '겁이 많고 눈물도 잦지만, 소중한 친구가 위험에 처하면 작은 몸으로 조용히 용기를 내어 한 걸음 내딛습니다.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/_____04c90e44.webp`,
    frameBgClass: 'from-[#FFF1F0] to-[#FCE5DF] dark:from-[#1D2A44] dark:to-[#131F35]',
  },
  {
    id: 'hachiware',
    name: '하치와레',
    roleLabel: '다정한 분위기 메이커',
    description:
      '삼인방 중 가장 말수가 많고 긍정적인 성격으로, 낯선 섬에서도 친구들을 살뜰히 챙기며 유대를 이어줍니다.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/_____37637ae0.webp`,
    frameBgClass: 'from-[#E6F2F8] to-[#D4EAF7] dark:from-[#182B47] dark:to-[#111E33]',
  },
  {
    id: 'usagi',
    name: '우사기',
    roleLabel: '자유분방한 직감파 조력자',
    description:
      '예측하기 힘든 행동파이자 뛰어난 직감의 소유자. 이번 ‘보수 100배 남쪽 섬 합숙’ 전단지를 처음 가져온 인물입니다.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/___4151024b.webp`,
    frameBgClass: 'from-[#FDF6DC] to-[#F9EBB8] dark:from-[#242B3D] dark:to-[#161F30]',
  },
];

export const MOVIE_FEATURES: FeatureItem[] = [
  {
    index: '01',
    title: '시네마틱 색채와 빛의 대비',
    description:
      '에메랄드빛 산호초 바다의 투명한 햇살과 달빛 아래 잠긴 밤바다의 질감을 정교한 조명 연출로 대비시켰습니다.',
    accentClass: 'text-day-coral dark:text-night-gold',
  },
  {
    index: '02',
    title: '일상과 미스터리의 자연스러운 호흡',
    description:
      '작고 소소한 먹방 장면의 온기를 유지하면서도, 복선이 하나씩 회수될 때의 긴장감을 설득력 있게 쌓아 올립니다.',
    accentClass: 'text-emerald-700 dark:text-day-mint',
  },
  {
    index: '03',
    title: '입체적인 동료 캐릭터들의 활약',
    description:
      '삼인방 외에도 랏코, 쿠리만쥬, 시사, 모몽가 등 친숙한 동료들이 각자의 방식으로 위기를 돌파하는 장면이 돋보입니다.',
    accentClass: 'text-sky-700 dark:text-night-gold',
  },
  {
    index: '04',
    title: '긴 여운을 남기는 서정적 결말',
    description:
      '단순한 권선징악을 넘어 서로 다른 존재가 남긴 선택과 기억을 담담하게 비추며 깊은 여운을 전합니다.',
    accentClass: 'text-day-coral dark:text-night-gold',
  },
];

export const VIEWING_POINTS: ViewingPoint[] = [
  {
    id: 'point-1',
    label: '무스포일러 가이드 · 시선 01',
    title: '섬 주민들의 환대 속에 숨겨진 작은 위화감',
    description:
      '첫날 제공되는 특산 음식과 섬의 규칙을 유심히 지켜보세요. 사소해 보이는 대사와 소품들이 후반부 전개의 중요한 단서가 됩니다.',
  },
  {
    id: 'point-2',
    label: '무스포일러 가이드 · 시선 02',
    title: '말보다 행동으로 전해지는 세 친구의 우정',
    description:
      '위기의 순간 서로의 이름을 부르며 달려가는 장면은 대사가 많지 않음에도 큰 울림을 줍니다.',
  },
  {
    id: 'point-cookie',
    label: '무스포일러 가이드 · 시선 03',
    title: '엔딩 크레딧 이후 이어지는 쿠키영상',
    description:
      '본편이 끝나고 엔딩 크레딧이 올라간 뒤에도 자리를 바로 뜨지 마세요. 작품의 여운을 이어주는 쿠키영상이 준비되어 있으니 마지막까지 놓치지 않고 감상해 보세요.',
  },
  {
    id: 'point-spoiler',
    label: '핵심 반전 스포일러 보호 영역',
    title: '영원의 생명과 ‘인어’가 노래를 부른 진짜 이유',
    description:
      '섬의 풍요로움은 과거 일부 주민들이 인어의 동료를 해치고 얻은 불로불사의 대가 위에 세워져 있었습니다. 복수와 슬픔을 품은 인어가 치이카와 일행과 마주하며 내리는 마지막 선택이 영화의 가장 먹먹한 명장면을 완성합니다.',
    isSpoiler: true,
  },
];

export const OFFICIAL_LINKS: OfficialLinkItem[] = [
  {
    label: '공식 특설 사이트',
    title: '치이카와 공식 홈페이지',
    subtitle: '작품 공지 · 상영관 안내 · 캐릭터 소개',
    href: 'https://www.anime-chiikawa.jp/',
  },
  {
    label: '공식 X 채널',
    title: '공식 X (@anime_chiikawa)',
    subtitle: '신규 비주얼 · 극장 특전 굿즈 소식',
    href: 'https://x.com/anime_chiikawa',
  },
  {
    label: '공식 영상 아카이브',
    title: '공식 YouTube 예고편 & OST',
    subtitle: '티저 PV · 본 예고편 · 사운드트랙',
    href: 'https://www.youtube.com/results?search_query=치이카와+극장판+인어+섬의+비밀',
  },
];

export const SCENE_SLIDES: SceneSlide[] = [
  {
    id: 0,
    code: '01',
    kicker: 'Scene 01 · 초대장',
    shortLabel: '합숙 초대장',
    title: '“보수 100배! 남쪽 섬 합숙 모집”',
    description: '우사기가 가져온 전단지 한 장이 평범하던 일상을 설레는 모험으로 바꾸어 놓습니다.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/1_d23bef06.webp`,
  },
  {
    id: 1,
    code: '02',
    kicker: 'Scene 02 · 상륙',
    shortLabel: '섬의 해변',
    title: '에메랄드빛 해변과 달콤한 환영 만찬',
    description: '푸른 파도가 밀려오는 모래사장에서 맛보는 섬 한정 특선 요리와 디저트.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/2_980215c4.webp`,
  },
  {
    id: 2,
    code: '03',
    kicker: 'Scene 03 · 비밀',
    shortLabel: '세이렌의 노래',
    title: '보름달 아래 울려 퍼지는 세이렌의 노래',
    description: '고요한 밤바다에 울리는 아름다운 선율은 섬에 감춰진 오랜 기억을 깨웁니다.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/3_9cb0b00b.jpg`,
  },
  {
    id: 3,
    code: '04',
    kicker: 'Scene 04 · 유대',
    shortLabel: '밤바다의 약속',
    title: '밤바다의 비밀과 맞잡은 작은 손',
    description: '두려움을 넘어 서로를 지키기 위해 내딛는 세 친구의 마지막 발걸음.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/4_c6aa75c8.png`,
  },
];

export const TRAILER_CHAPTERS: TrailerChapter[] = [
  {
    id: 0,
    tabLabel: 'Part 1. 섬으로의 초대',
    tag: 'Part 1 · 섬으로의 초대',
    title: '“보수 100배! 남쪽 섬 합숙으로 떠나자—”',
    description: '설레는 마음으로 수평선 너머의 섬을 향해 배를 띄우는 치이카와와 친구들.',
    timestamp: '00:22 / 01:30 · 한국어 자막',
    isNightTone: false,
  },
  {
    id: 1,
    tabLabel: 'Part 2. 달콤한 보수',
    tag: 'Part 2 · 달콤한 보수',
    title: '“섬에 머무는 동안 맛있는 디저트가 전부 공짜?!”',
    description: '에메랄드빛 해변과 특선 라면, 친절한 섬 주민들의 환대 속에 깊어가는 하루.',
    timestamp: '00:51 / 01:30 · 한국어 자막',
    isNightTone: false,
  },
  {
    id: 2,
    tabLabel: 'Part 3. 밤의 비밀',
    tag: 'Part 3 · 밤의 비밀',
    title: '“보름달이 뜨는 밤, 인어의 노래가 시작된다”',
    description: '아름다운 선율 너머로 드러나는 섬의 진실과 서로를 지키기 위한 약속.',
    timestamp: '01:18 / 01:30 · 한국어 자막',
    isNightTone: true,
  },
];

export const TICKET_FORMATS: TicketFormatOption[] = [
  { id: '2d', tag: '기본 상영', name: '2D 일반관', basePrice: 14000 },
  { id: 'dolby', tag: '사운드 특화', name: 'Dolby Atmos', basePrice: 18000 },
  { id: 'imax', tag: '대형 스크린', name: 'IMAX Laser', basePrice: 20000 },
];

export const TICKET_TIERS: TicketTierOption[] = [
  { id: 'standard', label: '일반 (정가)', priceDiff: 0 },
  { id: 'early-late', label: '조조·심야 (-3,000원)', priceDiff: -3000 },
  { id: 'youth', label: '청소년 (-2,000원)', priceDiff: -2000 },
];

export const SPECIAL_GOODS: SpecialGoodsOption[] = [
  {
    id: 'keyring',
    name: '인어 섬 아크릴 키링 세트 (3종 중 랜덤 1종)',
    detail: '물결 글리터 아크릴 + 전용 조개 파우치 포함',
    price: 9500,
  },
  {
    id: 'photocard',
    name: '한정판 홀로그램 포토카드 팩 (4매입)',
    detail: '낮/밤 반전 아트워크 스페셜 코팅 카드',
    price: 6000,
  },
  {
    id: 'ost-book',
    name: '사운드트랙 일러스트 엽서북 + OST 다운로드 코드',
    detail: '인어의 자장가 피아노 편곡 악보 수록',
    price: 12000,
  },
];
