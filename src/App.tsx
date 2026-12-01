import { useState, useCallback, useEffect } from 'react';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomNav } from './components/BottomNav';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { CampusZoneScreen } from './components/screens/CampusZoneScreen';
import { ProductDetailScreen } from './components/screens/ProductDetailScreen';
import { CreateListingScreen } from './components/screens/CreateListingScreen';
import { ChatScreen } from './components/screens/ChatScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import {
  DEFAULT_STUDENT_PROFILE,
  INITIAL_CHAT_THREADS,
  INITIAL_PRODUCTS,
  CAMPUS_ZONES,
} from './data/mockData';
import { supabase } from './lib/supabase';
import type {
  CampusZoneName,
  ChatThread,
  Product,
  ProductStatus,
  StudentProfile,
  TabId,
} from './types/market';

function buildStudentFromEmail(email: string, isMock: boolean): StudentProfile {
  const local = email.split('@')[0] || '202312045';
  const yearDigits = /^\d{4}/.test(local) ? local.slice(2, 4) : '23';
  const isDefaultTest = email.toLowerCase() === '202312045@itc.ac.kr';

  if (isDefaultTest) {
    return {
      ...DEFAULT_STUDENT_PROFILE,
      email: '202312045@itc.ac.kr',
      isMockMode: isMock,
    };
  }

  return {
    ...DEFAULT_STUDENT_PROFILE,
    id: `student-${local}`,
    email,
    studentId: local,
    name: `${local.slice(0, 4)} 학우`,
    department: '인하공전 재학생',
    yearTag: `${yearDigits}학번`,
    isMockMode: isMock,
  };
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<StudentProfile>(DEFAULT_STUDENT_PROFILE);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [likedIds, setLikedIds] = useState<string[]>(['prod-1', 'prod-3']);
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleAuthSuccess = (email: string, isMock: boolean) => {
    const profile = buildStudentFromEmail(email, isMock);
    setCurrentUser(profile);
    setIsAuthenticated(true);
    setActiveTab('home');
    setSelectedProduct(null);
    showToast(`${email} 학우 인증이 완료되었습니다.`);
  };

  const handleSkipOnboarding = () => {
    const profile = buildStudentFromEmail('202312045@itc.ac.kr', true);
    setCurrentUser(profile);
    setIsAuthenticated(true);
    setActiveTab('home');
    setSelectedProduct(null);
    showToast('테스트 재학생 계정(202312045@itc.ac.kr)으로 로그인했습니다.');
  };

  const handleLogout = async () => {
    try {
      if (supabase) {
        await supabase.auth.signOut();
      }
    } catch {
      // Ignore signout error in offline/mock mode
    }
    setIsAuthenticated(false);
    setSelectedProduct(null);
    setActiveThreadId(null);
    setActiveTab('home');
    showToast('로그아웃되었습니다.');
  };

  const handleToggleLike = (productId: string) => {
    setLikedIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        return prev.filter((id) => id !== productId);
      }
      showToast('관심 목록에 저장했습니다.');
      return [...prev, productId];
    });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCreateProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    setActiveTab('home');
    setSelectedProduct(null);
    showToast('물품이 인하공전 마켓 피드에 등록되었습니다!');
  };

  const handleUpdateProductStatus = (productId: string, status: ProductStatus) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, status } : p))
    );
    setChatThreads((prev) =>
      prev.map((t) =>
        t.productId === productId ? { ...t, productStatus: status } : t
      )
    );
    showToast(`상품 상태가 '${status}'(으)로 변경되었습니다.`);
  };

  const handleStartChatFromProduct = (product: Product) => {
    const existing = chatThreads.find((t) => t.productId === product.id);
    if (existing) {
      setSelectedProduct(null);
      setActiveTab('chat');
      setActiveThreadId(existing.id);
      setChatThreads((prev) =>
        prev.map((t) => (t.id === existing.id ? { ...t, unreadCount: 0 } : t))
      );
      return;
    }

    const newThread: ChatThread = {
      id: `chat-${Date.now()}`,
      productId: product.id,
      productTitle: product.title,
      productPrice: product.price,
      productImage: product.imageUrl,
      productStatus: product.status,
      partnerName: product.sellerName,
      partnerDept: product.sellerDept,
      partnerYear: product.sellerYear,
      partnerTemp: product.sellerTemp,
      partnerZone: product.zone,
      unreadCount: 0,
      lastMessage: `${product.title} 거래 문의`,
      lastTime: '방금 전',
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'partner',
          text: `안녕하세요! '${product.title}' 보고 연락주셨나요? 희망 거래 장소는 ${product.zone}입니다.`,
          timestamp: '방금 전',
        },
      ],
    };

    setChatThreads((prev) => [newThread, ...prev]);
    setSelectedProduct(null);
    setActiveTab('chat');
    setActiveThreadId(newThread.id);
  };

  const handleSelectThread = (threadId: string | null) => {
    setActiveThreadId(threadId);
    if (threadId) {
      setChatThreads((prev) =>
        prev.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t))
      );
    }
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const nowLabel = new Date().toLocaleTimeString('ko-KR', {
      hour: 'numeric',
      minute: '2-digit',
    });

    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: text,
              lastTime: '방금 전',
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text,
                  timestamp: nowLabel,
                },
              ],
            }
          : t
      )
    );

    // Simulated student reply for natural testing feedback
    setTimeout(() => {
      setChatThreads((prev) =>
        prev.map((t) => {
          if (t.id !== threadId) return t;
          const replyText = text.includes('네고')
            ? '교내 직거래로 바로 오시면 조금 에눌해 드릴 수 있어요!'
            : `좋습니다 학우님! ${t.partnerZone}에서 뵙는 걸로 약속 잡을까요?`;
          return {
            ...t,
            lastMessage: replyText,
            lastTime: '방금 전',
            messages: [
              ...t.messages,
              {
                id: `msg-reply-${Date.now()}`,
                sender: 'partner',
                text: replyText,
                timestamp: '방금 전',
              },
            ],
          };
        })
      );
    }, 850);
  };

  const handleSendMeetup = (
    threadId: string,
    zone: CampusZoneName,
    dateTimeLabel: string
  ) => {
    const zoneInfo = CAMPUS_ZONES.find((z) => z.name === zone);
    const zoneDetail = zoneInfo?.spotDetail || `${zone} 교내 안전거래 구역`;

    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: `${zone} 직거래 약속 제안 (${dateTimeLabel})`,
              lastTime: '방금 전',
              messages: [
                ...t.messages,
                {
                  id: `msg-meet-${Date.now()}`,
                  sender: 'system',
                  text: '교내 직거래 약속이 제안되었습니다.',
                  timestamp: '방금 전',
                  meetup: {
                    id: `meet-${Date.now()}`,
                    zone,
                    zoneDetail,
                    dateTimeLabel,
                    status: '제안됨',
                  },
                },
              ],
            }
          : t
      )
    );
    showToast('교내 직거래 약속 카드를 전송했습니다.');
  };

  const handleConfirmMeetup = (threadId: string, messageId: string) => {
    setChatThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t;
        return {
          ...t,
          productStatus: '예약중',
          lastMessage: '교내 직거래 약속이 확정되었습니다!',
          messages: t.messages.map((m) =>
            m.id === messageId && m.meetup
              ? { ...m, meetup: { ...m.meetup, status: '약속확정' } }
              : m
          ),
        };
      })
    );
    showToast('약속이 확정되었습니다! 노쇼 방지 알림이 설정되었습니다.');
  };

  const handleSelectTab = (tab: TabId) => {
    setSelectedProduct(null);
    setActiveTab(tab);
  };

  const unreadChatsCount = chatThreads.reduce((acc, t) => acc + t.unreadCount, 0);
  const myProducts = products.filter((p) => p.sellerId === currentUser.id);
  const likedProducts = products.filter((p) => likedIds.includes(p.id));

  // Keep selectedProduct synced with latest status
  const activeDetailProduct = selectedProduct
    ? products.find((p) => p.id === selectedProduct.id) || selectedProduct
    : null;

  return (
    <PhoneFrame
      toastMessage={toastMessage}
      darkStatus={!isAuthenticated}
    >
      {!isAuthenticated ? (
        <OnboardingScreen
          onAuthSuccess={handleAuthSuccess}
          onSkip={handleSkipOnboarding}
        />
      ) : activeDetailProduct ? (
        <ProductDetailScreen
          product={activeDetailProduct}
          isLiked={likedIds.includes(activeDetailProduct.id)}
          onBack={() => setSelectedProduct(null)}
          onToggleLike={handleToggleLike}
          onStartChat={handleStartChatFromProduct}
          onShare={(p) =>
            showToast(`'${p.title.slice(0, 14)}...' 링크가 복사되었습니다.`)
          }
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
              products={products}
              likedIds={likedIds}
              onToggleLike={handleToggleLike}
              onSelectProduct={handleSelectProduct}
              studentDeptLabel={`${currentUser.department} ${currentUser.yearTag} · 웹메일 인증`}
            />
          )}

          {activeTab === 'zones' && (
            <CampusZoneScreen
              products={products}
              onSelectProduct={handleSelectProduct}
            />
          )}

          {activeTab === 'sell' && (
            <CreateListingScreen
              currentUser={currentUser}
              onCreateProduct={handleCreateProduct}
              onCancel={() => setActiveTab('home')}
            />
          )}

          {activeTab === 'chat' && (
            <ChatScreen
              threads={chatThreads}
              activeThreadId={activeThreadId}
              onSelectThread={handleSelectThread}
              onSendMessage={handleSendMessage}
              onSendMeetup={handleSendMeetup}
              onConfirmMeetup={handleConfirmMeetup}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileScreen
              student={currentUser}
              myProducts={myProducts}
              likedProducts={likedProducts}
              onSelectProduct={handleSelectProduct}
              onUpdateStatus={handleUpdateProductStatus}
              onLogout={handleLogout}
            />
          )}

          <BottomNav
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            unreadChats={unreadChatsCount}
          />
        </>
      )}
    </PhoneFrame>
  );
}
