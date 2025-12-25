
import React, { useState, useCallback, useEffect } from 'react';
import { 
  Plus, Home, ShoppingBag, Wallet, Menu, 
  X, User, CheckCircle, Upload, ArrowRight, 
  Search, Lock, Mail, Heart, LogOut, Shield, 
  Users, Info, FileText, Globe, CreditCard, 
  Bell, Loader2, BarChart3, Package, Layers, 
  Trash2, Edit, ExternalLink, Zap, Activity, 
  Monitor, Palette, ImageIcon as ImageIconLucide, Type, 
  ShieldAlert, MessageSquare, Star, CheckCircle2, TrendingDown,
  // Added missing DollarSign icon
  DollarSign
} from 'lucide-react';
import { 
  ViewState, Product, Notification, SiteSettings, 
  Category, UserAccount, StoreOrder, RechargeRequest 
} from './types';
import GeminiChat from './components/GeminiChat';

const App: React.FC = () => {
  // --- 1. Global CMS State ---
  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    siteName: 'تريند ماهر',
    primaryColor: '#7e22ce',
    bannerUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1000',
    marqueeText: '🔥 أهلاً بكم في متجر تريند ماهر - شحن فوري وآمن لجميع المنتجات الرقمية والحسابات 🔥',
    maintenanceMode: false,
    logoLetter: 'T',
    footerText: 'جميع الحقوق محفوظة لمتجر تريند © 2024'
  });

  const [categories, setCategories] = useState<Category[]>([
    { id: 'games', title: 'قسم الالعاب', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400', order: 1 },
    { id: 'apps', title: 'قسم التطبيقات', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400', order: 2 },
    { id: 'money', title: 'حوالات مالية', image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=400', order: 3 }
  ]);

  const [products, setProducts] = useState<Product[]>([
    { 
      id: 'p1', name: 'شدات بابجي 660', price: 9.99, originalPrice: 12.00, count: 500, categoryId: 'games', 
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400', 
      description: 'شحن فوري ومباشر للايدي الخاص بك. ضمان كامل.',
      features: ['تسليم فوري', 'دعم 24/7', 'آمن 100%']
    },
    { 
      id: 'p2', name: 'جواهر فري فاير', price: 4.50, originalPrice: 6.00, count: 200, categoryId: 'games', 
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400', 
      description: 'اشحن جواهر فري فاير الآن واستمتع بأفضل العروض.',
      features: ['كود تفعيل', 'سعر منافس']
    }
  ]);

  // Added missing users state to fix "Cannot find name 'users'" error
  const [users, setUsers] = useState<UserAccount[]>([
    { id: 'u1', email: 'user@example.com', name: 'أحمد علي', balance: 120, status: 'active', role: 'user' },
    { id: 'u2', email: 'sara@example.com', name: 'سارة محمد', balance: 50, status: 'active', role: 'user' }
  ]);

  // --- 2. Functional State ---
  const [currentView, setCurrentView] = useState<ViewState>('login');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [adminTab, setAdminTab] = useState('overview');
  const [favorites, setFavorites] = useState<string[]>([]); // Wishlist State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form States
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  // --- 3. Utilities ---
  const addNotification = useCallback((type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4000);
  }, []);

  const toggleFavorite = (productId: string) => {
    // Fixed "Cannot find name 'prev'" by checking status before the state update
    const isFavorite = favorites.includes(productId);
    setFavorites(prev => 
      isFavorite 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
    addNotification('info', 'المفضلة', isFavorite ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة للمفضلة');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (emailInput === 'frhabud58@gmail.com' && passwordInput === '123456') {
        setIsAdmin(true);
        setCurrentUser({ id: 'admin', email: emailInput, name: 'المدير العام', balance: 9999, status: 'active', role: 'admin' });
        setCurrentView('admin-dashboard');
        addNotification('success', 'دخول المسؤول', 'مرحباً بك في لوحة الإدارة الكاملة');
      } else {
        setIsAdmin(false);
        setCurrentUser({ id: 'u1', email: emailInput, name: 'عميل', balance: 0, status: 'active', role: 'user' });
        setCurrentView('home');
        addNotification('success', 'تم الدخول', `أهلاً بك في ${siteSettings.siteName}`);
      }
    }, 1000);
  };

  // --- 4. Admin UI (15 Sections) ---
  const renderAdminSection = () => {
    switch (adminTab) {
      case 'overview': return (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#161b22] p-5 rounded-3xl border border-gray-800 shadow-xl"><Activity className="w-5 h-5 text-purple-500 mb-2"/><p className="text-[10px] text-gray-500 font-black">أرباح اليوم</p><h4 className="text-lg font-black">$450</h4></div>
            <div className="bg-[#161b22] p-5 rounded-3xl border border-gray-800 shadow-xl"><Users className="w-5 h-5 text-blue-500 mb-2"/><p className="text-[10px] text-gray-500 font-black">المستخدمين</p><h4 className="text-lg font-black">{users.length + 1}</h4></div>
            <div className="bg-[#161b22] p-5 rounded-3xl border border-gray-800 shadow-xl"><ShoppingBag className="w-5 h-5 text-green-500 mb-2"/><p className="text-[10px] text-gray-500 font-black">الطلبات</p><h4 className="text-lg font-black">12</h4></div>
            <div className="bg-[#161b22] p-5 rounded-3xl border border-gray-800 shadow-xl"><Zap className="w-5 h-5 text-yellow-500 mb-2"/><p className="text-[10px] text-gray-500 font-black">نشاط حي</p><h4 className="text-lg font-black">عالي</h4></div>
          </div>
          <div className="bg-purple-600/10 p-6 rounded-[32px] border border-purple-500/20">
             <h3 className="text-xs font-black mb-2 uppercase text-purple-400">إحصائيات فورية</h3>
             <p className="text-[11px] text-gray-400 leading-relaxed font-bold">جميع الأنظمة تعمل بكفاءة 100%. لا يوجد أي بلاغات صيانة حالية.</p>
          </div>
        </div>
      );
      case 'products': return (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
             <h3 className="text-sm font-black">إدارة المنتجات</h3>
             <button className="bg-purple-600 px-4 py-2 rounded-xl text-[10px] font-black flex items-center gap-2"><Plus className="w-3 h-3"/> إضافة</button>
          </div>
          {products.map(p => (
            <div key={p.id} className="bg-[#161b22] p-4 rounded-3xl border border-gray-800 flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <img src={p.image} className="w-12 h-12 rounded-xl object-cover" />
                  <div><p className="text-[11px] font-black">{p.name}</p><p className="text-[9px] text-purple-500 font-black">${p.price}</p></div>
               </div>
               <div className="flex gap-2"><button className="p-2 bg-blue-600/10 text-blue-500 rounded-lg"><Edit className="w-4 h-4"/></button><button className="p-2 bg-red-600/10 text-red-500 rounded-lg"><Trash2 className="w-4 h-4"/></button></div>
            </div>
          ))}
        </div>
      );
      case 'categories': return (
        <div className="grid grid-cols-2 gap-3">
          {categories.map(c => (
            <div key={c.id} className="bg-[#161b22] p-4 rounded-3xl border border-gray-800 text-center space-y-2">
               <img src={c.image} className="w-full h-20 rounded-xl object-cover opacity-50" />
               <p className="text-[10px] font-black">{c.title}</p>
            </div>
          ))}
        </div>
      );
      case 'orders': return <div className="p-10 text-center opacity-40"><Package className="w-12 h-12 mx-auto mb-3"/><p className="text-[10px] font-black">لا توجد طلبات جديدة</p></div>;
      case 'finance': return <div className="p-10 text-center opacity-40"><DollarSign className="w-12 h-12 mx-auto mb-3"/><p className="text-[10px] font-black">سجل المعاملات فارغ</p></div>;
      case 'users': return (
        <div className="space-y-2">
          {users.map(u => (
            <div key={u.id} className="bg-[#161b22] p-4 rounded-2xl border border-gray-800 flex justify-between items-center">
               <div><p className="text-[11px] font-black">{u.name}</p><p className="text-[9px] text-gray-500">{u.email}</p></div>
               <span className="text-[10px] text-green-500 font-black">${u.balance}</span>
            </div>
          ))}
        </div>
      );
      case 'identity': return (
        <div className="bg-[#161b22] p-6 rounded-[32px] border border-gray-800 space-y-4">
          <input type="text" value={siteSettings.siteName} onChange={(e) => setSiteSettings({...siteSettings, siteName: e.target.value})} className="w-full bg-black/40 border border-gray-800 rounded-2xl p-4 text-xs" placeholder="اسم الموقع" />
          <input type="text" maxLength={1} value={siteSettings.logoLetter} onChange={(e) => setSiteSettings({...siteSettings, logoLetter: e.target.value})} className="w-full bg-black/40 border border-gray-800 rounded-2xl p-4 text-xs uppercase" placeholder="حرف الشعار" />
          <button onClick={() => addNotification('success', 'تم الحفظ', 'تم تحديث هوية الموقع')} className="w-full bg-purple-600 p-4 rounded-2xl text-[10px] font-black">حفظ</button>
        </div>
      );
      case 'visuals': return (
        <div className="bg-[#161b22] p-6 rounded-[32px] border border-gray-800 flex items-center justify-between">
           <span className="text-[10px] font-black">اللون الأساسي</span>
           <input type="color" value={siteSettings.primaryColor} onChange={(e) => setSiteSettings({...siteSettings, primaryColor: e.target.value})} className="w-12 h-12 bg-transparent border-none" />
        </div>
      );
      case 'banners': return (
        <div className="space-y-4">
           <img src={siteSettings.bannerUrl} className="w-full h-32 rounded-3xl object-cover border border-gray-800" />
           <input type="text" value={siteSettings.bannerUrl} onChange={(e) => setSiteSettings({...siteSettings, bannerUrl: e.target.value})} className="w-full bg-black/40 border border-gray-800 rounded-2xl p-4 text-xs" placeholder="رابط البنر" />
        </div>
      );
      case 'marquee': return (
        <textarea value={siteSettings.marqueeText} onChange={(e) => setSiteSettings({...siteSettings, marqueeText: e.target.value})} className="w-full bg-[#161b22] border border-gray-800 rounded-[32px] p-6 text-[11px] h-32 outline-none font-bold" />
      );
      case 'payments': return <div className="p-10 text-center text-xs font-bold text-gray-500">إعدادات بوابات الدفع (Stripe, Vodafone Cash)</div>;
      case 'maintenance': return (
        <button onClick={() => setSiteSettings({...siteSettings, maintenanceMode: !siteSettings.maintenanceMode})} className={`w-full p-6 rounded-[32px] font-black text-xs border ${siteSettings.maintenanceMode ? 'bg-red-600 border-red-400' : 'bg-green-600/10 border-green-500/20 text-green-500'}`}>
          {siteSettings.maintenanceMode ? 'إيقاف وضع الصيانة' : 'تفعيل وضع الصيانة'}
        </button>
      );
      case 'pages': return <div className="p-10 text-center text-xs font-bold text-gray-500">تعديل صفحات (من نحن، الشروط، الخصوصية)</div>;
      case 'security': return <div className="p-10 text-center text-xs font-bold text-red-500 flex flex-col items-center gap-2"><ShieldAlert className="w-10 h-10"/> سجل محاولات الاختراق (0 محاولات)</div>;
      case 'support': return <div className="p-10 text-center text-xs font-bold text-gray-500">الرسائل الواردة من العملاء</div>;
      default: return null;
    }
  };

  const AdminDashboard = () => (
    <div className="min-h-screen bg-[#0b0f13] flex flex-col md:flex-row animate-in fade-in duration-500">
      <aside className="w-full md:w-64 border-l border-gray-800 bg-[#111821] flex flex-col h-screen sticky top-0 overflow-y-auto no-scrollbar">
         <div className="p-8 text-center border-b border-gray-800/50">
            <div style={{backgroundColor: siteSettings.primaryColor}} className="w-16 h-16 rounded-[28px] mx-auto mb-4 flex items-center justify-center text-2xl font-black italic shadow-2xl">{siteSettings.logoLetter}</div>
            <h2 className="text-[10px] font-black uppercase tracking-widest">لوحة الإدارة</h2>
         </div>
         <nav className="p-4 space-y-1">
            {[
              { id: 'overview', label: 'الرئيسية', icon: BarChart3 },
              { id: 'products', label: 'المنتجات', icon: Package },
              { id: 'categories', label: 'الأقسام', icon: Layers },
              { id: 'orders', label: 'الطلبات', icon: ShoppingBag },
              { id: 'finance', label: 'المالية', icon: DollarSign },
              { id: 'users', label: 'المستخدمين', icon: Users },
              { id: 'identity', label: 'الهوية', icon: Type },
              { id: 'visuals', label: 'الألوان', icon: Palette },
              { id: 'banners', label: 'البنرات', icon: ImageIconLucide },
              { id: 'marquee', label: 'التنبيهات', icon: Activity },
              { id: 'payments', label: 'الدفع', icon: CreditCard },
              { id: 'maintenance', label: 'الصيانة', icon: Monitor },
              { id: 'pages', label: 'الصفحات', icon: FileText },
              { id: 'security', label: 'الأمان', icon: ShieldAlert },
              { id: 'support', label: 'الدعم', icon: MessageSquare },
            ].map(t => (
              <button key={t.id} onClick={() => setAdminTab(t.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl text-[10px] font-black transition-all ${adminTab === t.id ? 'bg-purple-600 text-white shadow-xl' : 'text-gray-500 hover:text-white'}`}>
                <t.icon className="w-4 h-4" /> <span>{t.label}</span>
              </button>
            ))}
         </nav>
         <div className="mt-auto p-4"><button onClick={() => setCurrentView('home')} className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black flex items-center justify-center gap-2"><ExternalLink className="w-4 h-4"/> العودة للموقع</button></div>
      </aside>
      <main className="flex-1 p-6 md:p-12 overflow-y-auto no-scrollbar">
         <h1 className="text-3xl font-black mb-10 text-white uppercase tracking-tighter">{adminTab}</h1>
         {renderAdminSection()}
      </main>
    </div>
  );

  // --- 5. Main Site Components ---
  const renderHome = () => (
    <div className="animate-in fade-in duration-700">
       <div className="notice-bar p-1.5 overflow-hidden bg-gradient-to-r from-yellow-500 to-amber-600">
          <p className="inline-block animate-marquee text-[10px] font-black text-black uppercase tracking-widest">{siteSettings.marqueeText}</p>
       </div>
       
       <div className="px-3 mt-4">
          <div className="relative rounded-[32px] overflow-hidden border border-purple-500/20 shadow-2xl group">
             <img src={siteSettings.bannerUrl} className="w-full h-48 object-cover opacity-40 group-hover:scale-105 transition-transform duration-2000" />
             <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-transparent to-black/90 flex flex-col justify-center px-8">
                <h2 className="text-3xl font-black text-white leading-tight">عالمك <span style={{color: siteSettings.primaryColor}}>الرقمي</span><br/>يبدأ من هنا</h2>
                <div className="flex gap-3 mt-6">
                   <button onClick={() => setCurrentView('products-list')} style={{backgroundColor: siteSettings.primaryColor}} className="px-8 py-3 rounded-full text-[10px] font-black shadow-xl active:scale-95 transition-all">تصفح الآن</button>
                </div>
             </div>
          </div>
       </div>

       <div className="p-3 mt-8">
          <h3 className="text-xs font-black uppercase text-gray-500 mb-4 tracking-widest px-1">الأقسام الأكثر طلباً</h3>
          <div className="grid grid-cols-2 gap-3">
             {categories.map(c => (
               <div key={c.id} onClick={() => setCurrentView('products-list')} className="bg-[#161b22] border border-gray-800 rounded-[28px] overflow-hidden relative group cursor-pointer shadow-xl">
                  <img src={c.image} className="w-full h-28 object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-md p-3 text-center border-t border-white/5">
                     <span className="text-[10px] font-black text-white">{c.title}</span>
                  </div>
               </div>
             ))}
          </div>
       </div>

       <div className="p-3 mt-4">
          <h3 className="text-xs font-black uppercase text-gray-500 mb-4 tracking-widest px-1">عروض مميزة</h3>
          <div className="grid grid-cols-2 gap-4">
             {products.map(p => (
               <div key={p.id} className="bg-[#161b22] border border-gray-800 rounded-[32px] overflow-hidden group hover:border-purple-500/50 transition-all duration-500 shadow-xl">
                  <div className="relative aspect-square">
                     <img src={p.image} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                     <button 
                       onClick={(e) => { e.stopPropagation(); toggleFavorite(p.id); }}
                       className={`absolute top-4 left-4 p-2 rounded-full backdrop-blur-md border border-white/10 transition-all ${favorites.includes(p.id) ? 'bg-red-500 text-white scale-125' : 'bg-black/40 text-gray-400'}`}
                     >
                        <Heart className={`w-4 h-4 ${favorites.includes(p.id) ? 'fill-current' : ''}`} />
                     </button>
                  </div>
                  <div className="p-5 text-center" onClick={() => setSelectedProduct(p)}>
                     <h4 className="text-[11px] font-black mb-1 text-gray-200">{p.name}</h4>
                     <p className="text-lg font-black text-purple-500">${p.price}</p>
                     <button style={{backgroundColor: siteSettings.primaryColor}} className="w-full mt-4 py-3 rounded-2xl text-[10px] font-black text-white shadow-lg active:scale-95">شراء</button>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );

  const renderProductDetail = (p: Product) => (
    <div className="fixed inset-0 z-[2000] bg-black/95 backdrop-blur-2xl flex items-end justify-center animate-in slide-in-from-bottom duration-500">
       <div className="bg-[#0b0f13] w-full max-w-md rounded-t-[44px] border-t border-gray-800 p-8 shadow-2xl relative">
          <button onClick={() => setSelectedProduct(null)} className="absolute top-6 left-6 p-2 bg-white/5 rounded-full hover:bg-red-600 transition-all"><X className="w-4 h-4"/></button>
          <img src={p.image} className="w-24 h-24 rounded-3xl mx-auto mb-6 object-cover shadow-2xl" />
          <h3 className="text-xl font-black text-center mb-2">{p.name}</h3>
          <div className="flex justify-center items-center gap-3 mb-6">
             <span className="text-2xl font-black text-purple-500">${p.price}</span>
             {p.originalPrice && <span className="text-sm text-gray-600 line-through font-bold">${p.originalPrice}</span>}
          </div>
          <div className="space-y-3 mb-8">
             {p.features?.map((f, i) => (
               <div key={i} className="flex items-center gap-3 bg-[#161b22] p-4 rounded-2xl border border-gray-800">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-[10px] font-black text-gray-300">{f}</span>
               </div>
             ))}
          </div>
          <button style={{backgroundColor: siteSettings.primaryColor}} className="w-full py-5 rounded-[24px] text-xs font-black shadow-2xl active:scale-95 transition-all">إتمام عملية الشراء</button>
          <p className="text-[8px] text-gray-600 text-center mt-4 uppercase font-black">تسليم فوري ومباشر بعد الدفع</p>
       </div>
    </div>
  );

  const renderLogin = () => (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0b0f13] relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-600/10 blur-[150px] rounded-full" />
      <div className="w-full max-w-sm space-y-12 animate-in zoom-in duration-700 relative z-10">
        <div className="text-center">
          <div style={{backgroundColor: siteSettings.primaryColor}} className="w-24 h-24 rounded-[36px] mx-auto mb-10 flex items-center justify-center shadow-2xl border border-white/10 rotate-3 animate-pulse">
            <span className="text-white font-black text-5xl italic">{siteSettings.logoLetter}</span>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase">{siteSettings.siteName.split(' ')[0]} <span style={{color: siteSettings.primaryColor}}>{siteSettings.siteName.split(' ')[1] || 'ماهر'}</span></h2>
          <p className="text-gray-500 text-xs mt-3 font-bold uppercase tracking-widest opacity-60">بوابتك لكل ما هو رقمي وحديث</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative group">
            <Mail className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-purple-500 transition-colors" />
            <input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} className="w-full bg-[#161b22] border border-gray-800 rounded-3xl py-5 pr-14 pl-6 text-sm outline-none focus:border-purple-600 shadow-inner transition-all font-bold" placeholder="البريد الإلكتروني" required />
          </div>
          <div className="relative group">
            <Lock className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-purple-500 transition-colors" />
            <input type="password" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} className="w-full bg-[#161b22] border border-gray-800 rounded-3xl py-5 pr-14 pl-6 text-sm outline-none focus:border-purple-600 shadow-inner transition-all font-bold" placeholder="كلمة المرور" required />
          </div>
          <button type="submit" style={{backgroundColor: siteSettings.primaryColor}} className="w-full text-white font-black py-5 rounded-3xl shadow-2xl active:scale-95 transition-all text-sm uppercase tracking-widest mt-8">دخول</button>
        </form>
      </div>
    </div>
  );

  // --- 6. Final Layout Render ---

  if (siteSettings.maintenanceMode && !isAdmin) {
    return (
      <div className="min-h-screen bg-[#0b0f13] flex flex-col items-center justify-center p-12 text-center">
         <Monitor className="w-20 h-20 text-yellow-500 mb-6 animate-pulse" />
         <h1 className="text-2xl font-black mb-4">وضع الصيانة</h1>
         <p className="text-gray-500 text-xs font-bold leading-relaxed">نحدث المتجر لنخدمك بشكل أفضل. سنعود قريباً!</p>
         <button onClick={() => setCurrentView('login')} className="mt-8 text-[10px] font-black text-gray-800 hover:text-white transition-colors">دخول المسؤول</button>
      </div>
    );
  }

  if (currentView === 'admin-dashboard' && isAdmin) return <AdminDashboard />;

  return (
    <div className="min-h-screen relative max-w-md mx-auto border-x border-gray-800 bg-[#0b0f13] shadow-[0_0_100px_rgba(0,0,0,0.5)]">
      {/* Notifications */}
      <div className="fixed top-24 inset-x-0 z-[3000] flex flex-col items-center gap-3 px-6 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`pointer-events-auto flex items-center gap-4 p-4 rounded-3xl border backdrop-blur-3xl shadow-2xl animate-in slide-in-from-top-10 duration-500 w-full max-w-xs ${n.type === 'success' ? 'bg-green-600/20 border-green-500/30 text-green-400' : 'bg-red-600/20 border-red-500/30 text-red-400'}`}>
            {n.type === 'success' ? <CheckCircle className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}
            <div className="flex-1"><h4 className="text-[10px] font-black uppercase">{n.title}</h4><p className="text-[9px] font-bold opacity-80">{n.message}</p></div>
          </div>
        ))}
      </div>

      {currentView === 'login' ? renderLogin() : (
        <>
          <header className="sticky top-0 z-50 bg-[#0b0f13]/90 backdrop-blur-3xl border-b border-gray-800/50 p-4 flex justify-between items-center shadow-2xl">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentView('home')}>
              <div style={{backgroundColor: siteSettings.primaryColor}} className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-xl transition-all group-hover:rotate-12"><span className="text-white font-black italic text-xl">{siteSettings.logoLetter}</span></div>
              <h1 className="text-lg font-black tracking-tighter uppercase">{siteSettings.siteName}</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#161b22] px-5 py-2.5 rounded-2xl text-[10px] flex items-center gap-3 border border-gray-800">
                <span className="font-black text-purple-500">$ {currentUser?.balance.toFixed(2)}</span>
                <Plus className="w-3.5 h-3.5 text-white" />
              </div>
              <button onClick={() => setIsSidebarOpen(true)} className="p-2.5 bg-[#161b22] rounded-2xl border border-gray-800"><Menu className="h-5 w-5 text-gray-300" /></button>
            </div>
          </header>

          <main className="min-h-screen pb-32 pt-4">
            {currentView === 'home' && renderHome()}
            {currentView === 'products-list' && (
               <div className="p-4 grid grid-cols-2 gap-4 animate-in fade-in duration-500">
                  {products.map(p => (
                    <div key={p.id} onClick={() => setSelectedProduct(p)} className="bg-[#161b22] border border-gray-800 rounded-[32px] overflow-hidden group shadow-xl">
                       <img src={p.image} className="w-full aspect-square object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                       <div className="p-5 text-center">
                          <h4 className="text-[10px] font-black mb-1">{p.name}</h4>
                          <p className="text-lg font-black text-purple-500">${p.price}</p>
                       </div>
                    </div>
                  ))}
               </div>
            )}
            {currentView === 'wallet' && (
              <div className="p-6 animate-in slide-in-from-bottom duration-500">
                 <h2 className="text-sm font-black mb-8 border-r-4 border-purple-600 pr-2 uppercase tracking-tighter">محفظتي المالية</h2>
                 <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-10 rounded-[44px] text-center shadow-2xl relative overflow-hidden">
                    <p className="text-[10px] font-black text-white/60 mb-2 uppercase tracking-widest">الرصيد المتاح</p>
                    <h3 className="text-5xl font-black text-white">${currentUser?.balance.toFixed(2)}</h3>
                    <button className="mt-10 bg-black text-white px-10 py-4 rounded-2xl text-[11px] font-black shadow-xl active:scale-95 transition-all">شحن الرصيد</button>
                 </div>
              </div>
            )}
          </main>

          {/* User Sidebar */}
          {isSidebarOpen && (
            <div className="fixed inset-0 z-[4000] flex">
              <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setIsSidebarOpen(false)} />
              <div className="relative w-[280px] h-full bg-[#0b0f13] border-l border-gray-800 p-8 flex flex-col animate-in slide-in-from-right duration-500">
                <div className="text-center mb-10">
                   <div className="w-20 h-20 bg-purple-600/10 rounded-[32px] mx-auto mb-5 flex items-center justify-center border border-purple-500/30 shadow-2xl"><User className="w-10 h-10 text-purple-500" /></div>
                   <h3 className="text-sm font-black text-white">{currentUser?.name}</h3>
                   <div className="mt-2 bg-purple-600/10 text-purple-400 px-4 py-1.5 rounded-full text-[9px] font-black border border-purple-500/20 inline-block uppercase tracking-widest italic">عضو ذهبي</div>
                </div>
                <nav className="space-y-1 flex-1">
                  {[
                    { id: 'home', label: 'الرئيسية', icon: Home },
                    { id: 'wallet', label: 'محفظتي', icon: Wallet },
                    { id: 'orders', label: 'طلباتي', icon: ShoppingBag },
                    isAdmin ? { id: 'admin-dashboard', label: 'لوحة الإدارة ⚡', icon: Shield, color: 'text-purple-500' } : null
                  ].filter(Boolean).map((t: any) => (
                    <button key={t.id} onClick={() => { setCurrentView(t.id); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-4 p-4 rounded-2xl text-[11px] font-black transition-all ${currentView === t.id ? 'bg-purple-600 text-white shadow-xl' : `text-gray-500 hover:text-white ${t.color || ''}`}`}>
                      <t.icon className="w-5 h-5" /> <span>{t.label}</span>
                    </button>
                  ))}
                </nav>
                <button onClick={() => { setCurrentUser(null); setIsAdmin(false); setCurrentView('login'); setIsSidebarOpen(false); }} className="p-4 text-red-500 text-[11px] font-black flex items-center gap-4 hover:bg-red-500/5 rounded-2xl transition-all mt-auto"><LogOut className="w-5 h-5" /> خروج</button>
              </div>
            </div>
          )}

          {/* Persistent Nav */}
          <nav className="fixed bottom-0 inset-x-0 h-24 bg-[#0b0f13]/90 backdrop-blur-3xl z-[50] flex items-center justify-around border-t border-gray-800/50 max-w-md mx-auto rounded-t-[44px] shadow-2xl">
            <button onClick={() => setCurrentView('home')} className={`p-5 transition-all duration-300 ${currentView === 'home' ? 'text-purple-500 scale-125' : 'text-gray-600'}`}><Home className="w-6 h-6" /></button>
            <button onClick={() => setCurrentView('products-list')} className={`p-5 transition-all duration-300 ${currentView === 'products-list' ? 'text-purple-500 scale-125' : 'text-gray-600'}`}><Package className="w-6 h-6" /></button>
            <div style={{backgroundColor: siteSettings.primaryColor}} className="p-5 rounded-[28px] -translate-y-12 shadow-2xl shadow-purple-600/40 border-4 border-[#0b0f13] cursor-pointer" onClick={() => setCurrentView('recharge')}>
               <Plus className="w-8 h-8 text-white" />
            </div>
            <button onClick={() => setCurrentView('wallet')} className={`p-5 transition-all duration-300 ${currentView === 'wallet' ? 'text-purple-500 scale-125' : 'text-gray-600'}`}><Wallet className="w-6 h-6" /></button>
            <button onClick={() => setIsSidebarOpen(true)} className="p-5 text-gray-600"><Menu className="w-6 h-6" /></button>
          </nav>
        </>
      )}

      {selectedProduct && renderProductDetail(selectedProduct)}
      <GeminiChat />
    </div>
  );
};

export default App;
