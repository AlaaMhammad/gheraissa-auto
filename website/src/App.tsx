import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogPostPage } from './components/BlogPostPage';
import { ContactPage } from './components/ContactPage';
import { HomeScreen } from './components/HomeScreen';
import { Services } from './components/Services';
import { OrderForm } from './components/OrderForm';
import { OrderTracking } from './components/OrderTracking';
import { TrackingList } from './components/TrackingList';
import { Profile } from './components/Profile';
import { Emergency } from './components/Emergency';
import { Contact } from './components/Contact';
import { LoginScreen } from './components/LoginScreen';
import { SignUp } from './components/SignUp';
import { ForgotPassword } from './components/ForgotPassword';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { BottomNav } from './components/BottomNav';
import { EmergencyButton } from './components/EmergencyButton';

export interface User {
  name: string;
  email: string;
  phone: string;
  photoURL: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  location: string;
  carType: string;
  issue: string;
  status: 'pending' | 'on-the-way' | 'arrived' | 'completed';
  date: string;
  time: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    customerName: 'احمد مجتبى',
    phone: '+966 50 123 4567',
    location: 'الرياض، حي النرجس',
    carType: 'تويوتا كامري 2023',
    issue: 'نسيت المفتاح داخل السيارة',
    status: 'completed',
    date: '2026-03-20',
    time: '10:30'
  },
  {
    id: '2',
    customerName: 'احمد مجتبى',
    phone: '+966 50 123 4567',
    location: 'جدة، طريق الملك فهد',
    carType: 'هوندا أكورد 2022',
    issue: 'مشكلة في نظام القفل الإلكتروني',
    status: 'on-the-way',
    date: '2026-03-25',
    time: '14:00'
  }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'blog' | 'blog-post' | 'contact-page' | 'home' | 'services' | 'order' | 'tracking' | 'profile' | 'emergency' | 'contact' | 'login' | 'signup' | 'forgot-password' | 'account-info' | 'help' | 'privacy' | 'terms'>('landing');
  const [selectedBlogPost, setSelectedBlogPost] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [previousScreen, setPreviousScreen] = useState<string>('landing');

  useEffect(() => {
    const savedUser = localStorage.getItem('gheraissa_user');
    const savedOrders = localStorage.getItem('gheraissa_orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('gheraissa_orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('gheraissa_user', JSON.stringify(userData));
    setCurrentScreen('home');
    
    // Load default orders for demo user
    if (userData.email === 'demo@gheraissa.shop') {
      setOrders(defaultOrders);
      localStorage.setItem('gheraissa_orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('gheraissa_user', JSON.stringify(userData));
    setOrders([]);
    localStorage.removeItem('gheraissa_orders');
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('gheraissa_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    localStorage.removeItem('gheraissa_user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('gheraissa_user');
    localStorage.removeItem('gheraissa_orders');
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status' | 'date' | 'time'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('gheraissa_orders', JSON.stringify(updatedOrders));
    setSelectedOrder(newOrder);
    setCurrentScreen('tracking');
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setCurrentScreen('tracking');
  };

  if (!isLoggedIn) {
    if (currentScreen === 'blog') {
      return <Blog onBack={() => setCurrentScreen('landing')} onPostClick={(postId) => { setSelectedBlogPost(postId); setCurrentScreen('blog-post'); }} />;
    }

    if (currentScreen === 'blog-post' && selectedBlogPost) {
      return <BlogPostPage postId={selectedBlogPost} onBack={() => setCurrentScreen('blog')} />;
    }

    if (currentScreen === 'contact-page') {
      return <ContactPage onBack={() => setCurrentScreen('landing')} />;
    }

    if (currentScreen === 'landing') {
      return (
        <LandingPage 
          onGetStarted={() => setCurrentScreen('login')} 
          onBlog={() => setCurrentScreen('blog')}
          onContact={() => setCurrentScreen('contact-page')}
        />
      );
    }

    if (currentScreen === 'login') {
      return (
        <LoginScreen
          onLogin={handleLogin}
          onSignUp={() => setCurrentScreen('signup')}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onPrivacy={() => {
            setPreviousScreen('login');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('login');
            setCurrentScreen('terms');
          }}
          onBack={() => setCurrentScreen('landing')}
        />
      );
    }

    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp}
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }

    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }

    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }

    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }

    return (
      <LandingPage 
        onGetStarted={() => setCurrentScreen('login')} 
        onBlog={() => setCurrentScreen('blog')}
        onContact={() => setCurrentScreen('contact-page')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]" dir="rtl">
      {currentScreen === 'landing' && (
        <LandingPage onNavigate={(screen) => setCurrentScreen(screen as any)} />
      )}

      {currentScreen === 'blog' && (
        <Blog onNavigate={(screen) => setCurrentScreen(screen as any)} onSelectPost={setSelectedBlogPost} />
      )}

      {currentScreen === 'blog-post' && selectedBlogPost && (
        <BlogPostPage postId={selectedBlogPost} onBack={() => setCurrentScreen('blog')} />
      )}

      {currentScreen === 'contact-page' && (
        <ContactPage onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'home' && (
        <HomeScreen onNavigate={(screen) => setCurrentScreen(screen as any)} />
      )}

      {currentScreen === 'services' && (
        <Services onBack={() => setCurrentScreen('home')} onOrderService={() => setCurrentScreen('order')} />
      )}

      {currentScreen === 'order' && (
        <OrderForm onSubmit={handleOrderSubmit} onCancel={() => setCurrentScreen('home')} user={user} />
      )}

      {currentScreen === 'tracking' && (
        selectedOrder ? (
          <OrderTracking order={selectedOrder} onBack={() => { setSelectedOrder(null); setCurrentScreen('tracking'); }} />
        ) : (
          <TrackingList orders={orders} onViewOrder={handleViewOrder} />
        )
      )}

      {currentScreen === 'profile' && user && (
        <Profile
          user={user}
          orders={orders}
          onLogout={handleLogout}
          onDeleteAccount={handleDeleteAccount}
          onAccountInfo={() => setCurrentScreen('account-info')}
          onHelp={() => setCurrentScreen('help')}
          onPrivacy={() => setCurrentScreen('privacy')}
          onTerms={() => setCurrentScreen('terms')}
          onViewOrder={handleViewOrder}
        />
      )}

      {currentScreen === 'emergency' && (
        <Emergency onBack={() => setCurrentScreen('home')} onOrder={() => setCurrentScreen('order')} />
      )}

      {currentScreen === 'contact' && (
        <Contact onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'account-info' && user && (
        <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
      )}

      {currentScreen === 'help' && (
        <Help onBack={() => setCurrentScreen('profile')} />
      )}

      {currentScreen === 'privacy' && (
        <Privacy onBack={() => setCurrentScreen('profile')} />
      )}

      {currentScreen === 'terms' && (
        <Terms onBack={() => setCurrentScreen('profile')} />
      )}

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen={currentScreen} 
        onNavigate={(screen) => {
          if (screen === 'tracking') {
            setSelectedOrder(null);
          }
          setCurrentScreen(screen as any);
        }} 
      />

      {/* Emergency Button */}
      <EmergencyButton onClick={() => setCurrentScreen('emergency')} />

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}