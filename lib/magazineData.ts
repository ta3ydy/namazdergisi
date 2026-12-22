export type TabId = 'page1' | 'page2' | 'games' | 'plan';

export interface PrayerTimeInfo {
  id: 'sabah' | 'ogle' | 'ikindi' | 'aksam' | 'yatsi';
  name: string;
  timeHint: string;
  rekat: string;
  description: string;
  surfaceClass: string;
  activeBorderClass: string;
  textClass: string;
  accentHex: string;
}

export interface NamazCondition {
  id: string;
  number: number;
  category: 'before' | 'inside';
  title: string;
  term: string;
  tip: string;
  shortHint: string;
}

export interface BenefitItem {
  id: 'time' | 'clean' | 'peace' | 'brotherhood';
  title: string;
  summary: string;
  detail: string;
  cardBg: string;
  accentText: string;
  buttonClass: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PlanTask {
  id: string;
  label: string;
}

export interface PlanStage {
  id: string;
  days: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentText: string;
  barColor: string;
  tasks: PlanTask[];
}

export interface ObservationNotes {
  vakit: string;
  beforeNotes: string;
  duringNotes: string;
  afterNotes: string;
  updatedAt?: string;
}

export interface InterviewEntry {
  id: string;
  question: string;
  answer: string;
}

export interface InterviewData {
  interviewee: string;
  entries: InterviewEntry[];
}

export const PRAYER_TIMES: PrayerTimeInfo[] = [
  {
    id: 'sabah',
    name: 'Sabah',
    timeHint: 'Güneş doğmadan önce',
    rekat: '4 rekât',
    description:
      'Güne taze, enerjik ve şükür dolu bir başlangıç yapmamızı sağlar. Gökyüzü yeni aydınlanırken kalbimiz huzurla dolar.',
    surfaceClass: 'bg-sky-50 border-sky-200',
    activeBorderClass: 'ring-2 ring-sky-400 shadow-md',
    textClass: 'text-sky-800',
    accentHex: '#0EA5E9',
  },
  {
    id: 'ogle',
    name: 'Öğle',
    timeHint: 'Güneş tam tepedeyken',
    rekat: '10 rekât',
    description:
      'Gün ortasında kısa bir mola verip dinlenmemizi ve günümüzü daha güzel planlamamızı hatırlatır.',
    surfaceClass: 'bg-amber-50 border-amber-200',
    activeBorderClass: 'ring-2 ring-amber-400 shadow-md',
    textClass: 'text-amber-800',
    accentHex: '#F59E0B',
  },
  {
    id: 'ikindi',
    name: 'İkindi',
    timeHint: 'Öğleden sonra',
    rekat: '8 rekât',
    description:
      'Günün yorgunluğunu üzerimizden atmamıza ve akşam öncesinde yeniden odaklanmamıza yardımcı olur.',
    surfaceClass: 'bg-orange-50 border-orange-200',
    activeBorderClass: 'ring-2 ring-orange-400 shadow-md',
    textClass: 'text-orange-800',
    accentHex: '#F97316',
  },
  {
    id: 'aksam',
    name: 'Akşam',
    timeHint: 'Güneş batınca',
    rekat: '5 rekât',
    description:
      'Günün bitişini karşılar ve ailemizle birlikte geçirilen sıcak akşam saatlerine huzur katar.',
    surfaceClass: 'bg-rose-50 border-rose-200',
    activeBorderClass: 'ring-2 ring-rose-400 shadow-md',
    textClass: 'text-rose-800',
    accentHex: '#F43F5E',
  },
  {
    id: 'yatsi',
    name: 'Yatsı',
    timeHint: 'Gece karanlığı çökünce',
    rekat: '13 rekât',
    description:
      'Uykudan önce bütün gün için Allah’a teşekkür edip rahat ve huzurlu bir uykuya hazırlanmamızı sağlar.',
    surfaceClass: 'bg-teal-50 border-teal-200',
    activeBorderClass: 'ring-2 ring-teal-500 shadow-md',
    textClass: 'text-teal-800',
    accentHex: '#0D9488',
  },
];

export const NAMAZ_CONDITIONS: NamazCondition[] = [
  {
    id: 'b1',
    number: 1,
    category: 'before',
    title: 'Abdest almak',
    term: 'Hadesten Taharet',
    tip: 'Namazdan önce ellerimizi, yüzümüzü, kollarımızı ve ayaklarımızı güzelce yıkayarak manevi temizlik yaparız.',
    shortHint: 'Su ile hazırlanıp temizlenmek',
  },
  {
    id: 'b2',
    number: 2,
    category: 'before',
    title: 'Temiz olmak',
    term: 'Necasetten Taharet',
    tip: 'Hem bedenimizin hem kıyafetlerimizin hem de namaz kılacağımız seccadenin temiz olmasına dikkat ederiz.',
    shortHint: 'Beden, giysi ve yer temizliği',
  },
  {
    id: 'b3',
    number: 3,
    category: 'before',
    title: 'Uygun giyinmek',
    term: 'Setr-i Avret',
    tip: 'Allah’ın huzuruna çıkarken özenli, derli toplu ve dinimize uygun kıyafetler giyeriz.',
    shortHint: 'Özenli ve uygun örtünmek',
  },
  {
    id: 'b4',
    number: 4,
    category: 'before',
    title: 'Kıbleye dönmek',
    term: 'İstikbal-i Kıble',
    tip: 'Dünyanın neresinde olursak olalım yüzümüzü Mekke’deki Kâbe’ye doğru çeviririz.',
    shortHint: 'Yüzümüzü Kâbe’ye çevirmek',
  },
  {
    id: 'b5',
    number: 5,
    category: 'before',
    title: 'Vaktin gelmesi',
    term: 'Vakit',
    tip: 'Her namaz kendi vaktinde kılınır; örneğin ezan okunduğunda o namazın vaktinin geldiğini anlarız.',
    shortHint: 'Ezanla namaz zamanını beklemek',
  },
  {
    id: 'b6',
    number: 6,
    category: 'before',
    title: 'Niyet etmek',
    term: 'Niyet',
    tip: 'Kalbimizden hangi namazı Allah için kılacağımızı geçiririz; bu bizi namaza odaklamayı kolaylaştırır.',
    shortHint: 'Hangi namazı kılacağımıza karar vermek',
  },
  {
    id: 'i1',
    number: 1,
    category: 'inside',
    title: '“Allahu Ekber” deyip başlamak',
    term: 'İftitah Tekbiri',
    tip: 'Ellerimizi kaldırıp “Allah en büyüktür” anlamındaki tekbiri söyleyerek namaza güzel bir başlangıç yaparız.',
    shortHint: 'Tekbirle namaza giriş yapmak',
  },
  {
    id: 'i2',
    number: 2,
    category: 'inside',
    title: 'Ayakta durmak',
    term: 'Kıyam',
    tip: 'Gücümüz yettiğince saygılı bir şekilde ayakta durur ve bakışlarımızı secde edeceğimiz yere yöneltiriz.',
    shortHint: 'Namazda saygıyla ayakta beklemek',
  },
  {
    id: 'i3',
    number: 3,
    category: 'inside',
    title: 'Kur’an okumak',
    term: 'Kıraat',
    tip: 'Ayaktayken Fatiha Suresi ile birlikte ezberlediğimiz kısa bir sure veya birkaç ayeti okuruz.',
    shortHint: 'Fatiha ve sureleri okumak',
  },
  {
    id: 'i4',
    number: 4,
    category: 'inside',
    title: 'Eğilmek (Rükû)',
    term: 'Rükû',
    tip: 'Ellerimizi dizlerimize koyarak sırtımızı düz bir şekilde eğer ve üç kez “Sübhâne Rabbiyel Azîm” deriz.',
    shortHint: 'Eller dizde sırtı düzleştirip eğilmek',
  },
  {
    id: 'i5',
    number: 5,
    category: 'inside',
    title: 'Secde etmek',
    term: 'Secde',
    tip: 'Alnımızı ve burnumuzu yere koyarak Allah’a en yakın olduğumuz anı yaşar ve üç kez “Sübhâne Rabbiyel A’lâ” deriz.',
    shortHint: 'Alnı ve burnu yere koymak',
  },
  {
    id: 'i6',
    number: 6,
    category: 'inside',
    title: 'Sonunda oturmak',
    term: 'Kade-i Ahire',
    tip: 'Namazın son rekâtında oturarak Tahiyyat, Salli, Barik ve Rabbena dualarını okuyup selam veririz.',
    shortHint: 'Duaları okuyup selam için oturmak',
  },
];

export const BENEFITS_LIST: BenefitItem[] = [
  {
    id: 'time',
    title: 'Zamanı iyi kullanırız',
    summary: 'Günü beş güzel vakte bölerek daha planlı ve düzenli yaşarız.',
    detail:
      'Ders çalışmak, oyun oynamak, dinlenmek ve ailemizle vakit geçirmek için günümüzü daha dengeli ayarlamamıza yardımcı olur.',
    cardBg: 'bg-sky-50 border-sky-200',
    accentText: 'text-sky-700',
    buttonClass: 'bg-sky-100 text-sky-800 hover:bg-sky-200',
  },
  {
    id: 'clean',
    title: 'Temiz oluruz',
    summary: 'Günde birkaç kez abdest aldığımız için elimiz, yüzümüz ve çevremiz hep temiz kalır.',
    detail:
      'Sağlığımız korunur; kıyafetlerimize ve yaşadığımız alana özen gösterme alışkanlığı kazanırız.',
    cardBg: 'bg-teal-50 border-teal-200',
    accentText: 'text-teal-700',
    buttonClass: 'bg-teal-100 text-teal-800 hover:bg-teal-200',
  },
  {
    id: 'peace',
    title: 'Huzurlu oluruz',
    summary: 'Telaşlı anlarda durup nefes alır, kalbimizin sakinleştiğini hissederiz.',
    detail:
      'Allah’a şükretmek ve dua etmek bize güven, umut ve iç ferahlığı kazandırır; güzel davranışlara yönlendirir.',
    cardBg: 'bg-amber-50 border-amber-200',
    accentText: 'text-amber-800',
    buttonClass: 'bg-amber-100 text-amber-900 hover:bg-amber-200',
  },
  {
    id: 'brotherhood',
    title: 'Kardeşlik artar',
    summary: 'Camide yan yana saf tutmak sevgiyi, saygıyı ve paylaşmayı büyütür.',
    detail:
      'Büyük küçük herkesin omuz omuza durması aramızdaki dostluğu güçlendirir ve birbirimizi daha iyi tanımamızı sağlar.',
    cardBg: 'bg-rose-50 border-rose-200',
    accentText: 'text-rose-700',
    buttonClass: 'bg-rose-100 text-rose-800 hover:bg-rose-200',
  },
];

export const DEFAULT_POEM = `Günde beş vakit okunur ezan,
Namazı sever her iyi insan.
Abdest alırım, temiz olurum,
Secdeye varıp huzur bulurum.`;

export const DEFAULT_INTERVIEW: InterviewData = {
  interviewee: 'Dedem',
  entries: [
    {
      id: 'q1',
      question: 'Namaz kılmak sana ne hissettiriyor?',
      answer:
        'Abdest alıp seccadeye geçtiğimde bütün yorgunluğum gidiyor. İçimi tatlı bir huzur kaplıyor ve günüm için şükretmiş oluyorum.',
    },
    {
      id: 'q2',
      question: 'Namazı sevmek için çocuklara ne önerirsin?',
      answer:
        'Önce büyüklerin yanında keyifle gözlemleyip yavaş yavaş alışabilirler. Kısa sureleri öğrenmek de namazı çok daha anlamlı kılar.',
    },
  ],
};

export const DEFAULT_OBSERVATIONS: ObservationNotes = {
  vakit: 'Akşam',
  beforeNotes: '',
  duringNotes: '',
  afterNotes: '',
};

export const EXAMPLE_OBSERVATIONS: ObservationNotes = {
  vakit: 'Akşam',
  beforeNotes:
    'Ezan okunmadan önce abdest alındı, temiz ve rahat kıyafetler giyildi, seccade kıbleye doğru serildi ve niyet edildi.',
  duringNotes:
    '“Allahu Ekber” deyip namaza başlandı. Ayakta sureler okundu, sırt düz tutularak rükûya eğilindi ve iki kez secdeye varıldı.',
  afterNotes:
    'Son oturuşta dualar okunup sağa ve sola selam verildi. Ardından kısa bir tesbihat ve güzel bir dua edildi.',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Aşağıdakilerden hangisi namazdan ÖNCE yapılması gereken hazırlık şartlarından biridir?',
    options: [
      'Rükûya eğilmek',
      'Kıbleye dönmek',
      'Secde etmek',
      'Son oturuşta beklemek',
    ],
    correctIndex: 1,
    explanation:
      'Kıbleye dönmek (İstikbal-i Kıble) namaza başlamadan önce yapılan hazırlık şartlarından biridir.',
  },
  {
    id: 2,
    question: 'Namazda ellerimizi dizlerimize koyup sırtımızı düz bir şekilde eğmeye ne ad verilir?',
    options: ['Kıyam', 'Kıraat', 'Rükû', 'Niyet'],
    correctIndex: 2,
    explanation:
      'Ellerimizi dizlerimize koyarak eğilmeye “Rükû” denir ve rükûda üç kez “Sübhâne Rabbiyel Azîm” deriz.',
  },
  {
    id: 3,
    question: 'Günde kaç vakit farz namaz kılarız?',
    options: ['3 vakit', '4 vakit', '5 vakit', '7 vakit'],
    correctIndex: 2,
    explanation:
      'Günde beş vakit (Sabah, Öğle, İkindi, Akşam ve Yatsı) namaz kılarak günümüzü güzelce planlarız.',
  },
  {
    id: 4,
    question: 'Namazın toplam 12 şartının kaç tanesi namazdan önce, kaç tanesi namazın içindedir?',
    options: [
      '6 önce, 6 içinde',
      '4 önce, 8 içinde',
      '5 önce, 7 içinde',
      '8 önce, 4 içinde',
    ],
    correctIndex: 0,
    explanation:
      'Harika! 6 tanesi hazırlık (namazdan önce), 6 tanesi ise kılınış (namazın içinde) olmak üzere toplam 12 şart vardır.',
  },
];

export const WEEKLY_PLAN: PlanStage[] = [
  {
    id: 'stage-1',
    days: '1–2. Gün',
    title: 'Özetleme ve Araştırma',
    subtitle: 'Ünitemizi okuyup namazın temel bilgilerini not alıyoruz.',
    accentBg: 'bg-sky-100',
    accentText: 'text-sky-800',
    barColor: 'bg-sky-500',
    tasks: [
      { id: 't1', label: 'Ders kitabındaki Namaz konusunu baştan sona oku.' },
      { id: 't2', label: 'Namazın 12 şartını “Önce” ve “İçinde” olarak grupla.' },
      { id: 't3', label: 'Beş vakit namazın isimlerini ve zamanlarını gözden geçir.' },
    ],
  },
  {
    id: 'stage-2',
    days: '3–4. Gün',
    title: 'Gözlem ve Yazı Türü',
    subtitle: 'Kısa bir namaz gözlemi yapıp röportaj ve şiirimizi hazırlıyoruz.',
    accentBg: 'bg-teal-100',
    accentText: 'text-teal-800',
    barColor: 'bg-teal-500',
    tasks: [
      { id: 't4', label: 'Evde bir namaz vaktini gözlemle ve notlarını kaydet.' },
      { id: 't5', label: 'Aile büyüğünle kısa bir röportaj yap ve cevabını yaz.' },
      { id: 't6', label: 'Namaz şiirini oku veya kendi dörtlüğünü ekle.' },
    ],
  },
  {
    id: 'stage-3',
    days: '5–6. Gün',
    title: 'Faydalar ve Tasarım',
    subtitle: 'Dergimizi renklendiriyor, çizim ve oyunlarımızla tamamlıyoruz.',
    accentBg: 'bg-amber-100',
    accentText: 'text-amber-900',
    barColor: 'bg-amber-500',
    tasks: [
      { id: 't7', label: 'Namazın dört güzel faydasını inceleyip kendi cümlenle anlat.' },
      { id: 't8', label: 'Çizim alanında renkli bir cami veya seccade resmi yap.' },
      { id: 't9', label: 'Doğru Kutuya At! oyununu ve mini testi tamamla.' },
    ],
  },
  {
    id: 'stage-4',
    days: '7. Gün',
    title: 'Kontrol ve Sunum',
    subtitle: 'Son kontrolleri yapıp dergimizi sınıfta güvenle sunuyoruz!',
    accentBg: 'bg-rose-100',
    accentText: 'text-rose-800',
    barColor: 'bg-rose-500',
    tasks: [
      { id: 't10', label: 'Ad, soyad, sınıf ve numara bilgilerini kontrol et.' },
      { id: 't11', label: 'Yazım hatalarını ve eksik bölümleri gözden geçir.' },
      { id: 't12', label: 'Huzur Vakti Dergisi’ni sunmaya hazır ol!' },
    ],
  },
];
