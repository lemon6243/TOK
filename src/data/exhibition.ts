/**
 * ============================================================================
 * [작품 이미지 교체 안내]
 * ============================================================================
 * 1. 실제 작품 사진(JPG/PNG/WebP)을 `/public/images/artworks/` 폴더에 저장하세요.
 *    예) /public/images/artworks/kim-mijeong-dear-my.jpg
 * 2. 아래 `ARTWORKS` 배열에서 해당 작품 객체의 `imageUrl` 속성을 추가/수정하세요.
 *    예) imageUrl: '/images/artworks/kim-mijeong-dear-my.jpg'
 * 3. `imageUrl`이 비어 있거나 undefined이면, 각 작품의 색감과 캔버스 비율에 맞춘
 *    전시 도록용 플레이스홀더 캔버스가 자동으로 표시됩니다.
 * ============================================================================
 */

export interface Artwork {
  id: string;
  order: number;
  artistKo: string;
  artistEn: string;
  title: string;
  dimensions: string;
  medium: string;
  year: string;
  /** 캔버스 화면 비율 ('portrait' | 'landscape') */
  orientation: 'portrait' | 'landscape';
  /** 리플릿 기준 주요 작품 분류 */
  category: 'landscape' | 'figure' | 'still';
  /** 실제 원화 이미지 경로 (예: '/images/artworks/dear-my.jpg') */
  imageUrl?: string;
  /** 플레이스홀더 캔버스에 반영할 원화 색감 팔레트 [상단, 중단, 하단, 포인트] */
  palette: [string, string, string, string];
  /** 작품 감상 보조 설명 (리플릿 도록 기반) */
  note: string;
}

export interface Artist {
  nameKo: string;
  nameEn: string;
  artworkId: string;
}

export const EXHIBITION_INFO = {
  title: '제11회 TOK전',
  subtitle: 'Thursday Oil K반 단체전',
  periodSummary: '2026년 12월 9일(수) ~ 12월 14일(월)',
  periodEn: '2026. 12. 9 Wed ~ 12. 14 Mon',
  venueName: '인사아트센터 6층',
  venueNameEn: 'insaartcenter 6F',
  address: '서울특별시 종로구 인사동길 41-1',
  fullAddress: '서울특별시 종로구 인사동길 41-1, 인사아트센터 6F',
  phone: '02-736-1020',
  leafletPdfPath: '/assets/aistudio/______-1_1f3e38de.pdf',
  naverMapUrl:
    'https://map.naver.com/p/search/' +
    encodeURIComponent('서울특별시 종로구 인사동길 41-1 인사아트센터'),
  kakaoMapUrl:
    'https://map.kakao.com/link/search/' +
    encodeURIComponent('인사아트센터 인사동길 41-1'),
};

export const GREETING_SUMMARY = [
  '2014년 홍익대학교 미술교육원 내 작은 갤러리에서 시작된 ‘TOK(Thursday Oil K반)’의 발걸음이 어느덧 열한 번째 겨울을 맞았습니다.',
  '매주 목요일 오전, 캔버스 앞에 모여 각자의 시선으로 일상과 자연, 삶의 온기를 묵묵히 담아온 14인의 이야기를 인사동 전시장에서 나누고자 합니다. 바쁘신 연말, 잠시 걸음을 멈추어 따스한 유화의 결을 함께 느껴보시길 바랍니다.',
];

export const FOREWORD_CONTENT = {
  title: "제11회 ‘TOK 전’에 부쳐",
  paragraphs: [
    '2014년 홍익대학교 미술교육원 내의 작은 갤러리에서의 제1회 전시 이후, 어느덧 11회 ‘TOK 전’이다.',
    '‘10년이면 강산도 변한다’ 했는데 그동안 변하지 않은 건 회원들의 작품을 향한 열망과 사랑일 것이다. 이들은 자신을 둘러 싼 일상을, 자연을, 그리고 사회를 나름의 시각으로 바라보면서 자신의 얘기를 담담히 소박하게 표현하되, 요란하지 않기에 지치지 않고 현재에 이르고 있다.',
    '거창한 미술 이념이나 사회적 이슈를 표방하여 하나 된 그룹이 아닌, 매주 목요일 오전에 홍대 교육원에 함께 모여 작업해 온 회원들의 모임(TOK/ Thursday Oil K반)이나 결코 이들의 작업은 가볍지 않다. 전체를 관통하는 일관적 테마도, 내세우고자 하는 공통적 메시지도 없다.',
    '그러나 이들은 휘몰아치는 유행이란 매력적인 유혹에 현혹됨이 없이, AI가 세상의 모든 일을 대체할 듯한 스피디한 변화의 현대 속에서도 자신만의 속도로, 어쩌면 천편일률적인 보편적 모습을 지향하는 세태 속에서도 다양성을 간직하고 조용히 저마다의 자리를 지키고 있다.',
    '이들의 작품에선 세련됨 보다는 솔직함이, 강렬한 메시지 보다는 슬쩍 내보이는 은유가 있고, 뽐내려는 자세 보다는 순수함이 있다. 그리고 오랜 시간 동안 품어왔던 작품에 대한 열정과 진지함이 있다. 11회차의 이번 전시에서도 이들의 작품은 각기 다른 방향을 바라보며 그저 묵묵히 담담하게 자신만의 우주를 대신할 작은 별로 조용히 빛나고 있다.',
    '초겨울의 전시장을 따스한 사랑과 고요한 열정으로 채워준 회원 모두에게 그동안의 변모의 과정을 기대와 존경의 마음으로 지켜 봐 온 사람으로서 축하와 격려의 말씀을 드린다.',
  ],
  date: '2026년 12월 겨울의 문턱에서',
  author: '전) 홍익대학교 미술대학원 교수 황 찬 수',
};

export const ARTWORKS: Artwork[] = [
  {
    id: 'kang-minjung',
    order: 1,
    artistKo: '강민정',
    artistEn: 'Kang Minjung',
    title: '그날 본 포르투',
    dimensions: '91×72.7cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/kang-minjung.jpg',
    palette: ['#1B7596', '#D46238', '#4E6B84', '#E8B87D'],
    note: '맑은 청록빛 바다와 붉은 지붕이 어우러진 포르투의 오후를 깊이 있는 유화 터치로 포착한 풍경화입니다.',
  },
  {
    id: 'choi-sunhye',
    order: 2,
    artistKo: '최선혜',
    artistEn: 'Choi Sunhye',
    title: '시간여행',
    dimensions: '116.8×91cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/choi-sunhye.jpg',
    palette: ['#3F6D7B', '#7A99A3', '#2F3D44', '#C67B70'],
    note: '차분한 청회색 도심의 빌딩 숲 사이를 지나는 사람들과 버스의 순간을 시간의 층위로 담아냈습니다.',
  },
  {
    id: 'yang-insoon',
    order: 3,
    artistKo: '양인순',
    artistEn: 'Yang Insoon',
    title: '포말의 대합창',
    dimensions: '91×73cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/yang-insoon.jpg',
    palette: ['#1A6388', '#8EB8BA', '#1D332B', '#E9ECE9'],
    note: '바위를 타고 부서지는 폭포의 역동적인 물결과 하얀 포말의 울림을 생동감 있게 그려냈습니다.',
  },
  {
    id: 'kim-mijeong',
    order: 4,
    artistKo: '김미정',
    artistEn: 'Kim Mijeong',
    title: 'Dear My...',
    dimensions: '116.8×91cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'figure',
    // imageUrl: '/images/artworks/kim-mijeong.jpg',
    palette: ['#D89B3C', '#C44536', '#2B5B6C', '#E8D5B7'],
    note: '따뜻한 황토빛 배경과 다채로운 조각보 문양 속에 나란히 선 두 아이의 모습으로 소중한 기억과 마음을 전합니다.',
  },
  {
    id: 'lee-youngsook',
    order: 5,
    artistKo: '이영숙',
    artistEn: 'Lee Youngsook',
    title: '핑크뮬리',
    dimensions: '91.0×72.7cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/lee-youngsook.jpg',
    palette: ['#489FD0', '#D97B9C', '#9E5A78', '#E9BAC9'],
    note: '푸른 하늘 아래 바람에 일렁이는 분홍빛 뮬리의 결을 섬세하고 서정적인 붓질로 수놓았습니다.',
  },
  {
    id: 'kim-misun',
    order: 6,
    artistKo: '김미선',
    artistEn: 'Kim Misun',
    title: 'Matterhorn',
    dimensions: '91×73cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/kim-misun.jpg',
    palette: ['#288EB0', '#315743', '#1E3F4B', '#DFC96B'],
    note: '청명한 하늘 아래 웅장하게 솟은 마터호른의 설봉과 고요한 알프스 초원의 대비를 담아냈습니다.',
  },
  {
    id: 'lee-jesook',
    order: 7,
    artistKo: '이제숙',
    artistEn: 'Lee Jesook',
    title: 'Limelight',
    dimensions: '73×91cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'landscape',
    category: 'still',
    // imageUrl: '/images/artworks/lee-jesook.jpg',
    palette: ['#1D6B6E', '#D05348', '#25433D', '#E8DEC8'],
    note: '짙은 청록빛 잎사귀 사이로 피어난 붉고 하얀 꽃봉오리가 빛을 받아 고요히 빛납니다.',
  },
  {
    id: 'jeong-haengja',
    order: 8,
    artistKo: '정행자',
    artistEn: 'Jeong Haengja',
    title: 'Where Silence Flows',
    dimensions: '90.9×72.7cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/jeong-haengja.jpg',
    palette: ['#2F5D4A', '#D6B749', '#1B4B5A', '#88AA75'],
    note: '숲속 계곡 물결 위로 비치는 황금빛 햇살과 고요한 정적의 흐름을 투명하게 풀어냈습니다.',
  },
  {
    id: 'lee-jinhee',
    order: 9,
    artistKo: '이진희',
    artistEn: 'Lee Jinhee',
    title: 'Happy',
    dimensions: '91×73cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'landscape',
    category: 'figure',
    // imageUrl: '/images/artworks/lee-jinhee.jpg',
    palette: ['#79945E', '#62A8B4', '#B9644C', '#E6CFA7'],
    note: '함께 기대어 웃는 아이들의 천진난만한 표정에서 일상의 순수한 행복이 전해집니다.',
  },
  {
    id: 'lee-jinsun',
    order: 10,
    artistKo: '이진선',
    artistEn: 'Lee Jinsun',
    title: 'Silent Night',
    dimensions: '91×73cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'landscape',
    // imageUrl: '/images/artworks/lee-jinsun.jpg',
    palette: ['#2C587C', '#1D3349', '#8CA3B0', '#D9B15E'],
    note: '깊은 푸른 밤의 장막 사이로 스며든 따뜻한 불빛과 고요한 거리의 여운을 담았습니다.',
  },
  {
    id: 'ji-sunja',
    order: 11,
    artistKo: '지선자',
    artistEn: 'Ji Sunja',
    title: '가즈베기 산',
    dimensions: '116.8×91cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'landscape',
    category: 'landscape',
    // imageUrl: '/images/artworks/ji-sunja.jpg',
    palette: ['#387196', '#C8D3DC', '#26332D', '#D9A76A'],
    note: '코카서스 산맥의 웅장한 능선과 설산에 내려앉은 맑은 겨울 햇빛을 밀도 있게 표현했습니다.',
  },
  {
    id: 'pack-miseon',
    order: 12,
    artistKo: '백미선',
    artistEn: 'Pack Miseon',
    title: 'And God Saw That It Was Good - Series II',
    dimensions: '116.8×91cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'landscape',
    category: 'still',
    // imageUrl: '/images/artworks/pack-miseon.jpg',
    palette: ['#6B556B', '#4A6E7D', '#352630', '#EDEAE4'],
    note: '깊은 보랏빛과 어스름한 안개 위에 고결하게 피어난 백합 한 송이로 평온한 묵상을 전합니다.',
  },
  {
    id: 'cho-jinsuk',
    order: 13,
    artistKo: '조진숙',
    artistEn: 'Cho Jinsuk',
    title: 'grace',
    dimensions: '116.8×91cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'figure',
    // imageUrl: '/images/artworks/cho-jinsuk.jpg',
    palette: ['#67A4A6', '#B76D7E', '#3D787C', '#E4C688'],
    note: '잔잔한 에메랄드빛 바다를 바라보며 형형색색의 풍선을 쥔 뒷모습에 소망과 은혜의 마음을 담았습니다.',
  },
  {
    id: 'chung-youjin',
    order: 14,
    artistKo: '정유진',
    artistEn: 'Chung Youjin',
    title: '빛으로의 초대',
    dimensions: '100×80.3cm',
    medium: 'Oil on canvas',
    year: '2026',
    orientation: 'portrait',
    category: 'still',
    // imageUrl: '/images/artworks/chung-youjin.jpg',
    palette: ['#93849A', '#7A252B', '#C2B7C8', '#DFC996'],
    note: '부드러운 라벤더빛 안개와 붉은 벨벳 의자, 은은한 벽등의 온기가 관람객을 조용히 초대합니다.',
  },
];

/** 리플릿 기준 참여작가 14명 (가나다순) */
export const PARTICIPATING_ARTISTS: Artist[] = [
  { nameKo: '강민정', nameEn: 'Kang Minjung', artworkId: 'kang-minjung' },
  { nameKo: '김미선', nameEn: 'Kim Misun', artworkId: 'kim-misun' },
  { nameKo: '김미정', nameEn: 'Kim Mijeong', artworkId: 'kim-mijeong' },
  { nameKo: '백미선', nameEn: 'Pack Miseon', artworkId: 'pack-miseon' },
  { nameKo: '양인순', nameEn: 'Yang Insoon', artworkId: 'yang-insoon' },
  { nameKo: '이영숙', nameEn: 'Lee Youngsook', artworkId: 'lee-youngsook' },
  { nameKo: '이제숙', nameEn: 'Lee Jesook', artworkId: 'lee-jesook' },
  { nameKo: '이진선', nameEn: 'Lee Jinsun', artworkId: 'lee-jinsun' },
  { nameKo: '이진희', nameEn: 'Lee Jinhee', artworkId: 'lee-jinhee' },
  { nameKo: '정유진', nameEn: 'Chung Youjin', artworkId: 'chung-youjin' },
  { nameKo: '정행자', nameEn: 'Jeong Haengja', artworkId: 'jeong-haengja' },
  { nameKo: '조진숙', nameEn: 'Cho Jinsuk', artworkId: 'cho-jinsuk' },
  { nameKo: '지선자', nameEn: 'Ji Sunja', artworkId: 'ji-sunja' },
  { nameKo: '최선혜', nameEn: 'Choi Sunhye', artworkId: 'choi-sunhye' },
];
