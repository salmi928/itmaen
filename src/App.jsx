import { useState, useEffect } from 'react';
import {
  LayoutDashboard, FileText, AlertTriangle, Grid3x3, BarChart3,
  Bell, Search, Plus, ChevronLeft, ChevronRight, Shield, Award, Clock,
  CheckCircle2, AlertCircle, Activity, Eye,
  HardHat, ClipboardCheck, Leaf, Heart, Scale, Package,
  X, Save, MapPin, Calendar, User, GraduationCap, Workflow,
  BookOpen, Users, TrendingUp, ArrowUpRight, FileCheck,
  ShieldCheck, AlertOctagon, Zap, GitBranch, ChevronDown, ChevronUp,
  CircleDot, Layers, Award as AwardIcon, Building2, Briefcase,
  ChevronsRight, Trash2, Copy, Play, Pause, MoreVertical, Filter,
  Mail, Phone, MessageSquare, ArrowRight, RefreshCw, FileWarning,
  TrendingDown, Target, Activity as ActivityIcon, Cog
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
  RadialBarChart, RadialBar, Legend
} from 'recharts';

// ============ BRAND CONSTANTS ============
const C = {
  navy:    '#0F2042',
  navyDk:  '#08213D',
  navy2:   '#1A3055',
  amber:   '#D89B3F',
  amberLt: '#E8B765',
  amberBg: '#FBE8CC',
  sage:    '#5B8E7D',
  sageLt:  '#A8C5BB',
  cream:   '#FAF7F2',
  paper:   '#FFFFFF',
  ink:     '#1F2937',
  muted:   '#6B7280',
  mutedLt: '#9CA3AF',
  rule:    '#E5E7EB',
  ruleLt:  '#F3F4F6',
  green:   '#10B981',
  greenBg: '#D1FAE5',
  red:     '#EF4444',
  redBg:   '#FEE2E2',
  amberAlert: '#F59E0B',
  amberAlertBg: '#FEF3C7',
  blue:    '#3B82F6',
  blueBg:  '#DBEAFE',
  purple:  '#8B5CF6',
  purpleBg: '#EDE9FE',
};
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

// ============ SEED DATA - EXISTING ============
const SEED_PERMITS = [
  { id: 'PTW-2026-047', type: 'hot_work', typeLabel: 'عمل ساخن', location: 'محطة المعالجة - منطقة 3', project: 'PDO يبال', contractor: 'الشركة المتقدمة للخدمات', requestedBy: 'احمد البلوشي', startDate: '2026-05-28', endDate: '2026-05-30', status: 'active', riskLevel: 'عالي', description: 'عمليات لحام لاصلاح خط الانابيب الرئيسي' },
  { id: 'PTW-2026-046', type: 'confined_space', typeLabel: 'حيز محصور', location: 'صهريج التخزين T-204', project: 'OQ صحار', contractor: 'مقاولات الخليج', requestedBy: 'سالم الكندي', startDate: '2026-05-28', endDate: '2026-05-28', status: 'active', riskLevel: 'عالي', description: 'تفتيش وتنظيف الصهريج الداخلي' },
  { id: 'PTW-2026-045', type: 'excavation', typeLabel: 'حفر وردم', location: 'شارع السيب - K12', project: 'بلدية مسقط', contractor: 'البناء المتين', requestedBy: 'يوسف المعمري', startDate: '2026-05-27', endDate: '2026-05-31', status: 'pending', riskLevel: 'متوسط', description: 'حفر لمد كابلات الالياف الضوئية' },
  { id: 'PTW-2026-044', type: 'heights', typeLabel: 'عمل على ارتفاع', location: 'مبنى الادارة - السطح', project: 'OQ صحار', contractor: 'مقاولات الخليج', requestedBy: 'خالد الزدجالي', startDate: '2026-05-26', endDate: '2026-05-26', status: 'active', riskLevel: 'متوسط', description: 'صيانة وحدات التبريد على السطح' },
  { id: 'PTW-2026-043', type: 'electrical', typeLabel: 'كهربائي', location: 'لوحة التوزيع الرئيسية', project: 'PDO يبال', contractor: 'الشركة المتقدمة للخدمات', requestedBy: 'احمد البلوشي', startDate: '2026-05-25', endDate: '2026-05-25', status: 'closed', riskLevel: 'عالي', description: 'استبدال قواطع الدوائر الكهربائية' },
  { id: 'PTW-2026-042', type: 'hot_work', typeLabel: 'عمل ساخن', location: 'ورشة الصيانة', project: 'Asyad صلالة', contractor: 'الخدمات المتكاملة', requestedBy: 'ناصر الحبسي', startDate: '2026-05-24', endDate: '2026-05-24', status: 'expired', riskLevel: 'متوسط', description: 'لحام قطع الغيار' },
];

const SEED_INCIDENTS = [
  { id: 'INC-2026-018', type: 'near_miss', typeLabel: 'حادث وشيك', severity: 'medium', severityLabel: 'متوسط', location: 'محطة الضخ - منطقة 2', reportedBy: 'محمد الراشدي', date: '2026-05-27', status: 'investigating', statusLabel: 'قيد التحقيق', description: 'سقوط اداة من ارتفاع 3 متر بدون اصابات' },
  { id: 'INC-2026-017', type: 'first_aid', typeLabel: 'اسعاف اولي', severity: 'low', severityLabel: 'منخفض', location: 'ورشة الصيانة', reportedBy: 'احمد البلوشي', date: '2026-05-26', status: 'closed', statusLabel: 'مغلق', description: 'جرح بسيط في الاصبع اثناء استخدام السكين' },
  { id: 'INC-2026-016', type: 'property_damage', typeLabel: 'ضرر ممتلكات', severity: 'medium', severityLabel: 'متوسط', location: 'موقف السيارات', reportedBy: 'فاطمة الحسني', date: '2026-05-25', status: 'closed', statusLabel: 'مغلق', description: 'احتكاك خفيف بين شاحنتين اثناء المناورة' },
  { id: 'INC-2026-015', type: 'near_miss', typeLabel: 'حادث وشيك', severity: 'high', severityLabel: 'عالي', location: 'منطقة التحميل', reportedBy: 'سالم الكندي', date: '2026-05-22', status: 'open', statusLabel: 'مفتوح', description: 'كاد رافعة شوكية ان تصطدم بعامل، تم ايقاف العمل' },
  { id: 'INC-2026-014', type: 'environmental', typeLabel: 'بيئي', severity: 'low', severityLabel: 'منخفض', location: 'منطقة التخزين', reportedBy: 'يوسف المعمري', date: '2026-05-20', status: 'closed', statusLabel: 'مغلق', description: 'تسرب زيت طفيف من حاوية - تم احتواؤه فورا' },
];

const COMPLIANCE_DATA = [
  { module: 'تصاريح العمل', score: 94, status: 'green', items: 47 },
  { module: 'ادارة الحوادث', score: 88, status: 'green', items: 18 },
  { module: 'معدات الوقاية', score: 76, status: 'amber', items: 142 },
  { module: 'تحليل المخاطر', score: 82, status: 'amber', items: 35 },
  { module: 'الامتثال البيئي', score: 91, status: 'green', items: 12 },
  { module: 'ادارة التدقيق', score: 68, status: 'red', items: 8 },
];

const TREND_DATA = [
  { month: 'يناير', incidents: 3, nearMiss: 8, permits: 35 },
  { month: 'فبراير', incidents: 2, nearMiss: 12, permits: 41 },
  { month: 'مارس', incidents: 4, nearMiss: 9, permits: 38 },
  { month: 'ابريل', incidents: 1, nearMiss: 14, permits: 44 },
  { month: 'مايو', incidents: 2, nearMiss: 11, permits: 47 },
];

const MODULES = [
  { category: 'الصحة والسلامة', color: C.red, icon: Heart, items: ['تصاريح العمل', 'ادارة الحوادث', 'الاصابات والمطالبات', 'المخاطر والاخطار', 'معدات الوقاية', 'تحليل سلامة الوظيفة', 'تنبيهات السلامة', 'اجتماعات السلامة', 'Take 5', 'فحوصات المخدرات'], activeCount: 8 },
  { category: 'البيئة والاستدامة', color: C.green, icon: Leaf, items: ['الامتثال البيئي', 'تقارير الاستدامة', 'تتبع الانبعاثات', 'ادارة النفايات', 'جودة الهواء والمياه', 'ادارة المواد الخطرة'], activeCount: 4 },
  { category: 'المخاطر والامتثال', color: C.navy, icon: Scale, items: ['ادارة المخاطر', 'ادارة التدقيق', 'الاجراءات التصحيحية', 'ادارة الوثائق', 'ادارة الشهادات', 'ادارة الالتزامات', 'ادارة التغيير', 'ادارة الاصول'], activeCount: 7 },
  { category: 'الجودة والموردون', color: C.sage, icon: ClipboardCheck, items: ['ادارة الجودة', 'ادارة الموردين', 'ادارة المقاولين', 'عدم المطابقة (NCR)', 'سلسلة المسؤولية', 'ادارة المخزون'], activeCount: 5 },
  { category: 'العمليات الميدانية', color: C.amber, icon: HardHat, items: ['قوائم التفتيش', 'ادارة الملاحظات', 'ادارة الاسطول', 'ادارة المشاريع', 'يومية الموقع', 'تعويضات العمال', 'العمل عن بعد'], activeCount: 6 },
  { category: 'وحدات مخصصة', color: '#7E22CE', icon: Package, items: ['Build Your Own', 'تكامل ERP', 'تخصيص سير العمل', 'قوالب تقارير مخصصة'], activeCount: 2 },
];

// ============ NEW SEED DATA ============

// HSE-MS Manual structure (from the uploaded document)
const HSE_MS_SECTIONS = [
  { id: 0, num: '0', titleAr: 'ضبط الوثيقة والاعتماد', titleEn: 'Document Control & Approval', icon: FileCheck },
  { id: 1, num: '1', titleAr: 'المجال والتطبيق', titleEn: 'Scope and Application', icon: Target },
  { id: 2, num: '2', titleAr: 'المراجع المعيارية', titleEn: 'Normative References', icon: BookOpen },
  { id: 3, num: '3', titleAr: 'المصطلحات والتعريفات', titleEn: 'Terms and Definitions', icon: Layers },
  { id: 4, num: '4', titleAr: 'سياق المنظمة', titleEn: 'Context of the Organization', icon: Building2 },
  { id: 5, num: '5', titleAr: 'القيادة ومشاركة العاملين', titleEn: 'Leadership and Worker Participation', icon: Users },
  { id: 6, num: '6', titleAr: 'التخطيط', titleEn: 'Planning', icon: Target },
  { id: 7, num: '7', titleAr: 'الدعم', titleEn: 'Support', icon: Briefcase },
  { id: 8, num: '8', titleAr: 'التشغيل', titleEn: 'Operation', icon: Activity },
  { id: 9, num: '9', titleAr: 'تقييم الاداء', titleEn: 'Performance Evaluation', icon: TrendingUp },
  { id: 10, num: '10', titleAr: 'التحسين', titleEn: 'Improvement', icon: RefreshCw },
];

const STAFF_DATA = [
  { id: 'EMP-001', name: 'احمد البلوشي', role: 'مدير HSE', department: 'السلامة', joinDate: '2023-03-15', initials: 'أب', color: C.navy,
    trainings: [
      { id: 'TR-001', name: 'NEBOSH IGC', category: 'مهنية', expiryDate: '2027-08-15', daysLeft: 825, status: 'valid' },
      { id: 'TR-002', name: 'مصدر تصاريح معتمد', category: 'وظيفية', expiryDate: '2026-06-10', daysLeft: 13, status: 'expiring' },
      { id: 'TR-003', name: 'ISO 45001 - Lead Auditor', category: 'مهنية', expiryDate: '2026-12-20', daysLeft: 206, status: 'valid' },
      { id: 'TR-004', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2026-05-10', daysLeft: -18, status: 'expired' },
    ]
  },
  { id: 'EMP-002', name: 'سالم الكندي', role: 'مشرف موقع', department: 'العمليات', joinDate: '2022-08-20', initials: 'سك', color: C.sage,
    trainings: [
      { id: 'TR-005', name: 'مصدر تصاريح معتمد', category: 'وظيفية', expiryDate: '2027-01-15', daysLeft: 232, status: 'valid' },
      { id: 'TR-006', name: 'فاحص غاز معتمد', category: 'وظيفية', expiryDate: '2026-07-22', daysLeft: 55, status: 'expiring' },
      { id: 'TR-007', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2027-03-08', daysLeft: 284, status: 'valid' },
      { id: 'TR-008', name: 'H2S Awareness', category: 'تخصصية', expiryDate: '2026-09-12', daysLeft: 107, status: 'valid' },
    ]
  },
  { id: 'EMP-003', name: 'محمد الراشدي', role: 'مهندس سلامة', department: 'السلامة', joinDate: '2024-01-10', initials: 'مر', color: C.amber,
    trainings: [
      { id: 'TR-009', name: 'NEBOSH IGC', category: 'مهنية', expiryDate: '2027-05-20', daysLeft: 736, status: 'valid' },
      { id: 'TR-010', name: 'مصدر تصاريح معتمد', category: 'وظيفية', expiryDate: '2026-06-25', daysLeft: 28, status: 'expiring' },
      { id: 'TR-011', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2026-11-15', daysLeft: 171, status: 'valid' },
    ]
  },
  { id: 'EMP-004', name: 'يوسف المعمري', role: 'فني سلامة', department: 'العمليات', joinDate: '2023-06-01', initials: 'يم', color: C.purple,
    trainings: [
      { id: 'TR-012', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2026-04-30', daysLeft: -28, status: 'expired' },
      { id: 'TR-013', name: 'مكافحة الحريق', category: 'اساسية', expiryDate: '2026-08-15', daysLeft: 79, status: 'valid' },
      { id: 'TR-014', name: 'العمل على ارتفاع', category: 'وظيفية', expiryDate: '2026-06-18', daysLeft: 21, status: 'expiring' },
    ]
  },
  { id: 'EMP-005', name: 'خالد الزدجالي', role: 'مراقب اماكن محصورة', department: 'العمليات', joinDate: '2021-04-12', initials: 'خز', color: C.red,
    trainings: [
      { id: 'TR-015', name: 'دخول الاماكن المحصورة', category: 'وظيفية', expiryDate: '2027-02-10', daysLeft: 258, status: 'valid' },
      { id: 'TR-016', name: 'فاحص غاز معتمد', category: 'وظيفية', expiryDate: '2026-09-05', daysLeft: 100, status: 'valid' },
      { id: 'TR-017', name: 'الانقاذ في الاماكن المحصورة', category: 'تخصصية', expiryDate: '2026-06-15', daysLeft: 18, status: 'expiring' },
      { id: 'TR-018', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2027-04-20', daysLeft: 327, status: 'valid' },
    ]
  },
  { id: 'EMP-006', name: 'فاطمة الحسني', role: 'منسقة HSE', department: 'السلامة', joinDate: '2024-09-15', initials: 'فح', color: C.blue,
    trainings: [
      { id: 'TR-019', name: 'IOSH Managing Safely', category: 'مهنية', expiryDate: '2027-09-15', daysLeft: 856, status: 'valid' },
      { id: 'TR-020', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2026-11-30', daysLeft: 186, status: 'valid' },
      { id: 'TR-021', name: 'التحقيق في الحوادث', category: 'وظيفية', expiryDate: '2026-12-10', daysLeft: 196, status: 'valid' },
    ]
  },
  { id: 'EMP-007', name: 'ناصر الحبسي', role: 'مشغل رافعة', department: 'العمليات', joinDate: '2020-11-08', initials: 'نح', color: C.amberAlert,
    trainings: [
      { id: 'TR-022', name: 'تشغيل الرافعات', category: 'وظيفية', expiryDate: '2027-11-08', daysLeft: 910, status: 'valid' },
      { id: 'TR-023', name: 'تخطيط الرفع', category: 'تخصصية', expiryDate: '2026-08-22', daysLeft: 86, status: 'valid' },
      { id: 'TR-024', name: 'الاسعافات الاولية', category: 'اساسية', expiryDate: '2026-06-30', daysLeft: 33, status: 'expiring' },
    ]
  },
];

const SEED_INTERVENTIONS = [
  { id: 'INT-2026-012', type: 'stop_work', typeLabel: 'ايقاف عمل', severity: 'high', location: 'محطة الضخ - منطقة 2', reportedBy: 'سالم الكندي', responsible: 'مدير الموقع', date: '2026-05-28', daysOpen: 2,
    description: 'عمال يعملون في حيز محصور بدون فحص غاز ساري ومراقب معتمد',
    immediateAction: 'تم ايقاف العمل فورا واخلاء المنطقة',
    rootCause: 'نقص في الاشراف وعدم اتباع اجراء تصريح الحيز المحصور',
    status: 'escalated', escalationLevel: 2,
    escalationChain: [
      { level: 1, role: 'مشرف القسم', name: 'سالم الكندي', date: '2026-05-28 09:30', action: 'تم الابلاغ والتوثيق', status: 'completed' },
      { level: 2, role: 'مدير الموقع', name: 'احمد البلوشي', date: '2026-05-30 10:15', action: 'لم يغلق خلال 48 ساعة - تصعيد تلقائي', status: 'active' },
      { level: 3, role: 'مدير العمليات', name: '(في انتظار التصعيد)', date: '2026-05-31', action: 'سيتم التصعيد اذا لم يغلق خلال 24 ساعة', status: 'pending' },
    ]
  },
  { id: 'INT-2026-011', type: 'observation', typeLabel: 'ملاحظة سلامة', severity: 'medium', location: 'ورشة الصيانة', reportedBy: 'محمد الراشدي', responsible: 'مشرف الورشة', date: '2026-05-27', daysOpen: 3,
    description: 'تخزين اسطوانات الغاز بشكل غير صحيح - بدون ربط او تهوية كافية',
    immediateAction: 'تم نقل الاسطوانات الى المخزن الصحيح',
    rootCause: 'عدم وضوح الاجراءات لدى العمال الجدد',
    status: 'in_progress', escalationLevel: 1,
    escalationChain: [
      { level: 1, role: 'مشرف الورشة', name: 'محمد الراشدي', date: '2026-05-27 14:20', action: 'تم الابلاغ، اجراءات تصحيحية قيد التنفيذ', status: 'active' },
    ]
  },
  { id: 'INT-2026-010', type: 'unsafe_act', typeLabel: 'تصرف غير آمن', severity: 'high', location: 'موقع الانشاء A', reportedBy: 'يوسف المعمري', responsible: 'مدير المشروع', date: '2026-05-26', daysOpen: 4,
    description: 'عامل يعمل على ارتفاع 4 امتار بدون حزام امان كامل',
    immediateAction: 'تم انزال العامل وتزويده بالمعدات اللازمة',
    rootCause: 'نقص في توفر المعدات + ضعف الاشراف',
    status: 'escalated', escalationLevel: 3,
    escalationChain: [
      { level: 1, role: 'مشرف الموقع', name: 'يوسف المعمري', date: '2026-05-26 11:00', action: 'الابلاغ والتوثيق', status: 'completed' },
      { level: 2, role: 'مدير المشروع', name: 'سالم الكندي', date: '2026-05-28 09:00', action: 'تم تكرار التصرف - تصعيد', status: 'completed' },
      { level: 3, role: 'مدير العمليات', name: 'احمد البلوشي', date: '2026-05-30 08:00', action: 'مراجعة المقاول واتخاذ اجراء تصحيحي', status: 'active' },
    ]
  },
  { id: 'INT-2026-009', type: 'good_practice', typeLabel: 'ممارسة جيدة', severity: 'low', location: 'مختبر التحاليل', reportedBy: 'فاطمة الحسني', responsible: 'مدير المختبر', date: '2026-05-25', daysOpen: 5,
    description: 'تطبيق متميز لاجراءات السلامة الكيميائية - فريق المختبر',
    immediateAction: 'تم تكريم الفريق وتوثيق الممارسة كنموذج',
    rootCause: 'ثقافة سلامة قوية بفضل التدريب المنتظم',
    status: 'closed', escalationLevel: 0,
    escalationChain: [
      { level: 1, role: 'مدير المختبر', name: 'فاطمة الحسني', date: '2026-05-25 16:00', action: 'تم التوثيق والمشاركة كدرس مستفاد', status: 'completed' },
    ]
  },
  { id: 'INT-2026-008', type: 'inspection_finding', typeLabel: 'نتيجة تفتيش', severity: 'medium', location: 'مستودع المواد الخطرة', reportedBy: 'احمد البلوشي', responsible: 'امين المستودع', date: '2026-05-24', daysOpen: 6,
    description: 'بطاقات MSDS بعض المواد منتهية ولم تحدث - 7 مواد',
    immediateAction: 'تم تحديث 4 منها، البقية قيد الطلب',
    rootCause: 'لا يوجد جدول مراجعة دورية',
    status: 'in_progress', escalationLevel: 1,
    escalationChain: [
      { level: 1, role: 'امين المستودع', name: 'احمد البلوشي', date: '2026-05-24 10:00', action: 'تحديث 4 من 7 بطاقات، البقية قيد الطلب', status: 'active' },
    ]
  },
];

const SEED_WORKFLOWS = [
  {
    id: 'WF-001', name: 'سير عمل اعتماد تصريح ساخن', category: 'permits', active: true,
    description: 'العملية القياسية لاعتماد تصاريح العمل الساخن مع تحليل سلامة الوظيفة',
    trigger: 'طلب تصريح من النوع: عمل ساخن',
    escalation: { hours: 24, escalateTo: 'مدير العمليات' },
    steps: [
      { id: 1, type: 'form', label: 'طلب التصريح', actor: 'العامل / المشرف', icon: 'FileText' },
      { id: 2, type: 'review', label: 'فحص ميداني', actor: 'مهندس السلامة', icon: 'Eye' },
      { id: 3, type: 'jsa', label: 'تحليل سلامة الوظيفة', actor: 'مهندس السلامة', icon: 'ClipboardCheck' },
      { id: 4, type: 'approval', label: 'اعتماد مصدر التصريح', actor: 'مصدر التصريح المعتمد', icon: 'CheckCircle2' },
      { id: 5, type: 'execution', label: 'تنفيذ العمل', actor: 'فريق العمل', icon: 'HardHat' },
      { id: 6, type: 'closure', label: 'اغلاق التصريح', actor: 'مصدر التصريح', icon: 'Shield' },
    ]
  },
  {
    id: 'WF-002', name: 'سير عمل التحقيق في الحوادث', category: 'incidents', active: true,
    description: 'مسار التحقيق الكامل من الابلاغ الى اغلاق الاجراءات التصحيحية',
    trigger: 'تسجيل حادث جديد',
    escalation: { hours: 48, escalateTo: 'مدير HSE' },
    steps: [
      { id: 1, type: 'form', label: 'ابلاغ الحادث', actor: 'الشاهد / المصاب', icon: 'AlertTriangle' },
      { id: 2, type: 'review', label: 'تأمين الموقع وجمع الادلة', actor: 'مشرف الموقع', icon: 'Shield' },
      { id: 3, type: 'classification', label: 'تصنيف الشدة', actor: 'مهندس السلامة', icon: 'Layers' },
      { id: 4, type: 'investigation', label: 'التحقيق وتحليل السبب الجذري', actor: 'فريق التحقيق', icon: 'Search' },
      { id: 5, type: 'corrective', label: 'الاجراءات التصحيحية', actor: 'مدير العمليات', icon: 'RefreshCw' },
      { id: 6, type: 'verification', label: 'التحقق من الفعالية', actor: 'مدير HSE', icon: 'CheckCircle2' },
      { id: 7, type: 'lesson', label: 'مشاركة الدروس المستفادة', actor: 'مدير HSE', icon: 'BookOpen' },
    ]
  },
  {
    id: 'WF-003', name: 'سير عمل التدخل والتصعيد', category: 'interventions', active: true,
    description: 'مسار التدخلات الميدانية مع التصعيد التلقائي عند عدم الاغلاق',
    trigger: 'تسجيل تدخل HSE',
    escalation: { hours: 24, escalateTo: 'مشرف القسم' },
    steps: [
      { id: 1, type: 'form', label: 'تسجيل التدخل', actor: 'الملاحظ', icon: 'AlertOctagon' },
      { id: 2, type: 'immediate', label: 'الاجراء الفوري', actor: 'المسؤول الميداني', icon: 'Zap' },
      { id: 3, type: 'review', label: 'مراجعة السبب الجذري', actor: 'مهندس السلامة', icon: 'Search' },
      { id: 4, type: 'action', label: 'تنفيذ الاجراء التصحيحي', actor: 'القسم المعني', icon: 'CheckCircle2' },
      { id: 5, type: 'closure', label: 'اغلاق التدخل', actor: 'مدير HSE', icon: 'Shield' },
    ]
  },
  {
    id: 'WF-004', name: 'سير عمل تجديد التدريب', category: 'training', active: false,
    description: 'العملية التلقائية لتنبيه وتجديد الشهادات قبل انتهائها',
    trigger: 'شهادة تنتهي خلال 60 يوم',
    escalation: { hours: 168, escalateTo: 'مدير الموارد البشرية' },
    steps: [
      { id: 1, type: 'auto', label: 'تنبيه تلقائي للموظف', actor: 'النظام', icon: 'Bell' },
      { id: 2, type: 'auto', label: 'تنبيه لمدير القسم', actor: 'النظام', icon: 'Mail' },
      { id: 3, type: 'review', label: 'حجز دورة تدريبية', actor: 'مدير القسم', icon: 'Calendar' },
      { id: 4, type: 'execution', label: 'حضور التدريب', actor: 'الموظف', icon: 'GraduationCap' },
      { id: 5, type: 'verification', label: 'تحديث الشهادة في النظام', actor: 'الموارد البشرية', icon: 'CheckCircle2' },
    ]
  },
  {
    id: 'WF-005', name: 'سير عمل ادارة التغيير (MOC)', category: 'change', active: true,
    description: 'تقييم واعتماد التغييرات على المعدات والاجراءات والتنظيم',
    trigger: 'طلب تغيير دائم او مؤقت',
    escalation: { hours: 72, escalateTo: 'مدير العمليات' },
    steps: [
      { id: 1, type: 'form', label: 'طلب التغيير', actor: 'المسؤول المقترح', icon: 'FileText' },
      { id: 2, type: 'review', label: 'تقييم اثر HSE', actor: 'مهندس السلامة', icon: 'AlertTriangle' },
      { id: 3, type: 'approval', label: 'اعتماد لجنة التغيير', actor: 'لجنة MOC', icon: 'Users' },
      { id: 4, type: 'execution', label: 'تنفيذ التغيير', actor: 'القسم المعني', icon: 'Workflow' },
      { id: 5, type: 'verification', label: 'التحقق ما بعد التنفيذ', actor: 'مهندس السلامة', icon: 'CheckCircle2' },
    ]
  },
];

// HSE-MS specific data
const HSE_POLICY_AR = `نلتزم بادارة جميع عملياتنا بطريقة تحمي الانسان والبيئة. وسنعمل على: ازالة المخاطر وتقليل مخاطر HSE؛ توفير انظمة عمل آمنة وكوادر كفؤة وموارد كافية؛ الامتثال لجميع المتطلبات القانونية وغيرها؛ منع التلوث وتقليل الاثر البيئي؛ التشاور مع العاملين واشراكهم؛ التحقيق في جميع الحوادث والتعلم منها؛ والتحسين المستمر لاداء HSE. ولكل شخص الصلاحية والواجب في ايقاف اي عمل غير آمن.`;

const HSE_POLICY_EN = `We are committed to conducting all operations in a manner that protects people and the environment. We will: eliminate hazards and reduce HSE risks; provide safe systems of work, competent people and adequate resources; comply with all legal and other requirements; prevent pollution and minimize our environmental footprint; consult and involve our workers; investigate all incidents and learn from them; and continually improve our HSE performance. Every person has the authority and duty to stop any unsafe work.`;

const RACI_ROLES = [
  { role: 'المدير العام', responsibility: 'المساءلة الشاملة وتوفير الموارد', responsibilityEn: 'Overall accountability; provides resources' },
  { role: 'مدير العمليات', responsibility: 'تطبيق نظام HSE في العمليات اليومية', responsibilityEn: 'Implements HSE-MS in operations' },
  { role: 'مدير HSE', responsibility: 'تطوير النظام ومراقبته وتحسينه', responsibilityEn: 'Develops, maintains & monitors HSE-MS' },
  { role: 'المشرفون', responsibility: 'تطبيق HSE اليومي وتصاريح العمل والمحادثات اليومية', responsibilityEn: 'Daily HSE on-site, toolbox talks, PTW' },
  { role: 'العاملون', responsibility: 'الالتزام، الابلاغ عن المخاطر، ايقاف العمل غير الآمن', responsibilityEn: 'Follow rules, report hazards, stop unsafe work' },
];

const HIERARCHY_OF_CONTROLS = [
  { level: 1, name: 'الازالة', nameEn: 'Elimination', desc: 'التخلص من الخطر بالكامل', color: C.green, effectiveness: 100 },
  { level: 2, name: 'الاستبدال', nameEn: 'Substitution', desc: 'استخدام بديل اقل خطورة', color: '#34D399', effectiveness: 85 },
  { level: 3, name: 'الضوابط الهندسية', nameEn: 'Engineering Controls', desc: 'العزل والتهوية والتحجيب', color: C.sage, effectiveness: 70 },
  { level: 4, name: 'الضوابط الادارية', nameEn: 'Administrative Controls', desc: 'الاجراءات والتدريب واللافتات', color: C.amber, effectiveness: 50 },
  { level: 5, name: 'معدات الوقاية', nameEn: 'PPE', desc: 'خط الدفاع الاخير', color: C.red, effectiveness: 30 },
];

const DOCUMENT_TIERS = [
  { tier: 1, name: 'سياسة HSE والدليل', items: 2, color: C.navy, icon: BookOpen },
  { tier: 2, name: 'الاجراءات والمعايير', items: 47, color: C.sage, icon: FileText },
  { tier: 3, name: 'تعليمات العمل و JSA و PTW', items: 156, color: C.amber, icon: ClipboardCheck },
  { tier: 4, name: 'السجلات والنماذج', items: 1247, color: C.muted, icon: FileCheck },
];

const MAJOR_HAZARDS = [
  { name: 'فقدان الاحتواء', severity: 'critical' },
  { name: 'الحريق والانفجار', severity: 'critical' },
  { name: 'تسرب H2S السام', severity: 'critical' },
  { name: 'الانفجار البئري', severity: 'critical' },
];

const ENV_ASPECTS = [
  { aspect: 'الانبعاثات والحرق', impact: 'جودة الهواء، الغازات الدفيئة' },
  { aspect: 'انسكابات هيدروكربونية', impact: 'تلوث التربة والمياه' },
  { aspect: 'المياه المنتجة والصرف', impact: 'التأثير على الموارد المائية' },
  { aspect: 'النفايات الصلبة والخطرة', impact: 'تلوث الاراضي' },
  { aspect: 'استهلاك الطاقة والمياه', impact: 'استنزاف الموارد' },
];

// ============ STORAGE HELPERS ============
function loadFromStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    if (item) return JSON.parse(item);
  } catch (e) {}
  return fallback;
}
function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (e) { console.error('Storage error:', e); }
}

// ============ LOGO MARK ============
function LogoMark({ size = 40, lightMode = false }) {
  const lineColor = lightMode ? '#FFFFFF' : C.navy;
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <div className="absolute rounded-full" style={{
        backgroundColor: C.amber,
        width: size * 0.36, height: size * 0.36,
        top: size * 0.10, left: '50%', transform: 'translateX(-50%)'
      }} />
      <div className="absolute" style={{
        backgroundColor: lineColor,
        width: size * 0.78, height: size * 0.05,
        bottom: size * 0.30, left: size * 0.11
      }} />
      <div className="absolute" style={{
        backgroundColor: lineColor,
        width: size * 0.52, height: size * 0.04,
        bottom: size * 0.18, left: size * 0.24
      }} />
    </div>
  );
}

// ============ SIDEBAR (Updated with new modules) ============
function Sidebar({ page, setPage }) {
  const items = [
    { id: 'dashboard',    label: 'لوحة المعلومات',     icon: LayoutDashboard, group: 'main' },
    { id: 'hse-ms',       label: 'نظام ادارة HSE',     icon: BookOpen,        group: 'main', badge: 'NEW' },
    { id: 'permits',      label: 'تصاريح العمل',       icon: FileText,        group: 'ops' },
    { id: 'incidents',    label: 'ادارة الحوادث',      icon: AlertTriangle,   group: 'ops' },
    { id: 'interventions',label: 'التدخلات والتصعيد',  icon: AlertOctagon,    group: 'ops', badge: 'NEW' },
    { id: 'training',     label: 'تدريب الموظفين',     icon: GraduationCap,   group: 'ops', badge: 'NEW' },
    { id: 'workflows',    label: 'منشئ سير العمل',     icon: Workflow,        group: 'config', badge: 'NEW' },
    { id: 'modules',      label: 'الوحدات',             icon: Grid3x3,         group: 'config' },
    { id: 'reports',      label: 'التقارير',            icon: BarChart3,       group: 'config' },
  ];
  return (
    <aside className="w-64 flex flex-col text-white" style={{ backgroundColor: C.navy }}>
      <div className="p-5 border-b" style={{ borderColor: C.navy2 }}>
        <div className="flex items-center gap-3 justify-end">
          <div className="text-right">
            <div className="font-bold text-xl">اطمئن</div>
            <div className="text-xs" style={{ color: C.amberLt, letterSpacing: '0.05em' }}>DESERT COAST</div>
          </div>
          <LogoMark size={42} lightMode />
        </div>
      </div>
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {items.map(item => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button key={item.id} onClick={() => setPage(item.id)}
              className="w-full flex items-center justify-end gap-2 px-3 py-2.5 rounded-lg transition-all"
              style={{
                backgroundColor: active ? 'rgba(216,155,63,0.15)' : 'transparent',
                color: active ? C.amberLt : '#CBD5E1'
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = 'transparent'; }}>
              {item.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                      style={{ fontFamily: MONO, backgroundColor: C.amber, color: 'white' }}>
                  {item.badge}
                </span>
              )}
              <span className="flex-1 text-right text-sm font-medium">{item.label}</span>
              <Icon size={17} />
              {active && <div className="w-1 h-5 rounded-full" style={{ backgroundColor: C.amber }} />}
            </button>
          );
        })}
      </nav>
      <div className="p-3 border-t" style={{ borderColor: C.navy2 }}>
        <div className="text-xs space-y-1" style={{ fontFamily: MONO, color: C.mutedLt }}>
          <div className="flex justify-between"><span>v.0.2</span><span>[ PROTOTYPE ]</span></div>
          <div className="flex justify-between items-center">
            <span style={{ color: C.green }}>● ACTIVE</span>
            <span>DEMO MODE</span>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-end mt-2 pt-2 border-t" style={{ borderColor: C.navy2 }}>
          <div className="text-right">
            <div className="text-sm font-medium">مدير HSE</div>
            <div className="text-xs" style={{ color: C.mutedLt }}>الشركة المتقدمة</div>
          </div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
               style={{ backgroundColor: 'rgba(216,155,63,0.2)', color: C.amberLt }}>م</div>
        </div>
      </div>
    </aside>
  );
}

// ============ TOP BAR ============
function TopBar({ page }) {
  const titles = {
    dashboard: 'لوحة المعلومات',
    'hse-ms': 'نظام ادارة الصحة والسلامة والبيئة',
    permits: 'تصاريح العمل',
    incidents: 'ادارة الحوادث',
    interventions: 'التدخلات والتصعيد',
    training: 'تدريب الموظفين',
    workflows: 'منشئ سير العمل',
    modules: 'الوحدات',
    reports: 'التقارير والتحليلات'
  };
  const subtitles = {
    dashboard: 'نظرة شاملة على اداء HSE',
    'hse-ms': 'الدليل الكامل متوافق مع ISO 45001 و ISO 14001',
    permits: 'ادارة تصاريح العمل عبر المواقع',
    incidents: 'تتبع الحوادث والتحقيقات',
    interventions: 'متابعة التدخلات الميدانية والتصعيد',
    training: 'مصفوفة التدريب والشهادات لكل موظف',
    workflows: 'تصميم وتخصيص مسارات العمل',
    modules: 'الوحدات المتاحة والمفعلة',
    reports: 'تقارير الامتثال والاداء'
  };
  return (
    <header className="bg-white border-b px-6 py-3.5 flex items-center justify-between" style={{ borderColor: C.rule }}>
      <div className="flex items-center gap-4">
        <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, letterSpacing: '0.05em' }}>
          [ v.0.2 / PROTOTYPE ]
        </div>
        <div className="flex items-center gap-2 text-xs" style={{ fontFamily: MONO, color: C.green }}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
          <span style={{ letterSpacing: '0.1em' }}>LIVE</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border" style={{ borderColor: C.rule }}>
          <Search size={13} style={{ color: C.muted }} />
          <input type="text" placeholder="بحث..." className="text-sm w-40 outline-none text-right bg-transparent" dir="rtl" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Bell size={18} style={{ color: C.muted }} />
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center font-bold"
               style={{ backgroundColor: C.red }}>5</div>
        </div>
        <div className="text-right">
          <h1 className="text-lg font-bold leading-tight" style={{ color: C.navy }}>{titles[page]}</h1>
          <p className="text-xs" style={{ color: C.muted }}>{subtitles[page]}</p>
        </div>
      </div>
    </header>
  );
}

// ============ SHARED COMPONENTS ============
function CornerBrackets({ color = C.ink, opacity = 0.3 }) {
  const style = { position: 'absolute', backgroundColor: color, opacity };
  const len = 12, thick = 1.5;
  return (
    <>
      <div style={{ ...style, top: 6, right: 6, width: len, height: thick }} />
      <div style={{ ...style, top: 6, right: 6, width: thick, height: len }} />
      <div style={{ ...style, top: 6, left: 6, width: len, height: thick }} />
      <div style={{ ...style, top: 6, left: 6, width: thick, height: len }} />
      <div style={{ ...style, bottom: 6, right: 6, width: len, height: thick }} />
      <div style={{ ...style, bottom: 6, right: 6, width: thick, height: len }} />
      <div style={{ ...style, bottom: 6, left: 6, width: len, height: thick }} />
      <div style={{ ...style, bottom: 6, left: 6, width: thick, height: len }} />
    </>
  );
}

function MetricTile({ index, label, value, sub, color, statusColor, Icon, trend }) {
  return (
    <div className="bg-white rounded-xl border p-5 relative transition-all hover:shadow-md"
         style={{ borderColor: C.rule }}>
      <CornerBrackets color={C.ink} />
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: MONO, fontSize: 10, color: C.muted, letterSpacing: '0.05em' }}>
            [ {index} ]
          </span>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: statusColor }} />
        </div>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center"
             style={{ backgroundColor: color + '15', color }}>
          <Icon size={18} />
        </div>
      </div>
      <div className="text-right">
        <div className="text-3xl font-bold mb-1" style={{ color: C.navy }}>{value}</div>
        <div className="text-sm font-bold" style={{ color: C.ink }}>{label}</div>
        <div className="text-xs mt-1" style={{ color: C.muted }}>{sub}</div>
      </div>
      {trend && (
        <div className="mt-3 pt-3 border-t flex items-center justify-between" style={{ borderColor: C.ruleLt }}>
          <span className="text-xs" style={{ color: C.muted }}>{trend.label}</span>
          <span className="text-xs font-bold" style={{ color: trend.up ? C.green : C.red }}>
            {trend.up ? '↑' : '↓'} {trend.value}
          </span>
        </div>
      )}
    </div>
  );
}

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      {action}
      <div className="text-right">
        <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, letterSpacing: '0.05em' }}>{eyebrow}</div>
        <h2 className="text-lg font-bold" style={{ color: C.navy }}>{title}</h2>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="text-right">
      <label className="block text-xs font-bold mb-1.5" style={{ color: C.ink }}>{label}</label>
      {children}
    </div>
  );
}

function StatusPill({ label, color, bg }) {
  return (
    <span className="text-xs font-bold px-2.5 py-1 rounded-full inline-block"
          style={{ color, backgroundColor: bg }}>
      {label}
    </span>
  );
}
// ============ ENHANCED DASHBOARD PAGE ============
function DashboardPage({ permits, incidents, interventions }) {
  const activePermits = permits.filter(p => p.status === 'active').length;
  const openIncidents = incidents.filter(i => i.status !== 'closed').length;
  const openInterventions = interventions.filter(i => i.status !== 'closed').length;
  const escalatedInterventions = interventions.filter(i => i.status === 'escalated').length;

  // Calculate training metrics from STAFF_DATA
  const allTrainings = STAFF_DATA.flatMap(s => s.trainings);
  const expiredTrainings = allTrainings.filter(t => t.status === 'expired').length;
  const expiringTrainings = allTrainings.filter(t => t.status === 'expiring').length;
  const validTrainings = allTrainings.filter(t => t.status === 'valid').length;
  const totalTrainings = allTrainings.length;
  const trainingCompliance = Math.round((validTrainings / totalTrainings) * 100);

  const metrics = [
    { index: '01', label: 'تصاريح نشطة', value: activePermits, sub: 'قيد التنفيذ', color: C.amber, statusColor: C.green, Icon: FileText, trend: { label: 'مقارنة الاسبوع الماضي', up: true, value: '12٪' } },
    { index: '02', label: 'حوادث مفتوحة', value: openIncidents, sub: 'تحتاج متابعة', color: C.red, statusColor: C.amberAlert, Icon: AlertTriangle, trend: { label: 'مقارنة الشهر الماضي', up: false, value: '8٪' } },
    { index: '03', label: 'تدخلات نشطة', value: openInterventions, sub: `${escalatedInterventions} في التصعيد`, color: C.purple, statusColor: C.red, Icon: AlertOctagon, trend: { label: 'مقارنة الاسبوع الماضي', up: true, value: '3' } },
    { index: '04', label: 'يوم بدون حادث', value: '42', sub: 'سجل ايجابي', color: C.sage, statusColor: C.green, Icon: Award, trend: { label: 'الهدف 90 يوم', up: true, value: '47٪' } },
  ];

  // Leading/Lagging indicators (from HSE-MS Section 9.1)
  const leadingIndicators = [
    { name: 'محادثات السلامة (Toolbox)', current: 48, target: 50, unit: 'هذا الشهر' },
    { name: 'ملاحظات السلامة', current: 124, target: 100, unit: 'هذا الشهر' },
    { name: 'التدريبات المنجزة', current: 18, target: 20, unit: 'هذا الشهر' },
    { name: 'تمارين الطوارئ', current: 3, target: 4, unit: 'هذا الربع' },
  ];

  const laggingIndicators = [
    { name: 'TRIR (معدل الاصابات المسجلة)', value: '0.42', target: '< 0.5', good: true },
    { name: 'LTIF (تكرار الاصابات المفقدة)', value: '0.21', target: '< 0.3', good: true },
    { name: 'الانسكابات (لتر)', value: '12', target: '< 20', good: true },
    { name: 'ايام مفقدة', value: '0', target: '0', good: true },
  ];

  // Expiring soon list
  const expiringSoonList = STAFF_DATA.flatMap(s =>
    s.trainings
      .filter(t => t.status === 'expiring' || t.status === 'expired')
      .map(t => ({ ...t, staffName: s.name, staffRole: s.role }))
  ).sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 5);

  const recentActivity = [
    { time: 'الان', text: 'تدخل INT-2026-012 تم تصعيده تلقائيا', user: 'النظام', type: 'alert' },
    { time: 'منذ 12 دقيقة', text: 'تصريح PTW-2026-047 تم اعتماده', user: 'سالم الكندي', type: 'success' },
    { time: 'منذ ساعة', text: 'حادث وشيك مُسجل في محطة الضخ', user: 'محمد الراشدي', type: 'warning' },
    { time: 'منذ ساعتين', text: 'شهادة الاسعافات الاولية ليوسف منتهية', user: 'النظام', type: 'alert' },
    { time: 'منذ 3 ساعات', text: 'تم اغلاق تصريح PTW-2026-043', user: 'احمد البلوشي', type: 'info' },
  ];

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      {/* Top Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m, i) => <MetricTile key={i} {...m} />)}
      </div>

      {/* Leading vs Lagging Indicators (HSE-MS Section 9.1) */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.green }}>[ LEADING · PROACTIVE ]</div>
            <div className="text-right">
              <h3 className="font-bold" style={{ color: C.navy }}>المؤشرات الاستباقية</h3>
              <p className="text-xs" style={{ color: C.muted }}>نشاط وقائي قبل وقوع الحوادث</p>
            </div>
          </div>
          <div className="space-y-3">
            {leadingIndicators.map((ind, i) => {
              const pct = Math.min((ind.current / ind.target) * 100, 100);
              const reached = ind.current >= ind.target;
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold" style={{ color: reached ? C.green : C.amberAlert }}>
                        {ind.current}/{ind.target}
                      </span>
                      <span className="text-xs" style={{ color: C.muted }}>{ind.unit}</span>
                    </div>
                    <span className="text-sm font-medium" style={{ color: C.ink }}>{ind.name}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.ruleLt }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: reached ? C.green : C.amber }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.amberAlert }}>[ LAGGING · OUTCOMES ]</div>
            <div className="text-right">
              <h3 className="font-bold" style={{ color: C.navy }}>المؤشرات اللاحقة</h3>
              <p className="text-xs" style={{ color: C.muted }}>نتائج الحوادث والاثر البيئي</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {laggingIndicators.map((ind, i) => (
              <div key={i} className="p-3 rounded-lg" style={{ backgroundColor: C.ruleLt }}>
                <div className="text-xs mb-1" style={{ color: C.muted }}>{ind.name}</div>
                <div className="flex items-end justify-between">
                  <div className="text-xs" style={{ color: C.muted }}>الهدف {ind.target}</div>
                  <div className="text-2xl font-bold" style={{ color: ind.good ? C.green : C.red }}>{ind.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts and Compliance */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2" style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: C.green }} />
              <span>[ ANALYTICS · LIVE ]</span>
            </div>
            <div className="text-right">
              <h3 className="font-bold text-lg" style={{ color: C.navy }}>اتجاهات الحوادث والتصاريح</h3>
              <p className="text-xs" style={{ color: C.muted }}>آخر 5 اشهر</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={TREND_DATA}>
              <defs>
                <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.red} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={C.red} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="nmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.amber} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={C.amber} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke={C.ruleLt} vertical={false} />
              <XAxis dataKey="month" stroke={C.muted} fontSize={11} reversed />
              <YAxis stroke={C.muted} fontSize={11} orientation="right" />
              <Tooltip contentStyle={{ backgroundColor: C.paper, border: `1px solid ${C.rule}`, borderRadius: 8, textAlign: 'right' }} />
              <Area type="monotone" dataKey="nearMiss" stroke={C.amber} fill="url(#nmGrad)" strokeWidth={2} name="ملاحظات وشيكة" />
              <Area type="monotone" dataKey="incidents" stroke={C.red} fill="url(#incGrad)" strokeWidth={2} name="حوادث" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ STATUS ]</div>
            <h3 className="font-bold text-lg" style={{ color: C.navy }}>الامتثال حسب الوحدة</h3>
          </div>
          <div className="space-y-3">
            {COMPLIANCE_DATA.map((c, i) => {
              const color = c.status === 'green' ? C.green : c.status === 'amber' ? C.amberAlert : C.red;
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold" style={{ color }}>{c.score}٪</span>
                    <span className="text-sm font-medium" style={{ color: C.ink }}>{c.module}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.ruleLt }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${c.score}%`, backgroundColor: color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom row: Training Alerts + Activity */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.red }}>[ TRAINING · ALERT ]</div>
            <h3 className="font-bold" style={{ color: C.navy }}>شهادات قاربت الانتهاء</h3>
          </div>
          <div className="space-y-2">
            {expiringSoonList.map((t, i) => {
              const isExpired = t.status === 'expired';
              return (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg" style={{ backgroundColor: isExpired ? C.redBg : C.amberAlertBg }}>
                  <div className="text-xs font-bold" style={{ color: isExpired ? C.red : C.amberAlert }}>
                    {isExpired ? `منتهية -${Math.abs(t.daysLeft)} يوم` : `${t.daysLeft} يوم`}
                  </div>
                  <div className="flex-1 text-right mr-3">
                    <div className="text-sm font-bold" style={{ color: C.ink }}>{t.name}</div>
                    <div className="text-xs" style={{ color: C.muted }}>{t.staffName}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ FEED · LIVE ]</div>
            <h3 className="font-bold text-lg" style={{ color: C.navy }}>النشاط الحديث</h3>
          </div>
          <div className="space-y-2">
            {recentActivity.map((a, i) => {
              const dotColor = a.type === 'success' ? C.green : a.type === 'warning' ? C.amberAlert : a.type === 'alert' ? C.red : C.muted;
              return (
                <div key={i} className="flex items-center gap-4 py-2 border-b last:border-0" style={{ borderColor: C.ruleLt }}>
                  <div className="text-xs flex-shrink-0 w-28 text-left" style={{ color: C.muted, fontFamily: MONO }}>{a.time}</div>
                  <div className="flex-1 text-right">
                    <div className="text-sm" style={{ color: C.ink }}>{a.text}</div>
                    <div className="text-xs mt-0.5" style={{ color: C.muted }}>{a.user}</div>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: dotColor }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ HSE-MS HUB PAGE ============
function HSEMSPage() {
  const [activeSection, setActiveSection] = useState(5); // Default to Leadership

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      {/* Header card with document info */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <div className="grid grid-cols-4 gap-4">
          <div className="text-right">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ DOCUMENT NO. ]</div>
            <div className="text-lg font-bold" style={{ color: C.navy }}>HSE-MS-001</div>
            <div className="text-xs" style={{ color: C.muted }}>الوثيقة الرئيسية</div>
          </div>
          <div className="text-right">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ REVISION ]</div>
            <div className="text-lg font-bold" style={{ color: C.amber }}>Rev. 00</div>
            <div className="text-xs" style={{ color: C.muted }}>الاصدار الاول</div>
          </div>
          <div className="text-right">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ STANDARDS ]</div>
            <div className="text-sm font-bold" style={{ color: C.sage }}>ISO 45001:2018</div>
            <div className="text-sm font-bold" style={{ color: C.sage }}>ISO 14001:2015</div>
          </div>
          <div className="text-right">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ STATUS ]</div>
            <div className="flex items-center justify-end gap-2">
              <span className="text-sm font-bold" style={{ color: C.green }}>وثيقة خاضعة للضبط</span>
              <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
            </div>
            <div className="text-xs" style={{ color: C.muted }}>تمت المراجعة دوريا</div>
          </div>
        </div>
      </div>

      {/* PDCA Cycle Visualization */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <SectionHeader eyebrow="[ FRAMEWORK ]" title="دورة PDCA - بنية النظام" />
        <div className="grid grid-cols-4 gap-3">
          {[
            { phase: 'Plan', phaseAr: 'التخطيط', sections: 'البنود 4-6', desc: 'سياق المنظمة، القيادة، التخطيط', color: C.blue },
            { phase: 'Do',   phaseAr: 'التنفيذ',  sections: 'البنود 7-8', desc: 'الدعم والتشغيل', color: C.amber },
            { phase: 'Check',phaseAr: 'التحقق',   sections: 'البند 9',     desc: 'تقييم الاداء والتدقيق', color: C.purple },
            { phase: 'Act',  phaseAr: 'التحسين',  sections: 'البند 10',    desc: 'الاجراءات التصحيحية والتحسين المستمر', color: C.green },
          ].map((p, i) => (
            <div key={i} className="relative p-4 rounded-lg border-2" style={{ borderColor: p.color, backgroundColor: p.color + '08' }}>
              <div className="absolute top-2 left-2 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                   style={{ backgroundColor: p.color }}>{i+1}</div>
              <div className="text-right">
                <div className="text-xs font-bold mb-1" style={{ color: p.color, fontFamily: MONO }}>{p.phase}</div>
                <div className="text-lg font-bold mb-1" style={{ color: C.navy }}>{p.phaseAr}</div>
                <div className="text-xs mb-2" style={{ color: C.muted, fontFamily: MONO }}>{p.sections}</div>
                <div className="text-xs" style={{ color: C.ink }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HSE Policy - Featured */}
      <div className="bg-white rounded-xl border-2 p-6 relative" style={{ borderColor: C.amber }}>
        <CornerBrackets opacity={0.3} color={C.amber} />
        <div className="flex items-center justify-between mb-4">
          <div style={{ fontFamily: MONO, fontSize: 10, color: C.amber }}>[ SECTION 5.2 · POLICY STATEMENT ]</div>
          <div className="text-right">
            <h2 className="text-xl font-bold" style={{ color: C.navy }}>بيان سياسة HSE</h2>
            <p className="text-xs" style={{ color: C.muted }}>الاطار الذي يحكم جميع قراراتنا</p>
          </div>
        </div>
        <div className="text-right text-base leading-relaxed" style={{ color: C.ink }}>
          {HSE_POLICY_AR}
        </div>
        <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs" style={{ borderColor: C.rule }}>
          <span style={{ color: C.muted, fontFamily: MONO }}>Approved · Managing Director</span>
          <span style={{ color: C.muted }}>معتمدة من المدير العام · تراجع سنويا</span>
        </div>
      </div>

      {/* Sections navigator */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <SectionHeader eyebrow="[ MANUAL · 11 SECTIONS ]" title="اقسام الدليل" />
        <div className="grid grid-cols-6 gap-2 mb-5">
          {HSE_MS_SECTIONS.map(s => {
            const Icon = s.icon;
            const active = activeSection === s.id;
            return (
              <button key={s.id} onClick={() => setActiveSection(s.id)}
                className="p-3 rounded-lg border transition-all text-right"
                style={{
                  backgroundColor: active ? C.navy : C.paper,
                  borderColor: active ? C.navy : C.rule,
                  color: active ? C.paper : C.ink
                }}>
                <div className="flex items-center justify-between mb-1">
                  <Icon size={16} style={{ color: active ? C.amberLt : C.muted }} />
                  <div className="text-xs font-bold" style={{ fontFamily: MONO, color: active ? C.amberLt : C.muted }}>{s.num}</div>
                </div>
                <div className="text-xs font-bold leading-tight">{s.titleAr}</div>
              </button>
            );
          })}
        </div>

        {/* Section content - dynamically rendered */}
        <HSEMSSection sectionId={activeSection} />
      </div>

      {/* Document Tiers + Hierarchy of Controls */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <SectionHeader eyebrow="[ DOCUMENT CONTROL · 7.5 ]" title="هيكل الوثائق - 4 مستويات" />
          <div className="space-y-2">
            {DOCUMENT_TIERS.map(t => {
              const Icon = t.icon;
              return (
                <div key={t.tier} className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: C.ruleLt }}>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded text-xs font-bold text-white" style={{ backgroundColor: t.color, fontFamily: MONO }}>
                      {t.items} وثيقة
                    </span>
                  </div>
                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <div className="text-right">
                      <div className="text-sm font-bold" style={{ color: C.ink }}>{t.name}</div>
                      <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>المستوى {t.tier}</div>
                    </div>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: t.color }}>
                      <Icon size={20} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <SectionHeader eyebrow="[ PLANNING · 6.1.1 ]" title="التسلسل الهرمي للضوابط" />
          <div className="space-y-1.5">
            {HIERARCHY_OF_CONTROLS.map(h => (
              <div key={h.level} className="relative">
                <div className="flex items-center gap-3 p-2.5 rounded-lg" style={{ backgroundColor: h.color + '15' }}>
                  <div className="text-xs font-bold w-8 text-center" style={{ color: h.color, fontFamily: MONO }}>{h.effectiveness}%</div>
                  <div className="flex-1 text-right">
                    <div className="text-sm font-bold" style={{ color: C.ink }}>{h.name}</div>
                    <div className="text-xs" style={{ color: C.muted }}>{h.desc}</div>
                  </div>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                       style={{ backgroundColor: h.color }}>{h.level}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-center" style={{ color: C.muted, fontFamily: MONO }}>
            من الاكثر فعالية ← الى الاقل فعالية
          </div>
        </div>
      </div>

      {/* Major Hazards + Environmental Aspects */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <SectionHeader eyebrow="[ PROCESS SAFETY · 6.1.2 ]" title="مخاطر الحوادث الكبرى" />
          <div className="space-y-2">
            {MAJOR_HAZARDS.map((h, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-lg" style={{ backgroundColor: C.redBg }}>
                <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ color: 'white', backgroundColor: C.red }}>حرج</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold" style={{ color: C.red }}>{h.name}</span>
                  <AlertOctagon size={16} style={{ color: C.red }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-right" style={{ color: C.muted }}>
            تدار عبر اطار سلامة العمليات: تحديد الحواجز، العناصر الحرجة، معايير الاداء
          </div>
        </div>

        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <SectionHeader eyebrow="[ ENVIRONMENT · 6.1.3 ]" title="الجوانب البيئية" />
          <div className="space-y-2">
            {ENV_ASPECTS.map((a, i) => (
              <div key={i} className="p-2.5 rounded-lg" style={{ backgroundColor: C.green + '10' }}>
                <div className="flex items-center justify-between mb-1">
                  <Leaf size={14} style={{ color: C.green }} />
                  <span className="text-sm font-bold text-right" style={{ color: C.ink }}>{a.aspect}</span>
                </div>
                <div className="text-xs text-right" style={{ color: C.muted }}>{a.impact}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Roles & Responsibilities (RACI) */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <SectionHeader eyebrow="[ LEADERSHIP · 5.3 ]" title="الادوار والمسؤوليات الرئيسية" />
        <div className="overflow-hidden rounded-lg border" style={{ borderColor: C.rule }}>
          <div className="grid grid-cols-12 gap-3 px-4 py-2.5 text-xs font-bold border-b"
               style={{ backgroundColor: C.ruleLt, color: C.muted, borderColor: C.rule, fontFamily: MONO }}>
            <div className="col-span-3 text-right">الدور</div>
            <div className="col-span-8 text-right">المسؤولية الرئيسية</div>
            <div className="col-span-1 text-center">المستوى</div>
          </div>
          {RACI_ROLES.map((r, i) => (
            <div key={i} className="grid grid-cols-12 gap-3 px-4 py-3 border-b last:border-0" style={{ borderColor: C.ruleLt }}>
              <div className="col-span-3 text-right">
                <div className="text-sm font-bold" style={{ color: C.navy }}>{r.role}</div>
                <div className="text-[10px] mt-0.5" style={{ color: C.muted, fontFamily: MONO }}>{r.responsibilityEn.split(';')[0]}</div>
              </div>
              <div className="col-span-8 text-right text-sm" style={{ color: C.ink }}>{r.responsibility}</div>
              <div className="col-span-1 flex items-center justify-center">
                <span className="text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ color: 'white', backgroundColor: i === 0 ? C.navy : i === 1 ? C.purple : i === 2 ? C.amber : i === 3 ? C.sage : C.muted }}>
                  {i+1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HSEMSSection({ sectionId }) {
  const content = {
    0: { title: 'ضبط الوثيقة والاعتماد', body: 'مدير HSE هو مالك الوثيقة والامين على النسخة الاصلية. تتم مراجعة الدليل على فترات مخططة (سنويا على الاقل) او عند حدوث تغييرات جوهرية. تسحب النسخ الملغاة وتؤرشف.' },
    1: { title: 'المجال والتطبيق', body: 'يحدد هذا الدليل نظام ادارة الصحة والسلامة والبيئة المعتمد لدى المنظمة لحماية صحة وسلامة العاملين والمقاولين والزوار والجمهور، ولمنع الاصابات والاعتلال الصحي والتلوث والاضرار بالاصول.' },
    2: { title: 'المراجع المعيارية', body: 'تم بناء النظام وفق الهيكل عالي المستوى ودورة PDCA، بما يتوافق مع ISO 45001:2018 و ISO 14001:2015 وارشادات IOGP/OGMP والتشريعات الوطنية.' },
    3: { title: 'المصطلحات والتعريفات', body: 'يحتوي على تعريفات رسمية للخطر، المخاطرة، الحادثة، الحادث الوشيك، العامل، الطرف المعني، الجانب البيئي، تصريح العمل (PTW)، ادارة التغيير (MOC)، ومعدات الوقاية الشخصية (PPE).' },
    4: { title: 'سياق المنظمة', body: 'تحدد المنظمة القضايا الخارجية (الاطار القانوني، ظروف السوق، البيئات الصحراوية والبحرية، توقعات المجتمع) والداخلية (الثقافة، الهيكل، الكفاءة، عمر الاصول) المؤثرة على النظام.' },
    5: { title: 'القيادة ومشاركة العاملين', body: 'تثبت الادارة العليا قيادتها والتزامها بالمساءلة الشاملة، وضع السياسة، توفير الموارد، تعزيز ثقافة HSE حيث يبلغ العاملون عن الحوادث دون خوف من العقاب، وتاسيس آليات مشاركة فعالة.' },
    6: { title: 'التخطيط', body: 'يشمل: تحديد المخاطر وتقييمها (HIRA)، ادارة مخاطر الحوادث الكبرى (سلامة العمليات)، تحديد الجوانب البيئية والمتطلبات القانونية، ووضع اهداف HSE قابلة للقياس.' },
    7: { title: 'الدعم', body: 'يشمل: توفير الموارد، ضمان الكفاءة (متطلبات التدريب والاعتماد للادوار عالية الخطورة)، الوعي، التواصل الفعال، والمعلومات الموثقة بمستويات اربعة.' },
    8: { title: 'التشغيل', body: 'يضم انظمة العمل الاساسية: تصاريح العمل (PTW)، انظمة العمل الآمنة (JSA، Toolbox، LOTO)، ادارة التغيير (MOC)، ادارة المقاولين، والاستعداد للطوارئ.' },
    9: { title: 'تقييم الاداء', body: 'يشمل: المراقبة والقياس باستخدام المؤشرات الاستباقية واللاحقة، تقييم الامتثال، التدقيق الداخلي، ومراجعة الادارة السنوية.' },
    10: { title: 'التحسين', body: 'مسار ادارة الحوادث: الابلاغ → التصنيف → التحقيق وتحليل السبب الجذري → الاجراءات التصحيحية → التحقق من الفعالية → مشاركة الدروس المستفادة عبر المنظمة.' },
  };
  const data = content[sectionId];
  const section = HSE_MS_SECTIONS.find(s => s.id === sectionId);
  if (!data) return null;
  return (
    <div className="p-5 rounded-lg" style={{ backgroundColor: C.cream }}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs px-2 py-1 rounded" style={{ color: C.amber, backgroundColor: C.amberAlertBg, fontFamily: MONO }}>
          Section {section.num}
        </span>
        <h3 className="text-lg font-bold text-right" style={{ color: C.navy }}>{data.title}</h3>
      </div>
      <p className="text-sm text-right leading-relaxed" style={{ color: C.ink }}>{data.body}</p>
    </div>
  );
}
// ============ PERMITS PAGE ============
function PermitsPage({ permits, addPermit }) {
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const counts = {
    all: permits.length,
    active: permits.filter(p => p.status === 'active').length,
    pending: permits.filter(p => p.status === 'pending').length,
    expired: permits.filter(p => p.status === 'expired').length,
    closed: permits.filter(p => p.status === 'closed').length,
  };
  const filtered = filter === 'all' ? permits : permits.filter(p => p.status === filter);

  const statusConfig = {
    active:  { label: 'نشط',    color: C.green,      bg: C.greenBg },
    pending: { label: 'منتظر',  color: C.amberAlert, bg: C.amberAlertBg },
    expired: { label: 'منتهي',  color: C.red,        bg: C.redBg },
    closed:  { label: 'مغلق',   color: C.muted,      bg: C.ruleLt },
  };
  const filters = [
    { id: 'all', label: 'الكل' }, { id: 'active', label: 'نشطة' },
    { id: 'pending', label: 'منتظرة' }, { id: 'expired', label: 'منتهية' }, { id: 'closed', label: 'مغلقة' },
  ];

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      <div className="flex items-center justify-between">
        <button onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-bold transition-all hover:opacity-90"
                style={{ backgroundColor: C.navy }}>
          <Plus size={16} />
          <span>اصدار تصريح جديد</span>
        </button>
        <div className="flex items-center gap-2 flex-wrap" dir="rtl">
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                    style={{
                      backgroundColor: filter === f.id ? C.navy : C.paper,
                      color: filter === f.id ? C.paper : C.muted,
                      border: `1px solid ${filter === f.id ? C.navy : C.rule}`
                    }}>
              {f.label} ({counts[f.id]})
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: C.rule }}>
        <div className="grid grid-cols-12 gap-3 px-6 py-3 text-xs font-bold border-b"
             style={{ backgroundColor: C.ruleLt, color: C.muted, borderColor: C.rule, fontFamily: MONO, letterSpacing: '0.05em' }}>
          <div className="col-span-2 text-right">رقم التصريح</div>
          <div className="col-span-2 text-right">النوع</div>
          <div className="col-span-3 text-right">الموقع</div>
          <div className="col-span-2 text-right">المقاول</div>
          <div className="col-span-1 text-right">المخاطر</div>
          <div className="col-span-1 text-center">الحالة</div>
          <div className="col-span-1 text-left"></div>
        </div>
        {filtered.length === 0 ? (
          <div className="py-16 text-center" style={{ color: C.muted }}>
            <FileText size={40} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">لا توجد تصاريح تطابق الفلتر</p>
          </div>
        ) : (
          filtered.map(p => {
            const sc = statusConfig[p.status];
            const riskColor = p.riskLevel === 'عالي' ? C.red : p.riskLevel === 'متوسط' ? C.amberAlert : C.green;
            return (
              <div key={p.id} className="grid grid-cols-12 gap-3 px-6 py-4 border-b last:border-0 hover:bg-stone-50 transition-colors"
                   style={{ borderColor: C.ruleLt }}>
                <div className="col-span-2 text-right">
                  <div className="font-bold text-sm" style={{ color: C.navy, fontFamily: MONO }}>{p.id}</div>
                  <div className="text-xs mt-0.5" style={{ color: C.muted }}>{p.startDate}</div>
                </div>
                <div className="col-span-2 text-right text-sm font-medium" style={{ color: C.ink }}>{p.typeLabel}</div>
                <div className="col-span-3 text-right">
                  <div className="text-sm" style={{ color: C.ink }}>{p.location}</div>
                  <div className="text-xs mt-0.5" style={{ color: C.muted }}>{p.project}</div>
                </div>
                <div className="col-span-2 text-right text-sm" style={{ color: C.ink }}>{p.contractor}</div>
                <div className="col-span-1 text-right">
                  <span className="text-xs font-bold px-2 py-1 rounded"
                        style={{ color: riskColor, backgroundColor: riskColor + '15' }}>
                    {p.riskLevel}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-center">
                  <StatusPill label={sc.label} color={sc.color} bg={sc.bg} />
                </div>
                <div className="col-span-1 flex items-center justify-start">
                  <button className="p-1.5 rounded hover:bg-stone-100 transition-colors">
                    <Eye size={16} style={{ color: C.muted }} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      {showModal && <NewPermitModal onClose={() => setShowModal(false)} onSave={(d) => { addPermit(d); setShowModal(false); }} />}
    </div>
  );
}

function NewPermitModal({ onClose, onSave }) {
  const [type, setType] = useState('hot_work');
  const [location, setLocation] = useState('');
  const [project, setProject] = useState('');
  const [contractor, setContractor] = useState('');
  const [startDate, setStartDate] = useState('2026-05-30');
  const [endDate, setEndDate] = useState('2026-05-31');
  const [riskLevel, setRiskLevel] = useState('متوسط');
  const [description, setDescription] = useState('');

  const types = [
    { id: 'hot_work', label: 'عمل ساخن' },
    { id: 'confined_space', label: 'حيز محصور' },
    { id: 'heights', label: 'عمل على ارتفاع' },
    { id: 'excavation', label: 'حفر وردم' },
    { id: 'electrical', label: 'كهربائي' },
  ];

  const handleSave = () => {
    if (!location.trim() || !contractor.trim()) return;
    const typeLabel = types.find(t => t.id === type).label;
    const newId = 'PTW-2026-' + String(Math.floor(Math.random() * 900) + 100).padStart(3, '0');
    onSave({ id: newId, type, typeLabel, location, project: project || 'غير محدد', contractor,
             requestedBy: 'مدير HSE', startDate, endDate, status: 'pending', riskLevel, description });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6"
         style={{ backgroundColor: 'rgba(15,32,66,0.5)' }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
           onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: C.rule, backgroundColor: C.navy }}>
          <button onClick={onClose} className="text-white opacity-70 hover:opacity-100"><X size={20} /></button>
          <div className="text-right">
            <div className="text-xs" style={{ fontFamily: MONO, color: C.amberLt, letterSpacing: '0.05em' }}>[ NEW PERMIT ]</div>
            <h2 className="text-lg font-bold text-white">اصدار تصريح عمل جديد</h2>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="نوع التصريح">
              <select value={type} onChange={e => setType(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                      style={{ borderColor: C.rule, color: C.ink }} dir="rtl">
                {types.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </Field>
            <Field label="مستوى المخاطر">
              <select value={riskLevel} onChange={e => setRiskLevel(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                      style={{ borderColor: C.rule, color: C.ink }} dir="rtl">
                <option>منخفض</option><option>متوسط</option><option>عالي</option>
              </select>
            </Field>
          </div>
          <Field label="الموقع">
            <input value={location} onChange={e => setLocation(e.target.value)}
                   placeholder="مثال: محطة المعالجة - منطقة 3"
                   className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                   style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="المشروع">
              <input value={project} onChange={e => setProject(e.target.value)}
                     placeholder="مثال: PDO يبال"
                     className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
            </Field>
            <Field label="المقاول">
              <input value={contractor} onChange={e => setContractor(e.target.value)}
                     placeholder="اسم الشركة"
                     className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="تاريخ البدء">
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                     className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} />
            </Field>
            <Field label="تاريخ الانتهاء">
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                     className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} />
            </Field>
          </div>
          <Field label="وصف العمل">
            <textarea value={description} onChange={e => setDescription(e.target.value)}
                      placeholder="وصف مختصر للعمل المطلوب..." rows={3}
                      className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none resize-none"
                      style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
          </Field>
        </div>
        <div className="px-6 py-4 border-t flex items-center justify-between" style={{ borderColor: C.rule, backgroundColor: C.cream }}>
          <button onClick={handleSave}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-bold transition-all hover:opacity-90"
                  style={{ backgroundColor: C.navy }}>
            <Save size={16} /><span>حفظ التصريح</span>
          </button>
          <button onClick={onClose}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{ color: C.muted, border: `1px solid ${C.rule}` }}>
            الغاء
          </button>
        </div>
      </div>
    </div>
  );
}

// ============ INCIDENTS PAGE ============
function IncidentsPage({ incidents }) {
  const [filter, setFilter] = useState('all');
  const severityConfig = {
    low:    { label: 'منخفض',  color: C.green,      bg: C.greenBg },
    medium: { label: 'متوسط',  color: C.amberAlert, bg: C.amberAlertBg },
    high:   { label: 'عالي',   color: C.red,        bg: C.redBg },
  };
  const statusConfig = {
    open: { label: 'مفتوح', color: C.red },
    investigating: { label: 'قيد التحقيق', color: C.amberAlert },
    closed: { label: 'مغلق', color: C.muted },
  };
  const counts = {
    all: incidents.length,
    open: incidents.filter(i => i.status === 'open').length,
    investigating: incidents.filter(i => i.status === 'investigating').length,
    closed: incidents.filter(i => i.status === 'closed').length,
  };
  const filtered = filter === 'all' ? incidents : incidents.filter(i => i.status === filter);
  const filters = [
    { id: 'all', label: 'الكل' }, { id: 'open', label: 'مفتوحة' },
    { id: 'investigating', label: 'تحقيق' }, { id: 'closed', label: 'مغلقة' },
  ];
  const severityDist = [
    { name: 'منخفض', value: incidents.filter(i => i.severity === 'low').length, color: C.green },
    { name: 'متوسط', value: incidents.filter(i => i.severity === 'medium').length, color: C.amberAlert },
    { name: 'عالي', value: incidents.filter(i => i.severity === 'high').length, color: C.red },
  ];

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      <div className="grid grid-cols-4 gap-4">
        <MetricTile index="01" label="اجمالي الحوادث" value={incidents.length} sub="الشهر الحالي" color={C.navy} statusColor={C.green} Icon={Activity} />
        <MetricTile index="02" label="حوادث مفتوحة" value={counts.open} sub="تحتاج اجراء فوري" color={C.red} statusColor={C.red} Icon={AlertCircle} />
        <MetricTile index="03" label="قيد التحقيق" value={counts.investigating} sub="جاري المراجعة" color={C.amberAlert} statusColor={C.amberAlert} Icon={Clock} />
        <MetricTile index="04" label="مغلقة" value={counts.closed} sub="تم اتخاذ الاجراءات" color={C.green} statusColor={C.green} Icon={CheckCircle2} />
      </div>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-white rounded-xl border overflow-hidden" style={{ borderColor: C.rule }}>
          <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: C.rule }}>
            <div className="flex items-center gap-2" dir="rtl">
              {filters.map(f => (
                <button key={f.id} onClick={() => setFilter(f.id)}
                        className="px-3 py-1 rounded-md text-sm font-medium transition-all"
                        style={{ backgroundColor: filter === f.id ? C.navy : 'transparent', color: filter === f.id ? C.paper : C.muted }}>
                  {f.label} ({counts[f.id]})
                </button>
              ))}
            </div>
            <h3 className="font-bold" style={{ color: C.navy }}>قائمة الحوادث</h3>
          </div>
          <div className="divide-y" style={{ borderColor: C.ruleLt }}>
            {filtered.map(inc => {
              const sev = severityConfig[inc.severity];
              const stat = statusConfig[inc.status];
              return (
                <div key={inc.id} className="px-6 py-4 hover:bg-stone-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <button className="p-1.5 rounded hover:bg-stone-200">
                        <ChevronLeft size={16} style={{ color: C.muted }} />
                      </button>
                      <span className="text-xs font-bold px-2 py-1 rounded-full"
                            style={{ color: stat.color, backgroundColor: stat.color + '15' }}>{stat.label}</span>
                    </div>
                    <div className="flex-1 text-right">
                      <div className="flex items-center justify-end gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: sev.color, backgroundColor: sev.bg, padding: '2px 8px', borderRadius: 4 }}>
                          {sev.label}
                        </span>
                        <span className="text-sm font-bold" style={{ color: C.navy }}>{inc.typeLabel}</span>
                        <span className="text-xs" style={{ fontFamily: MONO, color: C.muted }}>{inc.id}</span>
                      </div>
                      <p className="text-sm mb-1.5" style={{ color: C.ink }}>{inc.description}</p>
                      <div className="flex items-center justify-end gap-4 text-xs" style={{ color: C.muted }}>
                        <span className="flex items-center gap-1"><Calendar size={12} />{inc.date}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} />{inc.location}</span>
                        <span className="flex items-center gap-1"><User size={12} />{inc.reportedBy}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ DISTRIBUTION ]</div>
            <h3 className="font-bold" style={{ color: C.navy }}>توزيع الشدة</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={severityDist} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                {severityDist.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {severityDist.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="font-bold" style={{ color: s.color }}>{s.value}</span>
                <div className="flex items-center gap-2">
                  <span style={{ color: C.ink }}>{s.name}</span>
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ INTERVENTIONS PAGE (NEW) ============
function InterventionsPage({ interventions }) {
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const counts = {
    all: interventions.length,
    in_progress: interventions.filter(i => i.status === 'in_progress').length,
    escalated: interventions.filter(i => i.status === 'escalated').length,
    closed: interventions.filter(i => i.status === 'closed').length,
  };
  const filtered = filter === 'all' ? interventions : interventions.filter(i => i.status === filter);

  const typeConfig = {
    stop_work:          { color: C.red,        bg: C.redBg,        icon: AlertOctagon },
    observation:        { color: C.amberAlert, bg: C.amberAlertBg, icon: Eye },
    unsafe_act:         { color: C.red,        bg: C.redBg,        icon: AlertTriangle },
    good_practice:      { color: C.green,      bg: C.greenBg,      icon: Award },
    inspection_finding: { color: C.purple,     bg: C.purpleBg,     icon: ClipboardCheck },
  };

  const statusConfig = {
    in_progress: { label: 'قيد المعالجة',  color: C.amberAlert, bg: C.amberAlertBg },
    escalated:   { label: 'مُصعّد',         color: C.red,        bg: C.redBg },
    closed:      { label: 'مغلق',           color: C.green,      bg: C.greenBg },
  };

  const filters = [
    { id: 'all', label: 'الكل' },
    { id: 'in_progress', label: 'قيد المعالجة' },
    { id: 'escalated', label: 'مُصعّدة' },
    { id: 'closed', label: 'مغلقة' },
  ];

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      {/* Top metrics */}
      <div className="grid grid-cols-4 gap-4">
        <MetricTile index="01" label="اجمالي التدخلات" value={interventions.length} sub="هذا الشهر" color={C.navy} statusColor={C.green} Icon={AlertOctagon} />
        <MetricTile index="02" label="قيد المعالجة" value={counts.in_progress} sub="تحتاج متابعة" color={C.amberAlert} statusColor={C.amberAlert} Icon={Clock} />
        <MetricTile index="03" label="في التصعيد" value={counts.escalated} sub="تتطلب اجراء فوري" color={C.red} statusColor={C.red} Icon={TrendingUp}
                    trend={{ label: 'عتبة التصعيد 48 ساعة', up: false, value: 'تنبيه' }} />
        <MetricTile index="04" label="مغلقة" value={counts.closed} sub="اكتمل الاجراء" color={C.green} statusColor={C.green} Icon={CheckCircle2} />
      </div>

      {/* Filter bar */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-bold"
                style={{ backgroundColor: C.navy }}>
          <Plus size={16} />
          <span>تسجيل تدخل جديد</span>
        </button>
        <div className="flex items-center gap-2" dir="rtl">
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                    style={{
                      backgroundColor: filter === f.id ? C.navy : C.paper,
                      color: filter === f.id ? C.paper : C.muted,
                      border: `1px solid ${filter === f.id ? C.navy : C.rule}`
                    }}>
              {f.label} ({counts[f.id]})
            </button>
          ))}
        </div>
      </div>

      {/* Interventions list with expandable escalation chains */}
      <div className="space-y-3">
        {filtered.map(int => {
          const cfg = typeConfig[int.type];
          const stat = statusConfig[int.status];
          const Icon = cfg.icon;
          const isExpanded = expandedId === int.id;

          return (
            <div key={int.id} className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: C.rule }}>
              {/* Main row */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <button onClick={() => setExpandedId(isExpanded ? null : int.id)}
                            className="p-1.5 rounded hover:bg-stone-100 transition-colors">
                      {isExpanded ? <ChevronUp size={18} style={{ color: C.muted }} />
                                  : <ChevronDown size={18} style={{ color: C.muted }} />}
                    </button>
                    <StatusPill label={stat.label} color={stat.color} bg={stat.bg} />
                    {int.escalationLevel > 0 && (
                      <span className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full"
                            style={{ color: C.red, backgroundColor: C.redBg }}>
                        <TrendingUp size={12} />
                        <span>تصعيد {int.escalationLevel}</span>
                      </span>
                    )}
                  </div>
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-end gap-2 mb-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded"
                            style={{ color: cfg.color, backgroundColor: cfg.bg }}>{int.typeLabel}</span>
                      <span className="text-base font-bold" style={{ color: C.navy }}>{int.description.substring(0, 60)}{int.description.length > 60 ? '...' : ''}</span>
                      <span className="text-xs" style={{ fontFamily: MONO, color: C.muted }}>{int.id}</span>
                    </div>
                    <div className="flex items-center justify-end gap-4 text-xs" style={{ color: C.muted }}>
                      <span className="flex items-center gap-1"><Calendar size={12} />{int.date}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} />{int.location}</span>
                      <span className="flex items-center gap-1"><User size={12} />{int.reportedBy}</span>
                      <span className="flex items-center gap-1" style={{ color: int.daysOpen > 3 ? C.red : C.muted }}>
                        <Clock size={12} />{int.daysOpen} يوم منذ الفتح
                      </span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                       style={{ backgroundColor: cfg.bg, color: cfg.color }}>
                    <Icon size={20} />
                  </div>
                </div>
              </div>

              {/* Expanded details with escalation chain */}
              {isExpanded && (
                <div className="border-t p-5" style={{ borderColor: C.rule, backgroundColor: C.cream }}>
                  <div className="grid grid-cols-3 gap-4 mb-5">
                    <div>
                      <div className="text-xs font-bold mb-1" style={{ color: C.muted, fontFamily: MONO }}>[ ACTION TAKEN ]</div>
                      <div className="text-xs mb-1" style={{ color: C.muted }}>الاجراء الفوري</div>
                      <div className="text-sm" style={{ color: C.ink }}>{int.immediateAction}</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold mb-1" style={{ color: C.muted, fontFamily: MONO }}>[ ROOT CAUSE ]</div>
                      <div className="text-xs mb-1" style={{ color: C.muted }}>السبب الجذري</div>
                      <div className="text-sm" style={{ color: C.ink }}>{int.rootCause}</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold mb-1" style={{ color: C.muted, fontFamily: MONO }}>[ DESCRIPTION ]</div>
                      <div className="text-xs mb-1" style={{ color: C.muted }}>الوصف الكامل</div>
                      <div className="text-sm" style={{ color: C.ink }}>{int.description}</div>
                    </div>
                  </div>

                  {/* Escalation chain visualization */}
                  <div className="bg-white rounded-lg border p-4" style={{ borderColor: C.rule }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-xs" style={{ fontFamily: MONO, color: C.muted }}>
                        <span>[ ESCALATION CHAIN ]</span>
                      </div>
                      <h4 className="text-sm font-bold" style={{ color: C.navy }}>سلسلة التصعيد</h4>
                    </div>
                    <div className="space-y-2">
                      {int.escalationChain.map((step, i) => {
                        const isCompleted = step.status === 'completed';
                        const isActive = step.status === 'active';
                        const isPending = step.status === 'pending';
                        const stepColor = isCompleted ? C.green : isActive ? C.red : C.muted;
                        return (
                          <div key={i} className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                                 style={{ backgroundColor: stepColor }}>
                              {isCompleted ? <CheckCircle2 size={14} /> : isActive ? <CircleDot size={14} /> : step.level}
                            </div>
                            <div className="flex-1 flex items-center justify-between p-2.5 rounded-lg"
                                 style={{ backgroundColor: isActive ? C.redBg : isCompleted ? C.greenBg : C.ruleLt }}>
                              <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>{step.date}</div>
                              <div className="flex-1 mx-3 text-right">
                                <div className="text-sm font-bold" style={{ color: C.ink }}>{step.role}</div>
                                <div className="text-xs" style={{ color: C.muted }}>{step.name} · {step.action}</div>
                              </div>
                              <div className="text-xs font-bold px-2 py-0.5 rounded"
                                   style={{ color: stepColor, backgroundColor: 'white' }}>
                                المستوى {step.level}
                              </div>
                            </div>
                            {i < int.escalationChain.length - 1 && (
                              <div className="absolute mr-4 mt-12 h-2 w-0.5" style={{ backgroundColor: C.rule }} />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {int.status === 'escalated' && (
                      <div className="mt-4 p-3 rounded-lg border-2 border-dashed flex items-center justify-between"
                           style={{ borderColor: C.red, backgroundColor: C.redBg }}>
                        <button className="px-4 py-1.5 rounded text-xs font-bold text-white"
                                style={{ backgroundColor: C.red }}>
                          اتخاذ اجراء فوري
                        </button>
                        <div className="flex items-center gap-2 text-sm font-bold" style={{ color: C.red }}>
                          <AlertOctagon size={16} />
                          <span>تنبيه: التدخل لم يُغلق - تصعيد تلقائي مفعل</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ TRAINING PAGE (NEW) ============
function TrainingPage() {
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [filter, setFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');

  // Calculate global metrics
  const allTrainings = STAFF_DATA.flatMap(s => s.trainings);
  const validCount = allTrainings.filter(t => t.status === 'valid').length;
  const expiringCount = allTrainings.filter(t => t.status === 'expiring').length;
  const expiredCount = allTrainings.filter(t => t.status === 'expired').length;
  const compliance = Math.round((validCount / allTrainings.length) * 100);

  // Filtered staff
  const departments = ['all', ...new Set(STAFF_DATA.map(s => s.department))];
  let filteredStaff = STAFF_DATA;
  if (deptFilter !== 'all') filteredStaff = filteredStaff.filter(s => s.department === deptFilter);

  // Status of each staff = worst training status
  const getStaffStatus = (staff) => {
    if (staff.trainings.some(t => t.status === 'expired')) return 'expired';
    if (staff.trainings.some(t => t.status === 'expiring')) return 'expiring';
    return 'valid';
  };

  if (filter !== 'all') filteredStaff = filteredStaff.filter(s => getStaffStatus(s) === filter);

  const statusConfig = {
    valid:    { label: 'سارٍ',           color: C.green,      bg: C.greenBg },
    expiring: { label: 'قارب الانتهاء',  color: C.amberAlert, bg: C.amberAlertBg },
    expired:  { label: 'منتهية',         color: C.red,        bg: C.redBg },
  };

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <MetricTile index="01" label="اجمالي الموظفين" value={STAFF_DATA.length} sub="المسجلين في النظام" color={C.navy} statusColor={C.green} Icon={Users} />
        <MetricTile index="02" label="شهادات سارية" value={validCount} sub={`من ${allTrainings.length}`} color={C.green} statusColor={C.green} Icon={CheckCircle2} />
        <MetricTile index="03" label="قاربت الانتهاء" value={expiringCount} sub="خلال 60 يوم" color={C.amberAlert} statusColor={C.amberAlert} Icon={Clock}
                    trend={{ label: 'تنبيهات تلقائية مفعلة', up: true, value: 'نشط' }} />
        <MetricTile index="04" label="شهادات منتهية" value={expiredCount} sub="تحتاج تجديد فوري" color={C.red} statusColor={C.red} Icon={FileWarning} />
      </div>

      {/* Compliance gauge + Filters */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <SectionHeader eyebrow="[ COMPLIANCE GAUGE ]" title="نسبة الامتثال الكلية" />
          <div className="flex items-center justify-center py-3">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke={C.ruleLt} strokeWidth="10" />
                <circle cx="60" cy="60" r="50" fill="none" stroke={compliance > 80 ? C.green : compliance > 60 ? C.amberAlert : C.red}
                        strokeWidth="10" strokeDasharray={`${(compliance / 100) * 314} 314`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-3xl font-bold" style={{ color: C.navy }}>{compliance}٪</div>
                <div className="text-xs" style={{ color: C.muted }}>سارية</div>
              </div>
            </div>
          </div>
          <div className="text-xs text-center" style={{ color: C.muted }}>
            هدف: 95٪ · حالي {compliance}٪
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <SectionHeader eyebrow="[ ALERTS · 30/60/90 DAYS ]" title="نظام التنبيهات الاستباقي" />
          <div className="grid grid-cols-3 gap-3">
            {[
              { days: 90, count: 8, color: C.green, label: 'تنبيه مبكر', desc: 'اشعار اولي للموظف' },
              { days: 60, count: 5, color: C.amberAlert, label: 'تنبيه متوسط', desc: 'اشعار للمدير + جدولة' },
              { days: 30, count: 3, color: C.red, label: 'تنبيه عاجل', desc: 'تصعيد + حجز فوري' },
            ].map((a, i) => (
              <div key={i} className="p-4 rounded-lg border-2" style={{ borderColor: a.color, backgroundColor: a.color + '10' }}>
                <div className="flex items-center justify-between mb-2">
                  <Bell size={16} style={{ color: a.color }} />
                  <span className="text-2xl font-bold" style={{ color: a.color }}>{a.count}</span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold mb-0.5" style={{ color: a.color, fontFamily: MONO }}>{a.days} يوم</div>
                  <div className="text-sm font-bold" style={{ color: C.ink }}>{a.label}</div>
                  <div className="text-xs mt-1" style={{ color: C.muted }}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2" dir="rtl">
          <span className="text-xs font-bold" style={{ color: C.muted }}>القسم:</span>
          {departments.map(d => (
            <button key={d} onClick={() => setDeptFilter(d)}
                    className="px-2.5 py-1 rounded-md text-xs font-medium transition-all"
                    style={{
                      backgroundColor: deptFilter === d ? C.sage : C.paper,
                      color: deptFilter === d ? C.paper : C.muted,
                      border: `1px solid ${deptFilter === d ? C.sage : C.rule}`
                    }}>
              {d === 'all' ? 'الكل' : d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2" dir="rtl">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'valid', label: 'سارية' },
            { id: 'expiring', label: 'قاربت الانتهاء' },
            { id: 'expired', label: 'منتهية' },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                    style={{
                      backgroundColor: filter === f.id ? C.navy : C.paper,
                      color: filter === f.id ? C.paper : C.muted,
                      border: `1px solid ${filter === f.id ? C.navy : C.rule}`
                    }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Staff list */}
      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: C.rule }}>
        <div className="grid grid-cols-12 gap-3 px-6 py-3 text-xs font-bold border-b"
             style={{ backgroundColor: C.ruleLt, color: C.muted, borderColor: C.rule, fontFamily: MONO, letterSpacing: '0.05em' }}>
          <div className="col-span-3 text-right">الموظف</div>
          <div className="col-span-2 text-right">الدور</div>
          <div className="col-span-2 text-right">القسم</div>
          <div className="col-span-2 text-center">التدريبات</div>
          <div className="col-span-2 text-center">الحالة</div>
          <div className="col-span-1 text-left"></div>
        </div>
        {filteredStaff.map(s => {
          const status = getStaffStatus(s);
          const sc = statusConfig[status];
          const validT = s.trainings.filter(t => t.status === 'valid').length;
          const expiringT = s.trainings.filter(t => t.status === 'expiring').length;
          const expiredT = s.trainings.filter(t => t.status === 'expired').length;
          return (
            <div key={s.id} className="grid grid-cols-12 gap-3 px-6 py-4 border-b last:border-0 hover:bg-stone-50 transition-colors"
                 style={{ borderColor: C.ruleLt }}>
              <div className="col-span-3 flex items-center gap-3 justify-end">
                <div className="text-right">
                  <div className="text-sm font-bold" style={{ color: C.navy }}>{s.name}</div>
                  <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>{s.id}</div>
                </div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                     style={{ backgroundColor: s.color }}>{s.initials}</div>
              </div>
              <div className="col-span-2 text-right text-sm" style={{ color: C.ink }}>{s.role}</div>
              <div className="col-span-2 text-right text-sm" style={{ color: C.muted }}>{s.department}</div>
              <div className="col-span-2 flex items-center justify-center gap-1">
                {validT > 0 && <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ color: C.green, backgroundColor: C.greenBg }}>{validT}</span>}
                {expiringT > 0 && <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ color: C.amberAlert, backgroundColor: C.amberAlertBg }}>{expiringT}</span>}
                {expiredT > 0 && <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ color: C.red, backgroundColor: C.redBg }}>{expiredT}</span>}
              </div>
              <div className="col-span-2 flex items-center justify-center">
                <StatusPill label={sc.label} color={sc.color} bg={sc.bg} />
              </div>
              <div className="col-span-1 flex items-center justify-start">
                <button onClick={() => setSelectedStaff(s)} className="p-1.5 rounded hover:bg-stone-100">
                  <Eye size={16} style={{ color: C.muted }} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedStaff && <StaffDetailModal staff={selectedStaff} onClose={() => setSelectedStaff(null)} />}
    </div>
  );
}

function StaffDetailModal({ staff, onClose }) {
  const statusConfig = {
    valid:    { label: 'سارية',          color: C.green,      bg: C.greenBg },
    expiring: { label: 'قاربت الانتهاء', color: C.amberAlert, bg: C.amberAlertBg },
    expired:  { label: 'منتهية',          color: C.red,        bg: C.redBg },
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6"
         style={{ backgroundColor: 'rgba(15,32,66,0.5)' }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden"
           onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: C.rule, backgroundColor: C.navy }}>
          <button onClick={onClose} className="text-white opacity-70 hover:opacity-100"><X size={20} /></button>
          <div className="flex items-center gap-4">
            <div className="text-right text-white">
              <div className="text-xs" style={{ fontFamily: MONO, color: C.amberLt, letterSpacing: '0.05em' }}>[ STAFF · TRAINING RECORD ]</div>
              <h2 className="text-lg font-bold">{staff.name}</h2>
              <div className="text-xs" style={{ color: C.amberLt }}>{staff.role} · {staff.department}</div>
            </div>
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-white"
                 style={{ backgroundColor: staff.color }}>{staff.initials}</div>
          </div>
        </div>
        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="mb-4 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg text-right" style={{ backgroundColor: C.ruleLt }}>
              <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>EMP ID</div>
              <div className="text-sm font-bold" style={{ color: C.navy }}>{staff.id}</div>
            </div>
            <div className="p-3 rounded-lg text-right" style={{ backgroundColor: C.ruleLt }}>
              <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>JOIN DATE</div>
              <div className="text-sm font-bold" style={{ color: C.navy }}>{staff.joinDate}</div>
            </div>
            <div className="p-3 rounded-lg text-right" style={{ backgroundColor: C.ruleLt }}>
              <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>TRAININGS</div>
              <div className="text-sm font-bold" style={{ color: C.navy }}>{staff.trainings.length} شهادة</div>
            </div>
          </div>
          <h3 className="text-right text-sm font-bold mb-3" style={{ color: C.navy }}>سجل التدريبات والشهادات</h3>
          <div className="space-y-2">
            {staff.trainings.map(t => {
              const sc = statusConfig[t.status];
              const isExpired = t.status === 'expired';
              return (
                <div key={t.id} className="p-3 rounded-lg border" style={{ borderColor: C.rule }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <StatusPill label={sc.label} color={sc.color} bg={sc.bg} />
                      <div className="text-xs mt-1" style={{ color: isExpired ? C.red : t.status === 'expiring' ? C.amberAlert : C.muted, fontFamily: MONO }}>
                        {isExpired ? `منتهية منذ ${Math.abs(t.daysLeft)} يوم` : `${t.daysLeft} يوم متبقي`}
                      </div>
                    </div>
                    <div className="flex-1 text-right mr-3">
                      <div className="text-sm font-bold" style={{ color: C.ink }}>{t.name}</div>
                      <div className="text-xs mt-0.5" style={{ color: C.muted }}>{t.category} · ينتهي في {t.expiryDate}</div>
                    </div>
                    <button className="px-3 py-1.5 rounded text-xs font-bold"
                            style={{ backgroundColor: isExpired || t.status === 'expiring' ? C.amber : C.ruleLt,
                                     color: isExpired || t.status === 'expiring' ? 'white' : C.muted }}>
                      {isExpired || t.status === 'expiring' ? 'حجز تدريب' : 'مشاهدة'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
// ============ WORKFLOWS PAGE (NEW - Builder) ============
function WorkflowsPage({ workflows, setWorkflows }) {
  const [selectedId, setSelectedId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const selected = workflows.find(w => w.id === selectedId);

  const categoryConfig = {
    permits:       { label: 'تصاريح',    color: C.amber,      icon: FileText },
    incidents:     { label: 'حوادث',     color: C.red,        icon: AlertTriangle },
    interventions: { label: 'تدخلات',    color: C.purple,     icon: AlertOctagon },
    training:      { label: 'تدريب',     color: C.sage,       icon: GraduationCap },
    change:        { label: 'تغيير',     color: C.blue,       icon: GitBranch },
  };

  const stepTypeIcons = {
    form: FileText, review: Eye, approval: CheckCircle2, execution: HardHat,
    closure: Shield, jsa: ClipboardCheck, classification: Layers,
    investigation: Search, corrective: RefreshCw, verification: CheckCircle2,
    lesson: BookOpen, immediate: Zap, action: CheckCircle2, auto: Bell,
  };

  const toggleActive = (id) => {
    setWorkflows(workflows.map(w => w.id === id ? { ...w, active: !w.active } : w));
  };

  if (selected) {
    return <WorkflowEditor workflow={selected} editMode={editMode} setEditMode={setEditMode}
                            onBack={() => { setSelectedId(null); setEditMode(false); }}
                            onSave={(updated) => {
                              setWorkflows(workflows.map(w => w.id === updated.id ? updated : w));
                              setEditMode(false);
                            }}
                            stepTypeIcons={stepTypeIcons}
                            categoryConfig={categoryConfig} />;
  }

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <MetricTile index="01" label="اجمالي السير" value={workflows.length} sub="سير عمل مُعرَّف" color={C.navy} statusColor={C.green} Icon={Workflow} />
        <MetricTile index="02" label="نشطة" value={workflows.filter(w => w.active).length} sub="تعمل تلقائيا" color={C.green} statusColor={C.green} Icon={Play} />
        <MetricTile index="03" label="مسودات" value={workflows.filter(w => !w.active).length} sub="غير مفعلة" color={C.amberAlert} statusColor={C.amberAlert} Icon={Pause} />
        <MetricTile index="04" label="فئات" value={Object.keys(categoryConfig).length} sub="مجالات وظيفية" color={C.purple} statusColor={C.green} Icon={Layers} />
      </div>

      {/* Header + new button */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-bold"
                style={{ backgroundColor: C.navy }}>
          <Plus size={16} />
          <span>سير عمل جديد</span>
        </button>
        <div className="text-right">
          <h2 className="text-base font-bold" style={{ color: C.navy }}>السير المُعرَّفة</h2>
          <p className="text-xs" style={{ color: C.muted }}>قابلة للتخصيص الكامل · بدون كود (No-Code)</p>
        </div>
      </div>

      {/* Workflows grid */}
      <div className="grid grid-cols-2 gap-4">
        {workflows.map(wf => {
          const cat = categoryConfig[wf.category];
          const CatIcon = cat.icon;
          return (
            <div key={wf.id} className="bg-white rounded-xl border overflow-hidden transition-all hover:shadow-md"
                 style={{ borderColor: C.rule }}>
              {/* Header */}
              <div className="px-5 py-4 flex items-center justify-between border-b" style={{ borderColor: C.rule, backgroundColor: cat.color + '10' }}>
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleActive(wf.id)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold transition-all"
                          style={{ backgroundColor: wf.active ? C.green : C.muted, color: 'white' }}>
                    {wf.active ? <><Play size={10} /> نشط</> : <><Pause size={10} /> متوقف</>}
                  </button>
                  <span className="text-xs px-2 py-1 rounded" style={{ color: cat.color, backgroundColor: 'white', fontFamily: MONO }}>
                    {wf.id}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm" style={{ color: C.navy }}>{wf.name}</h3>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: cat.color, color: 'white' }}>
                    <CatIcon size={18} />
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <div className="text-xs text-right mb-3" style={{ color: C.muted }}>{wf.description}</div>

                <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                  <div className="p-2 rounded text-right" style={{ backgroundColor: C.ruleLt }}>
                    <div style={{ color: C.muted, fontFamily: MONO }}>TRIGGER</div>
                    <div className="font-bold" style={{ color: C.ink }}>{wf.trigger}</div>
                  </div>
                  <div className="p-2 rounded text-right" style={{ backgroundColor: C.ruleLt }}>
                    <div style={{ color: C.muted, fontFamily: MONO }}>ESCALATION</div>
                    <div className="font-bold" style={{ color: C.ink }}>{wf.escalation.hours}س → {wf.escalation.escalateTo}</div>
                  </div>
                </div>

                {/* Step preview */}
                <div className="flex items-center gap-1 mb-4 flex-wrap" dir="ltr">
                  {wf.steps.slice(0, 6).map((step, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                           style={{ backgroundColor: cat.color }}>{i+1}</div>
                      {i < Math.min(wf.steps.length, 6) - 1 && <ChevronsRight size={12} style={{ color: C.muted }} />}
                    </div>
                  ))}
                  {wf.steps.length > 6 && (
                    <span className="text-xs" style={{ color: C.muted }}>+{wf.steps.length - 6}</span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>
                    {wf.steps.length} خطوات
                  </div>
                  <button onClick={() => { setSelectedId(wf.id); setEditMode(false); }}
                          className="px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5"
                          style={{ backgroundColor: cat.color, color: 'white' }}>
                    <span>عرض وتحرير</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Templates section */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <SectionHeader eyebrow="[ TEMPLATES · QUICK START ]" title="قوالب جاهزة" />
        <div className="grid grid-cols-4 gap-3">
          {[
            { name: 'تدقيق داخلي', icon: ClipboardCheck, color: C.purple, steps: 5 },
            { name: 'اعتماد مقاول', icon: Briefcase, color: C.blue, steps: 6 },
            { name: 'تحقيق حادث', icon: AlertTriangle, color: C.red, steps: 7 },
            { name: 'مراجعة وثيقة', icon: FileCheck, color: C.sage, steps: 4 },
          ].map((t, i) => {
            const Icon = t.icon;
            return (
              <button key={i} className="p-4 rounded-lg border-2 border-dashed transition-all hover:shadow-sm text-right"
                      style={{ borderColor: t.color, backgroundColor: 'transparent' }}>
                <div className="flex items-center justify-between mb-2">
                  <Plus size={14} style={{ color: t.color }} />
                  <Icon size={20} style={{ color: t.color }} />
                </div>
                <div className="text-sm font-bold" style={{ color: C.navy }}>{t.name}</div>
                <div className="text-xs mt-1" style={{ color: C.muted }}>{t.steps} خطوات</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WorkflowEditor({ workflow, editMode, setEditMode, onBack, onSave, stepTypeIcons, categoryConfig }) {
  const [steps, setSteps] = useState(workflow.steps);
  const [name, setName] = useState(workflow.name);
  const [description, setDescription] = useState(workflow.description);
  const cat = categoryConfig[workflow.category];
  const CatIcon = cat.icon;

  const moveStep = (idx, dir) => {
    const newSteps = [...steps];
    const target = idx + dir;
    if (target < 0 || target >= newSteps.length) return;
    [newSteps[idx], newSteps[target]] = [newSteps[target], newSteps[idx]];
    setSteps(newSteps.map((s, i) => ({ ...s, id: i + 1 })));
  };

  const deleteStep = (idx) => {
    setSteps(steps.filter((_, i) => i !== idx).map((s, i) => ({ ...s, id: i + 1 })));
  };

  const addStep = () => {
    setSteps([...steps, { id: steps.length + 1, type: 'review', label: 'خطوة جديدة', actor: 'حدد المسؤول', icon: 'Eye' }]);
  };

  const updateStep = (idx, field, value) => {
    setSteps(steps.map((s, i) => i === idx ? { ...s, [field]: value } : s));
  };

  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      {/* Header bar */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {!editMode ? (
              <button onClick={() => setEditMode(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold"
                      style={{ backgroundColor: C.navy, color: 'white' }}>
                <Cog size={14} />تحرير
              </button>
            ) : (
              <>
                <button onClick={() => onSave({ ...workflow, name, description, steps })}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold"
                        style={{ backgroundColor: C.green, color: 'white' }}>
                  <Save size={14} />حفظ
                </button>
                <button onClick={() => { setSteps(workflow.steps); setEditMode(false); }}
                        className="px-3 py-2 rounded-lg text-sm font-medium"
                        style={{ color: C.muted, border: `1px solid ${C.rule}` }}>الغاء</button>
              </>
            )}
            <button onClick={onBack}
                    className="px-3 py-2 rounded-lg text-sm font-medium"
                    style={{ color: C.muted, border: `1px solid ${C.rule}` }}>← العودة</button>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              {editMode ? (
                <input value={name} onChange={e => setName(e.target.value)}
                       className="text-lg font-bold outline-none text-right bg-transparent border-b-2"
                       style={{ color: C.navy, borderColor: C.amber }} dir="rtl" />
              ) : (
                <h2 className="text-lg font-bold" style={{ color: C.navy }}>{name}</h2>
              )}
              <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>{workflow.id} · {cat.label}</div>
            </div>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: cat.color, color: 'white' }}>
              <CatIcon size={22} />
            </div>
          </div>
        </div>

        {editMode ? (
          <textarea value={description} onChange={e => setDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none resize-none"
                    style={{ borderColor: C.rule, color: C.ink }} rows={2} dir="rtl" />
        ) : (
          <p className="text-sm text-right" style={{ color: C.muted }}>{description}</p>
        )}

        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="p-3 rounded-lg text-right" style={{ backgroundColor: C.ruleLt }}>
            <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>TRIGGER</div>
            <div className="text-sm font-bold" style={{ color: C.ink }}>{workflow.trigger}</div>
          </div>
          <div className="p-3 rounded-lg text-right" style={{ backgroundColor: C.ruleLt }}>
            <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>ESCALATION</div>
            <div className="text-sm font-bold" style={{ color: C.ink }}>{workflow.escalation.hours} ساعة → {workflow.escalation.escalateTo}</div>
          </div>
          <div className="p-3 rounded-lg text-right" style={{ backgroundColor: C.ruleLt }}>
            <div className="text-xs" style={{ color: C.muted, fontFamily: MONO }}>STATUS</div>
            <div className="flex items-center justify-end gap-2">
              <span className="text-sm font-bold" style={{ color: workflow.active ? C.green : C.muted }}>
                {workflow.active ? 'نشط' : 'متوقف'}
              </span>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: workflow.active ? C.green : C.muted }} />
            </div>
          </div>
        </div>
      </div>

      {/* Steps builder */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <div className="flex items-center justify-between mb-5">
          <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ WORKFLOW STEPS · {steps.length} ]</div>
          <h3 className="font-bold" style={{ color: C.navy }}>خطوات سير العمل</h3>
        </div>

        <div className="space-y-2">
          {steps.map((step, idx) => {
            const StepIcon = stepTypeIcons[step.type] || FileText;
            return (
              <div key={idx} className="flex items-center gap-3">
                {/* Step number */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                     style={{ backgroundColor: cat.color }}>{idx + 1}</div>

                {/* Step card */}
                <div className="flex-1 p-3 rounded-lg border" style={{ borderColor: C.rule, backgroundColor: 'white' }}>
                  <div className="flex items-center justify-between">
                    {editMode && (
                      <div className="flex items-center gap-1">
                        <button onClick={() => moveStep(idx, -1)} disabled={idx === 0}
                                className="p-1 rounded hover:bg-stone-100 disabled:opacity-30">
                          <ChevronUp size={14} style={{ color: C.muted }} />
                        </button>
                        <button onClick={() => moveStep(idx, 1)} disabled={idx === steps.length - 1}
                                className="p-1 rounded hover:bg-stone-100 disabled:opacity-30">
                          <ChevronDown size={14} style={{ color: C.muted }} />
                        </button>
                        <button onClick={() => deleteStep(idx)}
                                className="p-1 rounded hover:bg-red-50">
                          <Trash2 size={14} style={{ color: C.red }} />
                        </button>
                      </div>
                    )}
                    <div className="flex-1 mx-3 text-right">
                      {editMode ? (
                        <>
                          <input value={step.label} onChange={e => updateStep(idx, 'label', e.target.value)}
                                 className="text-sm font-bold outline-none w-full text-right bg-transparent border-b"
                                 style={{ color: C.ink, borderColor: C.rule }} dir="rtl" />
                          <div className="flex items-center justify-end gap-2 mt-1">
                            <input value={step.actor} onChange={e => updateStep(idx, 'actor', e.target.value)}
                                   className="text-xs outline-none text-right bg-transparent border-b"
                                   style={{ color: C.muted, borderColor: C.rule, minWidth: 120 }} dir="rtl" />
                            <select value={step.type} onChange={e => updateStep(idx, 'type', e.target.value)}
                                    className="text-xs px-2 py-1 rounded border outline-none"
                                    style={{ color: C.muted, borderColor: C.rule }}>
                              {Object.keys(stepTypeIcons).map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-sm font-bold" style={{ color: C.ink }}>{step.label}</div>
                          <div className="text-xs mt-0.5" style={{ color: C.muted }}>
                            <span style={{ fontFamily: MONO }}>{step.type}</span> · {step.actor}
                          </div>
                        </>
                      )}
                    </div>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                         style={{ backgroundColor: cat.color + '15', color: cat.color }}>
                      <StepIcon size={16} />
                    </div>
                  </div>
                </div>

                {/* Arrow to next step */}
                {idx < steps.length - 1 && (
                  <div className="absolute mr-5" style={{ marginTop: 70 }}>
                    <ArrowRight size={14} style={{ color: C.muted }} className="rotate-90" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {editMode && (
          <button onClick={addStep}
                  className="mt-3 w-full p-3 rounded-lg border-2 border-dashed flex items-center justify-center gap-2 text-sm font-bold transition-all hover:bg-stone-50"
                  style={{ borderColor: cat.color, color: cat.color }}>
            <Plus size={16} />
            <span>اضافة خطوة جديدة</span>
          </button>
        )}
      </div>

      {/* Step types reference */}
      <div className="bg-white rounded-xl border p-5 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <SectionHeader eyebrow="[ STEP TYPES · REFERENCE ]" title="انواع الخطوات المتاحة" />
        <div className="grid grid-cols-4 gap-2">
          {Object.entries(stepTypeIcons).slice(0, 12).map(([type, Icon]) => (
            <div key={type} className="p-2 rounded-lg flex items-center gap-2" style={{ backgroundColor: C.ruleLt }}>
              <Icon size={14} style={{ color: C.navy }} />
              <span className="text-xs font-bold" style={{ color: C.ink, fontFamily: MONO }}>{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Need icons for workflows page

// ============ MODULES PAGE ============
function ModulesPage() {
  return (
    <div className="p-6 space-y-5" style={{ backgroundColor: C.cream }}>
      <div className="bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <div className="grid grid-cols-3 gap-6 text-right">
          <div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ TOTAL ]</div>
            <div className="text-3xl font-bold" style={{ color: C.navy }}>{MODULES.reduce((s, m) => s + m.items.length, 0)}</div>
            <div className="text-sm" style={{ color: C.muted }}>وحدة متاحة في المنصة</div>
          </div>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ ACTIVE ]</div>
            <div className="text-3xl font-bold" style={{ color: C.green }}>{MODULES.reduce((s, m) => s + m.activeCount, 0)}</div>
            <div className="text-sm" style={{ color: C.muted }}>وحدة مفعلة لمنشاتك</div>
          </div>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ CATEGORIES ]</div>
            <div className="text-3xl font-bold" style={{ color: C.amber }}>{MODULES.length}</div>
            <div className="text-sm" style={{ color: C.muted }}>فئات وظيفية</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {MODULES.map((cat, i) => {
          const Icon = cat.icon;
          const activeRatio = (cat.activeCount / cat.items.length) * 100;
          return (
            <div key={i} className="bg-white rounded-xl border overflow-hidden relative transition-all hover:shadow-md"
                 style={{ borderColor: C.rule }}>
              <CornerBrackets opacity={0.15} />
              <div className="px-5 py-4 flex items-center justify-between" style={{ backgroundColor: cat.color }}>
                <div className="text-white text-xs font-bold" style={{ fontFamily: MONO }}>
                  {cat.activeCount} / {cat.items.length}
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-bold">{cat.category}</h3>
                  <Icon size={20} className="text-white" />
                </div>
              </div>
              <div className="px-5 py-4 space-y-2">
                {cat.items.slice(0, 6).map((item, j) => {
                  const isActive = j < cat.activeCount;
                  return (
                    <div key={j} className="flex items-center justify-between text-sm py-1">
                      {isActive
                        ? <CheckCircle2 size={14} style={{ color: C.green }} />
                        : <div className="w-3.5 h-3.5 rounded-full border-2" style={{ borderColor: C.ruleLt }} />}
                      <span style={{ color: isActive ? C.ink : C.muted, fontWeight: isActive ? 500 : 400 }}>{item}</span>
                    </div>
                  );
                })}
                {cat.items.length > 6 && (
                  <div className="text-xs pt-1 text-right" style={{ color: C.muted }}>
                    + {cat.items.length - 6} وحدة اضافية
                  </div>
                )}
              </div>
              <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: C.ruleLt }}>
                <button className="text-xs font-bold" style={{ color: cat.color }}>تفاصيل ←</button>
                <div className="flex items-center gap-2 text-xs" style={{ color: C.muted }}>
                  <span>{activeRatio.toFixed(0)}٪ مفعل</span>
                  <div className="w-16 h-1 rounded-full overflow-hidden" style={{ backgroundColor: C.ruleLt }}>
                    <div className="h-full" style={{ width: `${activeRatio}%`, backgroundColor: cat.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ REPORTS PAGE ============
function ReportsPage() {
  return (
    <div className="p-6" style={{ backgroundColor: C.cream }}>
      <div className="bg-white rounded-xl border p-12 text-center relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <BarChart3 size={48} className="mx-auto mb-4" style={{ color: C.amber }} />
        <div style={{ fontFamily: MONO, fontSize: 11, color: C.muted, letterSpacing: '0.1em', marginBottom: 8 }}>
          [ MODULE · COMING SOON ]
        </div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: C.navy }}>التقارير والتحليلات</h2>
        <p className="text-sm max-w-md mx-auto" style={{ color: C.muted }}>
          سيتم اطلاق وحدة التقارير المتقدمة قريبا - تقارير الامتثال، تحليل الاتجاهات،
          مقارنات قطاعية، وتقارير مخصصة لكل مشغل.
        </p>
      </div>
    </div>
  );
}

// ============ MAIN APP ============
export default function App() {
  const [page, setPage] = useState('dashboard');
  const [permits, setPermits] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [interventions, setInterventions] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let p = loadFromStorage('itmaen_permits', null);
    let i = loadFromStorage('itmaen_incidents', null);
    let intv = loadFromStorage('itmaen_interventions', null);
    let wf = loadFromStorage('itmaen_workflows', null);

    if (!p) { p = SEED_PERMITS; saveToStorage('itmaen_permits', p); }
    if (!i) { i = SEED_INCIDENTS; saveToStorage('itmaen_incidents', i); }
    if (!intv) { intv = SEED_INTERVENTIONS; saveToStorage('itmaen_interventions', intv); }
    if (!wf) { wf = SEED_WORKFLOWS; saveToStorage('itmaen_workflows', wf); }

    setPermits(p);
    setIncidents(i);
    setInterventions(intv);
    setWorkflows(wf);
    setLoading(false);
  }, []);

  const addPermit = (data) => {
    const newPermits = [data, ...permits];
    setPermits(newPermits);
    saveToStorage('itmaen_permits', newPermits);
  };

  const updateWorkflows = (newWorkflows) => {
    setWorkflows(newWorkflows);
    saveToStorage('itmaen_workflows', newWorkflows);
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: C.cream }}>
        <div className="text-center">
          <LogoMark size={60} />
          <div className="mt-4 text-sm" style={{ color: C.muted, fontFamily: MONO }}>تحميل ...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-row-reverse h-screen overflow-hidden" dir="rtl">
      <Sidebar page={page} setPage={setPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar page={page} />
        <div className="flex-1 overflow-y-auto">
          {page === 'dashboard'     && <DashboardPage permits={permits} incidents={incidents} interventions={interventions} />}
          {page === 'hse-ms'        && <HSEMSPage />}
          {page === 'permits'       && <PermitsPage permits={permits} addPermit={addPermit} />}
          {page === 'incidents'     && <IncidentsPage incidents={incidents} />}
          {page === 'interventions' && <InterventionsPage interventions={interventions} />}
          {page === 'training'      && <TrainingPage />}
          {page === 'workflows'     && <WorkflowsPage workflows={workflows} setWorkflows={updateWorkflows} />}
          {page === 'modules'       && <ModulesPage />}
          {page === 'reports'       && <ReportsPage />}
        </div>
      </div>
    </div>
  );
}
