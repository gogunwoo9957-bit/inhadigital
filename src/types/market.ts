export type TabId = 'home' | 'zones' | 'sell' | 'chat' | 'profile';

export type ProductCategory =
  | '전체'
  | '전공서적'
  | '전자기기'
  | '과잠/의류'
  | '자취/생활'
  | '실습/공구';

export type CampusZoneName =
  | '도서관 앞'
  | '7호관 로비'
  | '학생회관'
  | '본관 앞'
  | '4호관 카페';

export type ProductCondition = '미개봉/새상품' | '거의 새것' | '사용감 적음' | '사용감 있음';

export type ProductStatus = '판매중' | '예약중' | '거래완료';

export interface StudentProfile {
  id: string;
  email: string;
  studentId: string;
  name: string;
  department: string;
  yearTag: string;
  mannerTemp: number;
  tradeCount: number;
  responseRate: number;
  avgResponseMin: number;
  retradeRate: number;
  noShowCount: number;
  isMockMode: boolean;
  badges: string[];
}

export interface Product {
  id: string;
  title: string;
  price: number;
  negotiable: boolean;
  category: Exclude<ProductCategory, '전체'>;
  condition: ProductCondition;
  status: ProductStatus;
  zone: CampusZoneName;
  zoneDetail: string;
  walkMinutes: number;
  imageUrl: string;
  description: string;
  createdAtLabel: string;
  likesCount: number;
  viewsCount: number;
  chatsCount: number;
  urgencyTag?: string;
  sellerId: string;
  sellerName: string;
  sellerDept: string;
  sellerYear: string;
  sellerTemp: number;
  sellerResponseMin: number;
  sellerTradeCount: number;
}

export interface MeetupProposal {
  id: string;
  zone: CampusZoneName;
  zoneDetail: string;
  dateTimeLabel: string;
  status: '제안됨' | '약속확정';
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'partner' | 'system';
  text: string;
  timestamp: string;
  meetup?: MeetupProposal;
}

export interface ChatThread {
  id: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  productStatus: ProductStatus;
  partnerName: string;
  partnerDept: string;
  partnerYear: string;
  partnerTemp: number;
  partnerZone: CampusZoneName;
  unreadCount: number;
  lastMessage: string;
  lastTime: string;
  messages: ChatMessage[];
}

export interface CampusZoneInfo {
  name: CampusZoneName;
  buildingCode: string;
  spotDetail: string;
  walkFromGate: string;
  safetyNote: string;
  activeTradesToday: number;
}
