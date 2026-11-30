// All visible copy lives here. Turkish is the default locale (served at "/"),
// English is served at "/en". Keep both objects in the same shape.

const EMAIL = 'ugur@seker.dev'
const LINKEDIN = 'https://www.linkedin.com/in/ugur-seker/'

export const SITE_URL = 'https://www.seker.dev'

export const links = { email: EMAIL, mailto: `mailto:${EMAIL}`, linkedin: LINKEDIN }

const skillGroups = {
  tr: [
    { title: 'Arayüz', items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'TailwindCSS', 'Sass', 'Storybook', 'Radix UI', 'Ant Design', 'Headless UI'] },
    { title: 'Veri ve state', items: ['Redux Toolkit', 'RTK Query', 'Zustand', 'TanStack Query', 'REST API', 'WebSocket', 'React Hook Form'] },
    { title: 'Test ve performans', items: ['Vitest', 'Playwright', 'Lighthouse', 'Core Web Vitals', 'SSR / SSG', 'ESLint'] },
    { title: 'Araçlar', items: ['Vite', 'Docker', 'GitLab CI', 'Jenkins', 'Git', 'Figma', 'Jira'] },
  ],
  en: [
    { title: 'Interface', items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'TailwindCSS', 'Sass', 'Storybook', 'Radix UI', 'Ant Design', 'Headless UI'] },
    { title: 'Data and state', items: ['Redux Toolkit', 'RTK Query', 'Zustand', 'TanStack Query', 'REST APIs', 'WebSocket', 'React Hook Form'] },
    { title: 'Testing and performance', items: ['Vitest', 'Playwright', 'Lighthouse', 'Core Web Vitals', 'SSR / SSG', 'ESLint'] },
    { title: 'Tooling', items: ['Vite', 'Docker', 'GitLab CI', 'Jenkins', 'Git', 'Figma', 'Jira'] },
  ],
}

const marquee = ['React', 'Next.js', 'TypeScript', 'Design Systems', 'Open Banking', 'WebSocket', 'TailwindCSS', 'Vitest', 'Performance']

export const content = {
  tr: {
    locale: 'tr',
    meta: {
      title: 'Uğur Şeker | Senior Frontend Developer',
      description:
        'Uğur Şeker, React, Next.js ve TypeScript ile fintech ve OTT ürünleri geliştiren Senior Frontend Developer. Açık bankacılık, design system ve web performansı.',
    },
    skipLink: 'İçeriğe geç',
    nav: { label: 'Ana menü', work: 'İşler', products: 'Ürünler', experience: 'Deneyim', skills: 'Yetenekler', contact: 'İletişim' },
    langLabel: 'Dil seçimi',
    cta: { contact: 'İletişime geç', experience: 'Deneyimim' },
    hero: {
      role: 'Senior Frontend Developer',
      greeting: 'Merhaba, ben',
      name: 'Uğur.',
      sub: '5+ yıldır React, Next.js ve TypeScript ile fintech ve medya ürünleri için hızlı, güvenilir arayüzler geliştiriyorum.',
      memojiAlt: 'Başparmağını kaldıran Uğur Şeker memojisi',
    },
    work: {
      title: 'Öne çıkan işler',
      sub: 'Fintech\'ten yayıncılığa, ölçülebilir sonuç bıraktığım işlerden birkaçı.',
      featured: {
        company: 'HangiPara',
        title: 'Açık bankacılık ve POS platformu',
        body: 'TCMB ve bağımsız denetimlerden başarıyla geçen yeni ödeme platformunun açık bankacılık, POS ve üye işyeri altyapısında rol aldım.',
        stat: { value: 4, suffix: '', label: 'banka entegrasyonu' },
        chips: ['3 uygulama', '%80+ test coverage', 'TCMB denetimi'],
      },
      tiles: [
        { key: 'ds', company: 'HangiKredi', stat: { value: 4, label: 'projede kullanılıyor' }, title: 'Design system ve UI kit', body: 'Sıfırdan tasarlayıp geliştirdim, ortak bileşenleri Vitest testleriyle güvence altına aldım.' },
        { key: 'migration', company: 'HangiKredi', stat: { prefix: '%', value: 50, label: 'daha hızlı sayfa açılışı' }, title: 'Modern stack geçişi', body: '3 eski uygulamanın Next.js, TypeScript ve TanStack Query geçişine yön verdim.' },
        { key: 'ws', company: 'HangiKredi', stat: { value: 3, suffix: 'x', label: 'daha hızlı onay' }, title: 'Gerçek zamanlı onay', body: 'Polling yerine WebSocket: onay süresi yaklaşık 30 saniyeden 10 saniyeye indi.' },
        { key: 'blutv', company: 'BluTV', stat: { prefix: '%', value: 30, label: 'Lighthouse iyileşmesi' }, title: 'OTT performansı', body: 'En yüksek trafikli ziyaretçi sayfalarında LCP, FCP ve CLS metriklerini iyileştirdim.' },
        { key: 'kalan', company: 'Kişisel proje', statText: 'iOS', statLabel: 'uygulaması', title: 'Kalan', body: 'Garanti, belge, abonelik ve son kullanma tarihlerini takip eden kendi uygulamam.', link: { href: '/tilldue/support', label: 'Destek sayfası' } },
      ],
    },
    products: {
      title: 'Geliştirdiğim ürünler',
      sub: 'HangiPara, HangiKredi, BluTV ve Desap\'ta geliştirdiğim ürünlerden bazıları.',
      newTab: 'yeni sekmede açılır',
      items: [
        { key: 'hangipara', company: 'HangiPara', title: 'hangipara.com.tr', body: 'HangiPara\'nın açık bankacılık, dijital cüzdan ve POS ürünlerini anlatan web sitesi.', tags: ['Web sitesi', 'Fintech'], href: 'https://hangipara.com.tr' },
        { key: 'hp-backoffice', company: 'HangiPara', title: 'Back-office', body: 'HangiPara ekibinin açık bankacılık, cüzdan ve POS operasyonlarını yönettiği iç yönetim paneli.', tags: ['Back-office', 'Fintech'] },
        { key: 'hp-merchant', company: 'HangiPara', title: 'Merchant Portal', body: 'Üye işyerlerinin POS işlemlerini ve hesaplarını takip ettiği portal. React, TypeScript ve RTK Query ile geliştirdim.', tags: ['POS', 'Fintech'] },
        { key: 'remote', company: 'HangiKredi', title: 'Uzaktan müşteri edinimi', body: 'Kullanıcıların şubeye gitmeden HangiKredi üzerinden banka müşterisi olabildiği akış.', tags: ['Onboarding', 'Bankacılık'], href: 'https://www.hangikredi.com/uzaktan-musteri-edinimi' },
        { key: 'retiree', company: 'HangiKredi', title: 'Emekli bankacılığı', body: 'Emeklilerin bankaların maaş promosyonu ve avantajlarını karşılaştırabildiği ürün.', tags: ['Karşılaştırma', 'Bankacılık'], href: 'https://www.hangikredi.com/emekli-bankaciligi' },
        { key: 'report', company: 'HangiKredi', title: 'Finansal rapor', body: 'Kredi sağlığını analiz edip hangi bankalardan hangi onay olasılığıyla kredi ve kart limiti alınabileceğini gösteren rapor.', tags: ['Kredi notu', 'Raporlama'], href: 'https://www.hangikredi.com/kredi-notu' },
        { key: 'games', company: 'HangiKredi', title: 'HangiOyun', body: 'HangiKredi mobil uygulamasındaki HangiOyun bölümü için web tabanlı oyunlar; uygulama içinde WebView ile açılıyor.', tags: ['Oyun', 'WebView', 'Mobil'] },
        { key: 'blutv-player', company: 'BluTV', title: 'Video ve canlı yayın oynatıcısı', body: 'Dizi, film ve canlı yayınlar için TheoPlayer tabanlı oynatıcının yapılandırması, entegrasyonu ve oynatma deneyimi geliştirmeleri.', tags: ['Video', 'Canlı yayın'] },
        { key: 'blutv-web', company: 'BluTV', title: 'Ziyaretçi ve kampanya sayfaları', body: 'Lighthouse metriklerini %30 iyileştirdiğim ziyaretçi sayfaları, kupon ve iş birlikleri sayfaları, sosyal giriş akışı.', tags: ['OTT', 'Performans'] },
        { key: 'mindspace', company: 'Desap Enterprises', title: 'MindSpace back-office', body: 'Ruh sağlığı destek platformu MindSpace için 10 kişilik ekibin kullandığı, React ve Ant Design ile sıfırdan geliştirdiğim yönetim paneli.', tags: ['Back-office', 'Sağlık'] },
      ],
    },
    experience: {
      title: 'Deneyim',
      present: 'Günümüz',
      items: [
        {
          company: 'HangiPara', role: 'Senior Frontend Developer', start: '10/2024', end: '11/2026',
          desc: 'Bireysel ve kurumsal kullanıcılar için açık bankacılık, dijital cüzdan ve POS platformu.',
          points: [
            'TCMB ve bağımsız denetim şirketlerinin denetimlerinden geçen açık bankacılık, POS ve üye işyeri altyapısında rol aldım.',
            'hangipara.com.tr, back-office ve POS merchant panelini geliştirdim; 4 bankanın açık bankacılık API\'lerini entegre ettim.',
            'Cüzdan ve ödeme mantığında en az %80 coverage ile Vitest\'i ekibe kazandırdım. Yazdığım dokümantasyonla yeni geliştiriciler ilk haftada adapte oldu.',
          ],
        },
        {
          company: 'HangiKredi', role: 'Frontend Developer', start: '10/2023', end: '02/2026',
          desc: '2006\'dan beri 20+ bankanın 60+ teklifini karşılaştıran bankacılık ürünü platformu.',
          points: [
            '4 projede kullanılan design system ve UI kit\'i sıfırdan tasarlayıp geliştirdim.',
            '3 eski uygulamanın Next.js, TypeScript, TailwindCSS, Zustand ve TanStack Query geçişine yön verdim; sayfa açılışında %50 iyileşme sağladık.',
            'WebSocket tabanlı gerçek zamanlı onay sistemiyle onay süresini yaklaşık 30 saniyeden 10 saniyeye indirdim.',
            'Uzaktan müşteri edinimi, emekli bankacılığı ve finansal rapor ürünlerini, mobil uygulamadaki HangiOyun oyunlarını geliştirdim.',
          ],
        },
        {
          company: 'BluTV', role: 'Frontend Developer', start: '08/2021', end: '10/2023',
          desc: 'Warner Bros. bünyesindeki dizi, film ve canlı yayın platformu.',
          points: [
            'En yüksek trafikli ziyaretçi sayfalarında Lighthouse performans metriklerini %30 iyileştirdim.',
            'TailwindCSS\'i projeye kazandırdım ve 8 ortak bileşeni Headless UI ile yeniden yazdım.',
            'TheoPlayer tabanlı video ve canlı yayın oynatıcısının yapılandırması ve entegrasyonuyla oynatma deneyimini iyileştirdim.',
          ],
        },
        {
          company: 'Desap Enterprises', role: 'Junior Frontend Developer', start: '06/2020', end: '12/2020',
          desc: 'MindSpace: çocuk ve gençlere erken müdahale sunan ruh sağlığı destek platformu.',
          points: [
            '10 kişilik ekibin kullandığı back-office uygulamasını React, Context API ve Ant Design ile sıfırdan geliştirdim.',
          ],
        },
      ],
    },
    skills: { title: 'Yetenekler', groups: skillGroups.tr, marquee },
    contact: {
      title: 'Bir sonraki ürünü birlikte geliştirelim.',
      sub: 'Proje, iş birliği ya da sadece merhaba demek için yazabilirsin. En hızlı e-postayla dönüyorum.',
    },
    footer: { rights: 'Uğur Şeker' },
  },

  en: {
    locale: 'en',
    meta: {
      title: 'Uğur Şeker | Senior Frontend Developer',
      description:
        'Uğur Şeker is a Senior Frontend Developer building fintech and OTT products with React, Next.js and TypeScript. Open banking, design systems and web performance.',
    },
    skipLink: 'Skip to content',
    nav: { label: 'Main', work: 'Work', products: 'Products', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    langLabel: 'Language',
    cta: { contact: 'Get in touch', experience: 'My experience' },
    hero: {
      role: 'Senior Frontend Developer',
      greeting: 'Hi, I\'m',
      name: 'Uğur.',
      sub: 'For 5+ years I have been building fast, reliable interfaces for fintech and media products with React, Next.js and TypeScript.',
      memojiAlt: 'Memoji of Uğur Şeker giving a thumbs up',
    },
    work: {
      title: 'Selected work',
      sub: 'A few projects from fintech to streaming where the results are measurable.',
      featured: {
        company: 'HangiPara',
        title: 'Open banking and POS platform',
        body: 'Helped build the open banking, POS and merchant infrastructure of a new payment platform that passed Central Bank of Türkiye and independent audits.',
        stat: { value: 4, suffix: '', label: 'bank integrations' },
        chips: ['3 applications', '80%+ test coverage', 'CBRT audited'],
      },
      tiles: [
        { key: 'ds', company: 'HangiKredi', stat: { value: 4, label: 'projects use it' }, title: 'Design system and UI kit', body: 'Designed and built it from scratch, with shared components covered by Vitest tests.' },
        { key: 'migration', company: 'HangiKredi', stat: { value: 50, suffix: '%', label: 'faster page loads' }, title: 'Modern stack migration', body: 'Drove the move of 3 legacy apps to Next.js, TypeScript and TanStack Query.' },
        { key: 'ws', company: 'HangiKredi', stat: { value: 3, suffix: 'x', label: 'faster approvals' }, title: 'Real-time approvals', body: 'WebSocket instead of polling: approval time dropped from about 30 to 10 seconds.' },
        { key: 'blutv', company: 'BluTV', stat: { value: 30, suffix: '%', label: 'Lighthouse gain' }, title: 'OTT performance', body: 'Improved LCP, FCP and CLS on the highest-traffic guest-facing pages.' },
        { key: 'kalan', company: 'Side project', statText: 'iOS', statLabel: 'app', title: 'Kalan', body: 'My own app for tracking warranties, documents, subscriptions and expiry dates.', link: { href: '/tilldue/support', label: 'Support page' } },
      ],
    },
    products: {
      title: 'Products I built',
      sub: 'Some of the products I built at HangiPara, HangiKredi, BluTV and Desap.',
      newTab: 'opens in a new tab',
      items: [
        { key: 'hangipara', company: 'HangiPara', title: 'hangipara.com.tr', body: 'Website presenting HangiPara\'s open banking, digital wallet and POS products.', tags: ['Website', 'Fintech'], href: 'https://hangipara.com.tr' },
        { key: 'hp-backoffice', company: 'HangiPara', title: 'Back-office', body: 'Internal admin panel where the HangiPara team manages open banking, wallet and POS operations.', tags: ['Back-office', 'Fintech'] },
        { key: 'hp-merchant', company: 'HangiPara', title: 'Merchant Portal', body: 'Portal where merchants track their POS transactions and accounts. Built with React, TypeScript and RTK Query.', tags: ['POS', 'Fintech'] },
        { key: 'remote', company: 'HangiKredi', title: 'Remote customer onboarding', body: 'A flow that lets users become bank customers through HangiKredi without visiting a branch.', tags: ['Onboarding', 'Banking'], href: 'https://www.hangikredi.com/uzaktan-musteri-edinimi' },
        { key: 'retiree', company: 'HangiKredi', title: 'Retiree banking', body: 'A product where retirees compare banks\' pension promotions and benefits.', tags: ['Comparison', 'Banking'], href: 'https://www.hangikredi.com/emekli-bankaciligi' },
        { key: 'report', company: 'HangiKredi', title: 'Financial report', body: 'A report that analyses credit health and shows which banks are likely to approve a loan and what card limits to expect.', tags: ['Credit score', 'Reporting'], href: 'https://www.hangikredi.com/kredi-notu' },
        { key: 'games', company: 'HangiKredi', title: 'HangiOyun', body: 'Web-based games for the HangiOyun section of the HangiKredi mobile app, opened inside the app via WebView.', tags: ['Games', 'WebView', 'Mobile'] },
        { key: 'blutv-player', company: 'BluTV', title: 'Video and live stream player', body: 'Configuration, integration and playback improvements for the TheoPlayer-based player behind series, films and live streams.', tags: ['Video', 'Live streaming'] },
        { key: 'blutv-web', company: 'BluTV', title: 'Guest and campaign pages', body: 'Guest-facing pages with 30% better Lighthouse metrics, the coupon and collaborations pages and the social login flow.', tags: ['OTT', 'Performance'] },
        { key: 'mindspace', company: 'Desap Enterprises', title: 'MindSpace back-office', body: 'Admin panel for the MindSpace mental health support platform, built from scratch with React and Ant Design and used by a 10-person team.', tags: ['Back-office', 'Health'] },
      ],
    },
    experience: {
      title: 'Experience',
      present: 'Present',
      items: [
        {
          company: 'HangiPara', role: 'Senior Frontend Developer', start: '10/2024', end: '11/2026',
          desc: 'Open banking, digital wallet and POS platform for consumers and businesses.',
          points: [
            'Helped build open banking, POS and merchant infrastructure that passed Central Bank of Türkiye (CBRT) and independent audits.',
            'Built hangipara.com.tr, the back-office and the POS merchant panel, and integrated open banking APIs from 4 banks.',
            'Introduced Vitest with at least 80% coverage on wallet and payment logic. My documentation got new developers productive within their first week.',
          ],
        },
        {
          company: 'HangiKredi', role: 'Frontend Developer', start: '10/2023', end: '02/2026',
          desc: 'Banking product comparison platform since 2006, comparing 60+ offers from 20+ banks.',
          points: [
            'Designed and built a design system and UI kit from scratch, adopted across 4 projects.',
            'Drove the migration of 3 legacy apps to Next.js, TypeScript, TailwindCSS, Zustand and TanStack Query, with 50% faster page loads.',
            'Built a WebSocket-based real-time approval system that cut approval time from about 30 to 10 seconds.',
            'Built the remote customer onboarding, retiree banking and financial report products, plus the HangiOyun games in the mobile app.',
          ],
        },
        {
          company: 'BluTV', role: 'Frontend Developer', start: '08/2021', end: '10/2023',
          desc: 'Series, film and live streaming platform owned by Warner Bros.',
          points: [
            'Improved Lighthouse performance metrics by 30% on the highest-traffic guest-facing pages.',
            'Introduced TailwindCSS and rebuilt 8 shared UI components with Headless UI.',
            'Improved playback through configuration and integration of the TheoPlayer-based video and live stream player.',
          ],
        },
        {
          company: 'Desap Enterprises', role: 'Junior Frontend Developer', start: '06/2020', end: '12/2020',
          desc: 'MindSpace: a mental health support platform offering early intervention for children and young people.',
          points: [
            'Built the back-office app used by a 10-person team from the ground up with React, Context API and Ant Design.',
          ],
        },
      ],
    },
    skills: { title: 'Skills', groups: skillGroups.en, marquee },
    contact: {
      title: 'Let\'s build the next product together.',
      sub: 'Write to me about a project, a collaboration or just to say hello. Email is the fastest way to reach me.',
    },
    footer: { rights: 'Uğur Şeker' },
  },
}

export function buildMetadata(locale) {
  const t = content[locale]
  const path = locale === 'tr' ? '/' : '/en'
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: path, languages: { tr: '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: path,
      siteName: 'seker.dev',
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description },
  }
}
