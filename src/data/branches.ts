import type { Branch } from '../types';

export const BRANCHES: Branch[] = [
  {
    id: 'souq-albaraha',
    mapVerified: true,
    mapUrl: 'https://maps.app.goo.gl/Pehb1cTqVenRSPtT6',
    ar: {
      name: 'سوق البراحة — ديار المحرق',
      address: 'طريق 6447، مجمع 264، مبنى 4381، محل 1359، ديار المحرق، البحرين',
      hours: 'يرجى تأكيد مواعيد العمل اليومية عبر واتساب قبل الزيارة',
    },
    en: {
      name: 'Souq Albaraha — Diyar Al Muharraq',
      address: 'Road 6447, Block 264, Building 4381, Shop 1359, Diyar Al Muharraq, Bahrain',
      hours: 'Please confirm seasonal hours via WhatsApp prior to visiting',
    },
  },
  {
    id: 'marassi-galleria',
    mapVerified: true,
    mapUrl: 'https://maps.app.goo.gl/QJ9tyAR2yaE9j9Ef8',
    ar: {
      name: 'مراسي جاليريا مول',
      address: 'مراسي البحرين، ديار المحرق، مملكة البحرين',
      hours: 'وفق ساعات عمل المجمع التجاري',
    },
    en: {
      name: 'Marassi Galleria Mall',
      address: 'Marassi Al Bahrain, Diyar Al Muharraq, Kingdom of Bahrain',
      hours: 'Standard mall operating hours',
    },
  },
  {
    id: 'the-avenues',
    mapVerified: true,
    mapUrl: 'https://maps.app.goo.gl/CRqagnuxyGVTpdz96',
    ar: {
      name: 'الأفنيوز — البحرين',
      address: 'بوابة 6، مبنى 4660، طريق 346، المنامة، مملكة البحرين',
      hours: 'وفق ساعات عمل المجمع التجاري',
    },
    en: {
      name: 'The Avenues — Bahrain',
      address: 'Gate 6, Building 4660, Road 346, Manama, Kingdom of Bahrain',
      hours: 'Standard mall operating hours',
    },
  },
  {
    id: 'thai-mart',
    mapVerified: false,
    mapUrl: null,
    ar: {
      name: 'السوق التايلندي — ديار المحرق',
      address: 'ديار المحرق، مملكة البحرين (العنوان الدقيق قيد التأكيد)',
      hours: 'وفق ساعات عمل السوق التايلندي',
      verificationNote:
        'ملاحظة تدقيق: العنوان المنشور في صفحة الروابط يشير بالخطأ إلى (3rd St, Umatilla)؛ تم تعليق رابط الخريطة مؤقتاً لحين تأكيد الإحداثيات البحرينية من الإدارة.',
    },
    en: {
      name: 'Thai Mart — Diyar Al Muharraq',
      address: 'Diyar Al Muharraq, Kingdom of Bahrain (exact unit address pending confirmation)',
      hours: 'Standard Thai Mart operating hours',
      verificationNote:
        'Audit notice: The Linktree listing references "3rd St, Umatilla" in error; external map pin is paused pending official Bahrain coordinate confirmation.',
    },
  },
];
