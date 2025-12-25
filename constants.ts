
import { Category, SubCategory } from './types';

export const CATEGORIES: Category[] = [
  // Fixed missing 'order' property for Category type
  { id: 'apps', title: 'قسم التطبيقات', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400', order: 1 },
  // Fixed missing 'order' property for Category type
  { id: 'games', title: 'قسم الالعاب', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400', order: 2 },
  // Fixed missing 'order' property for Category type
  { id: 'telecom', title: 'قسم الاتصالات', image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=400', order: 3 },
  // Fixed missing 'order' property for Category type
  { id: 'money', title: 'حوالات مالية', image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=400', order: 4 },
  // Fixed missing 'order' property for Category type
  { id: 'accs', title: 'قسم والاكسسوارات', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400', order: 5 },
  // Fixed missing 'order' property for Category type
  { id: 'accounts', title: 'حسابات مفعلة', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=400', order: 6 }
];

export const SUB_CATEGORIES: SubCategory[] = [
  { id: 's1', title: 'شركة تواصل', subtitle: 'ملحوق معتمد جوكر', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=200' },
  { id: 's2', title: 'المتحدة', subtitle: 'سريع', image: 'https://images.unsplash.com/photo-1556742049-02e4d2627e21?q=80&w=200' },
  { id: 's3', title: 'مرسال', subtitle: 'تطوير', image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e10?q=80&w=200' },
  { id: 's4', title: 'فودافون كاش', subtitle: 'العملة المصرية', image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=200' },
  { id: 's5', title: 'محفظة بايننس', subtitle: 'USDT', image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=200' },
  { id: 's6', title: 'Whish Money', subtitle: 'محفظة لبنان', image: 'https://images.unsplash.com/photo-1518186239717-2e9b1367444d?q=80&w=200' }
];
