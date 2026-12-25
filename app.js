/* LNMI Patna Web Portal - Application Script (Real LNMI Assets & Official Media) */
(function () {
  'use strict';

  const FALLBACK_CAMPUS = 'assets/campus_real.jpg';

  const HERO_SLIDES = [
    {
      title: 'Induction cum Orientation Program (AAGAAZ 2026)',
      subtitle: 'Welcoming the new batch of Management and Computer Applications students at LNMI Patna.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-13-at-17.32.09-1.jpeg',
      tag: 'Orientation 2026'
    },
    {
      title: 'Welcoming Sri Nitish Mishra, Acting Chairman',
      subtitle: 'Honourable Minister of Housing and Urban Development, and Minister of IT, Government of Bihar.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/06/sri-nitish-mishra-scaled.jpeg',
      tag: 'Leadership'
    },
    {
      title: 'Environmental Day 2026',
      subtitle: 'Green campus plantation drive and sustainability pledge at 1, Nehru Marg, Patna.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/06/Env-day-scaled.jpeg',
      tag: 'Campus Life'
    },
    {
      title: 'Placement Press Conference 2026',
      subtitle: 'Celebrating strong recruiter partnerships across banking, insurance, manufacturing, and FMCG sectors.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-16-at-11.54.32-scaled.jpeg',
      tag: 'Placements'
    },
    {
      title: 'IIRF E-Certificate (LNMI)',
      subtitle: 'Recognized among the leading management institutions in Eastern India for academic excellence.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/06/IIRF-E-Certificate-LNMI-scaled.jpg',
      tag: 'Recognition'
    },
    {
      title: 'Faculty Development Program in IIM Lucknow',
      subtitle: 'Strengthening academic pedagogy, case research, and institutional collaboration.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/02/fdp.jpeg',
      tag: 'Collaboration'
    },
    {
      title: 'Ranked Amongst Top 15 B-Schools of Eastern India',
      subtitle: 'L. N. Mishra Institute of Economic Development & Social Change, Patna.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2025/02/topranked-scaled.jpg',
      tag: 'Ranking'
    },
    {
      title: '52nd Annual Day Celebrations',
      subtitle: 'Over five decades of excellence in Management, Computer Science, Research, and Training since 1973.',
      image: 'https://www.lnmipat.ac.in/wp-content/uploads/2025/02/pic1.jpeg',
      tag: 'Heritage'
    }
  ];

  const NOTICES_DATA = {
    notices: [
      { id: 'N0', date: '20 Dec, 2026', category: 'Examination', title: 'Viva Exam Schedule 2026', detail: 'Schedule for Viva-Voce Examinations 2026 published by the Examination Department, LNMI Patna.', url: 'https://www.lnmipat.ac.in/viva-exam-schedule-2026/' },
      { id: 'N1', date: '14 Dec, 2026', category: 'Examination', title: 'Notice Regarding Mandatory Identity Proof and Admit Card During Examinations', detail: 'All examinees appearing in the Odd Semester Examinations 2026 must carry their original LNMI Identity Card and signed Admit Card to the examination hall.', url: 'https://www.lnmipat.ac.in/notice-regarding-mandatory-identity-proof-and-admit-card-during-examinations/' },
      { id: 'N2', date: '01 Dec, 2026', category: 'General', title: 'Notice: Collection of IDENTITY CARD', detail: 'Newly admitted students of the 2026 academic session are advised to collect their official Institute Identity Cards from the Reception Counter.', url: 'https://www.lnmipat.ac.in/notice-collection-of-dentity-card/' },
      { id: 'N3', date: '17 Nov, 2026', category: 'Registration', title: 'Urgent Notice: Registration at AKU', detail: 'Students who have not completed their Aryabhatta Knowledge University (AKU) registration are directed to submit required documents with original migration certificate immediately.', url: 'https://www.lnmipat.ac.in/urgent-notics-registration-at-aku/' },
      { id: 'N4', date: '12 Nov, 2026', category: 'Examination', title: 'Odd Semester Examinations schedule 2026', detail: 'Detailed timetable for Odd Semester Examinations 2026 for Management and Computer Applications programmes has been published by the Examination Cell.', url: 'https://www.lnmipat.ac.in/odd-semester-examinations-schedule-2026/' },
      { id: 'N5', date: '07 Nov, 2026', category: 'Examination', title: 'Odd Semester Examination Notice 2026', detail: 'Instructions regarding online examination form filling, examination fees, and eligibility for Odd Semester Examinations 2026.', url: 'https://www.lnmipat.ac.in/odd-semester-examination-notice-2026-2/' },
      { id: 'N6', date: '06 Nov, 2026', category: 'Admission', title: 'Admission Notice (Agribusiness Management) Date Extended till 05.12.2026', detail: 'The last date for online registration and admission to MBA (Agri Business Management) 2026 has been extended up to 05.12.2026.', url: 'https://www.lnmipat.ac.in/dmission-notice-agribusiness-management-date-extended-till-05-12-2026/' },
      { id: 'N7', date: '31 Oct, 2026', category: 'Accounts', title: 'Fee Notice -2026', detail: 'Students are notified to deposit semester fees through the ERP College Automation System within the stipulated timeline.', url: 'https://www.lnmipat.ac.in/fee-notice-2026/' },
      { id: 'N8', date: '12 Oct, 2026', category: 'Admission', title: 'Admission Notice (MBA - Agri Business Management)', detail: 'Applications are invited for admission to the MBA - Agri Business Management programme for the 2026 session.', url: 'https://www.lnmipat.ac.in/admission-notice-mba-agri-business-management/' },
      { id: 'N9', date: '08 Oct, 2026', category: 'Registration', title: 'Date Extended for Registration till 15/10/2026', detail: 'The university registration submission window has been extended till 15 October 2026.', url: 'https://www.lnmipat.ac.in/date-extended-for-registration-till-15-10-2026/' },
      { id: 'N10', date: '07 Oct, 2026', category: 'Examination', title: 'Mid Term DateSheet (odd semester 2026)', detail: 'Mid-Term internal examination schedule for all Odd Semester batches of 2026.', url: 'https://www.lnmipat.ac.in/mid-term-datesheet-odd-semester-2026/' },
      { id: 'N11', date: '23 Sep, 2026', category: 'Registration', title: 'Application form for Registration', detail: 'Download and submit the prescribed AKU Registration Application Form along with migration and marksheet copies.', url: 'https://www.lnmipat.ac.in/application-form-for-registration/' },
      { id: 'N12', date: '22 Sep, 2026', category: 'Registration', title: 'Notice for Registration', detail: 'Guidelines and checklist of documents required for university registration for newly enrolled batches.', url: 'https://www.lnmipat.ac.in/notice-for-registration/' },
      { id: 'N13', date: '02 Sep, 2026', category: 'Admission', title: 'Supplementary Walk in for Admission 2026 (10-11 Sept 2026)', detail: 'Walk-in counselling and document verification for vacant seats scheduled on 10–11 September 2026 at the LNMI campus.', url: 'https://www.lnmipat.ac.in/supplementary-walk-in-for-admission-2026-10-11-sept-2026/' },
      { id: 'N14', date: '25 Aug, 2026', category: 'Examination', title: 'Special Examination 2026 – Examination Schedule', detail: 'Schedule for Special Examination 2026 issued by the Office of the Controller of Examination.', url: 'https://www.lnmipat.ac.in/special-examination-2026-examination-schedule/' }
    ],
    tenders: [
      { id: 'T1', date: '2026', category: 'Tender', title: 'View Official Tenders Archive on lnmipat.ac.in', detail: 'Check active institutional tenders and procurement notices directly on the official LNMI Tenders portal.', url: 'https://www.lnmipat.ac.in/category/tenders/' }
    ],
    advertisement: [
      { id: 'AD1', date: '06 Nov, 2026', category: 'Advertisement', title: 'Admission Advertisement: MBA (Agri Business Management) 2026', detail: 'Official admission notification for MBA (Agri Business Management) — Autonomous Institute owned by Govt. of Bihar.', url: 'https://www.lnmipat.ac.in/category/advertisement/' }
    ],
    placement: [
      { id: 'PL1', date: '2026', category: 'Placement', title: 'Placement Partners & Brochure — Training & Placement Cell', detail: 'Key corporate recruiters include Bajaj Allianz, MRF Tyres, TATA-AIG, ICICI Bank, HDFC Bank, and Bisleri.', url: 'https://www.lnmipat.ac.in/category/placement/' }
    ],
    awards: [
      { id: 'AW1', date: '2026', category: 'Ranking', title: 'Ranked amongst Top 15 B-School of Eastern India by Times B-School Survey', detail: 'L. N. Mishra Institute of Economic Development & Social Change is ranked among Eastern India’s leading management institutes.', url: 'https://www.lnmipat.ac.in/awards-and-accolades/' },
      { id: 'AW2', date: '2026', category: 'Certificate', title: 'IIRF E-Certificate of Recognition (LNMI Patna)', detail: 'Institutional recognition certificate awarded under the Indian Institutional Ranking Framework.', url: 'https://www.lnmipat.ac.in/awards-and-accolades/' }
    ],
    archive: [
      { id: 'AR1', date: 'Archive', category: 'Archive', title: 'Visit Official LNMI Notices Archive', detail: 'Browse previous academic year circulars and event archives on lnmipat.ac.in.', url: 'https://www.lnmipat.ac.in/category/archive/' }
    ]
  };

  const FEATURED_VIDEOS = [
    { title: 'Annual Day 2025', year: '2025', category: 'Annual Function', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2025/02/pic1.jpeg', url: 'https://www.lnmipat.ac.in/video/annual-day-2025/' },
    { title: 'Film Fest 2025', year: '2025', category: 'Cultural', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-18-at-16.23.06.jpeg', url: 'https://www.lnmipat.ac.in/video/film-fest-2025/' },
    { title: 'SPIC MACAY 2024', year: '2024', category: 'Heritage & Arts', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-11-at-09.21.11.jpeg', url: 'https://www.lnmipat.ac.in/video/spic-macay-2024/' },
    { title: 'LNMI, Patna', year: '2024', category: 'Campus', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2023/03/lnmilogo-removebg-preview.png', url: 'https://www.lnmipat.ac.in/video/lnmi-patna/' },
    { title: 'Annual Day 2024', year: '2024', category: 'Annual Function', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2023/08/WhatsApp-Image-2023-08-29-at-3.39.39-PM.jpeg', url: 'https://www.lnmipat.ac.in/video/annual-day-2024/' },
    { title: 'Chief Minister Visit to College', year: '2024', category: 'VIP Visit', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2023/11/lnm-cm.jpeg', url: 'https://www.lnmipat.ac.in/video/chief-minister-visit-college/' },
    { title: 'BCA & MCA Freshers Party', year: '2024', category: 'Student Life', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2023/09/8.jpeg', url: 'https://www.lnmipat.ac.in/video/bca-mca-freshers-party/' },
    { title: 'AAGAAZ 2023 Induction & Orientation', year: '2023', category: 'Orientation', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2023/08/WhatsApp-Image-2023-08-09-at-18.37.34.jpeg', url: 'https://www.lnmipat.ac.in/video/aagaaz-2023-induction-and-orientation-program-2/' },
    { title: 'Golden Jubilee Annual Function', year: '2023', category: 'Milestone', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2023/03/328740549_2189637474553984_3879455086278033882_n.jpg', url: 'https://www.lnmipat.ac.in/video/akhil-bharatiya-shiksha-samagam-theme-1-multidisciplinary-and-holistic-education07-07-22/' }
  ];

  const LATEST_GALLERY_IMAGES = [
    { title: 'LNMI Patna Main Campus Entrance', image: 'assets/campus_real.jpg', tag: 'Campus' },
    { title: 'Tech-Verse 2026 — MoU Signed with C-DAC', image: 'assets/techverse_cdac.jpg', tag: 'MoU 2026' },
    { title: 'Student Achievement Felicitation', image: 'assets/award_1.jpg', tag: 'Honours' },
    { title: 'Trophy & Medal Presentation at LNMI', image: 'assets/award_2.jpg', tag: 'Honours' },
    { title: 'Campus Event — Feb 2026 (1)', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-05-at-14.44.31-1.jpeg', tag: 'Gallery' },
    { title: 'Campus Event — Feb 2026 (2)', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-05-at-14.44.54-scaled.jpeg', tag: 'Gallery' },
    { title: 'Campus Event — Feb 2026 (3)', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-05-at-14.45.31.jpeg', tag: 'Gallery' },
    { title: 'Campus Event — Feb 2026 (4)', image: 'https://www.lnmipat.ac.in/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-05-at-14.46.30.jpeg', tag: 'Gallery' }
  ];

  const INFO_TOPICS = {
    mission: {
      title: 'Mission & Vision',
      body: 'Established in 1973 as the Bihar Institute of Economic Development and renamed in 1975 in memory of late Lalit Narayan Mishra, LNMI Patna is committed to advancing management education, computer applications, socio-economic research, and capacity-building training for Bihar and the nation. Affiliated to Aryabhatta Knowledge University, Patna and approved by AICTE, Govt. of India.'
    },
    career: {
      title: 'Career Guidance Center',
      body: 'The Career Guidance Center supports students with resume workshops, mock interviews, aptitude coaching, industry mentoring, and summer internship preparation in coordination with the Training & Placement Cell.'
    },
    examForm: {
      title: 'Online Examination Form Filling',
      body: 'Students enrolled in Management and Computer Applications programmes can submit Odd/Even Semester examination forms and pay examination fees through the official LNMI Examination Portal (https://exam.lnmipat.ac.in/index.aspx). Remember to carry your original LNMI Identity Card and signed Admit Card during examinations.'
    },
    erpFee: {
      title: 'ERP College Automation System — Fee Payment',
      body: 'Use the official LNMI ERP Fee Payment Portal to pay tuition, semester, and examination fees online and download official fee receipts. For accounts assistance, contact 0612 – 2505200 / 2504500 or email lnmipat@gmail.com.'
    },
    facilities: {
      title: 'Campus Facilities & Services',
      body: 'LNMI Patna at 1, Nehru Marg (Bailey Road) offers six state-of-the-art air-conditioned computer centers with round-the-clock broadband and leased-line internet, a rich air-conditioned Central Library with seating capacity of over 100, Hostels, Sports Facilities, Medical Facilities, Gymnasium, on-campus Bank, Student Clubs, ICT infrastructure, and campus Wi-Fi.'
    },
    academics: {
      title: 'Academics & Programmes',
      body: 'LNMI offers AICTE-approved, AKU-affiliated programmes in Management and Computer Science (including MBA, MBA-IB, MBA-HRD, MBA-Finance, MBA-LSCM, MBA-Agri Business Management, BBA, MCA, BCA, MBA-Integrated, and MCA-Integrated), backed by structured Academic Calendars, Disciplinary Rules, Anti-Ragging Compliance, and Capacity Building computer training.'
    },
    collaboration: {
      title: 'Institutional Collaborations (CIMP, IIM, NISM, C-DAC)',
      body: 'LNMI collaborates with premier institutions including CIMP, IIM (including Faculty Development Programs at IIM Lucknow), NISM, and C-DAC (MoU signed at Tech-Verse 2026) to enrich faculty research and student exposure.'
    },
    affiliation: {
      title: 'Affiliation, Approval & Ranking',
      body: 'An Autonomous Institute fully owned by the Government of Bihar. Affiliated to Aryabhatta Knowledge University (AKU), Patna; Approved by AICTE, Government of India; active Institution’s Innovation Council (IIC) and NIRF participant; Ranked amongst Top 15 B-Schools of Eastern India by Times B-School Survey.'
    }
  };

  const state = {
    fontScale: 100,
    theme: 'classic',
    fullWidth: true,
    currentSlide: 0,
    activeNoticeTab: 'notices',
    noticeQuery: '',
    grievances: [
      {
        trackingId: 'LNMI-2026-1001',
        name: 'Sample Record (Demo)',
        category: 'Student',
        caste: 'General',
        subject: 'Identity Card Collection Query',
        status: 'Under Review by Administrative Office',
        submittedAt: '10 Dec, 2026'
      }
    ],
    inquiries: [],
    feedbacks: [],
    sliderTimer: null
  };

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeStorageSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* ignore */ }
  }

  function showToast(message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    const bg = type === 'error' ? 'bg-red-700' : 'bg-emerald-700';
    toast.className = `toast-enter ${bg} text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium flex items-center gap-2 max-w-sm`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 4200);
  }

  function applySettings() {
    document.documentElement.style.fontSize = state.fontScale + '%';
    if (state.theme === 'classic') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', state.theme);
    }
    const shell = document.getElementById('siteShell');
    if (shell) shell.classList.toggle('boxed-width', !state.fullWidth);
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) themeSelect.value = state.theme;
    const widthFull = document.getElementById('widthFull');
    const widthBoxed = document.getElementById('widthBoxed');
    if (widthFull && widthBoxed) {
      widthFull.checked = state.fullWidth;
      widthBoxed.checked = !state.fullWidth;
    }
    safeStorageSet('lnmi_theme', state.theme);
    safeStorageSet('lnmi_width', state.fullWidth ? 'full' : 'boxed');
  }

  function renderCarousel() {
    const slide = HERO_SLIDES[state.currentSlide];
    const imgEl = document.getElementById('heroSlideImg');
    const titleEl = document.getElementById('heroSlideTitle');
    const subEl = document.getElementById('heroSlideSubtitle');
    const tagEl = document.getElementById('heroSlideTag');
    const dotsEl = document.getElementById('heroDots');

    if (imgEl) {
      imgEl.onerror = function () {
        if (!imgEl.dataset.fallbackApplied) {
          imgEl.dataset.fallbackApplied = '1';
          imgEl.src = FALLBACK_CAMPUS;
        }
      };
      imgEl.dataset.fallbackApplied = '';
      imgEl.src = slide.image;
      imgEl.alt = slide.title;
    }
    if (titleEl) titleEl.textContent = slide.title;
    if (subEl) subEl.textContent = slide.subtitle;
    if (tagEl) tagEl.textContent = slide.tag;

    if (dotsEl) {
      dotsEl.innerHTML = HERO_SLIDES.map(function (s, idx) {
        const active = idx === state.currentSlide;
        return `<button type="button" data-slide-idx="${idx}" aria-label="Slide ${idx + 1}: ${s.title}" class="h-2.5 rounded-full transition-all ${active ? 'w-7 bg-amber-400' : 'w-2.5 bg-white/60 hover:bg-white'}"></button>`;
      }).join('');
    }
  }

  function startCarouselTimer() {
    if (state.sliderTimer) clearInterval(state.sliderTimer);
    state.sliderTimer = setInterval(function () {
      state.currentSlide = (state.currentSlide + 1) % HERO_SLIDES.length;
      renderCarousel();
    }, 6000);
  }

  function renderLatestNewsSidebar() {
    const listEl = document.getElementById('latestNewsList');
    if (!listEl) return;
    listEl.innerHTML = NOTICES_DATA.notices.slice(0, 12).map(function (item) {
      return `
        <button type="button" data-notice-id="${item.id}" data-notice-tab="notices" class="w-full text-left p-3 rounded-lg border border-transparent hover:border-slate-200 hover:bg-slate-50 transition group block">
          <div class="flex items-center gap-2 text-xs text-accent-custom font-semibold mb-1">
            <span class="px-1.5 py-0.5 rounded bg-red-50 text-red-800">${item.date}</span>
            <span class="text-muted-custom font-normal">${item.category}</span>
          </div>
          <div class="text-sm font-medium leading-snug group-hover:text-primary-custom">${item.title}</div>
        </button>
      `;
    }).join('');
  }

  function renderNoticeBoard() {
    document.querySelectorAll('[data-tab-btn]').forEach(function (btn) {
      const active = btn.getAttribute('data-tab-btn') === state.activeNoticeTab;
      btn.className = active
        ? 'px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-t-lg bg-primary-custom text-white transition'
        : 'px-3.5 py-2 text-xs sm:text-sm font-medium rounded-t-lg text-muted-custom hover:bg-slate-100 transition';
    });

    const listEl = document.getElementById('tabbedNoticesList');
    if (!listEl) return;
    const rawItems = NOTICES_DATA[state.activeNoticeTab] || [];
    const q = state.noticeQuery.trim().toLowerCase();
    const items = q
      ? rawItems.filter(function (i) {
          return i.title.toLowerCase().includes(q) || i.date.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
        })
      : rawItems;

    if (items.length === 0) {
      listEl.innerHTML = `<div class="p-6 text-center text-sm text-muted-custom">No matching entries found in this tab.</div>`;
      return;
    }

    listEl.innerHTML = items.map(function (item) {
      return `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 border-b border-slate-100 last:border-b-0 hover:bg-slate-50/80 transition">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900">${item.date}</span>
              <span class="text-xs font-medium text-muted-custom">${item.category}</span>
            </div>
            <button type="button" data-notice-id="${item.id}" data-notice-tab="${state.activeNoticeTab}" class="text-left text-sm font-semibold hover:underline text-primary-custom">
              ${item.title}
            </button>
          </div>
          <button type="button" data-notice-id="${item.id}" data-notice-tab="${state.activeNoticeTab}" class="shrink-0 self-start sm:self-center text-xs font-semibold px-3 py-1.5 rounded-md border border-slate-200 hover:bg-primary-custom hover:text-white transition">
            View Notice
          </button>
        </div>
      `;
    }).join('');
  }

  function renderVideos() {
    const grid = document.getElementById('featuredVideosGrid');
    if (!grid) return;
    grid.innerHTML = FEATURED_VIDEOS.map(function (v) {
      return `
        <button type="button" data-video-title="${v.title}" data-video-year="${v.year}" data-video-url="${v.url}" class="text-left surface-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition group">
          <div class="relative aspect-video overflow-hidden bg-slate-900">
            <img src="${v.image}" alt="${v.title}" data-fallback-img="1" class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-300" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center">
              <span class="w-11 h-11 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                <i data-lucide="play" class="w-5 h-5 fill-current"></i>
              </span>
            </div>
            <span class="absolute top-2 right-2 text-[11px] font-semibold bg-black/70 text-white px-2 py-0.5 rounded">${v.year}</span>
          </div>
          <div class="p-3">
            <div class="text-xs text-accent-custom font-semibold uppercase tracking-wide">${v.category}</div>
            <div class="text-sm font-semibold mt-0.5 line-clamp-1">${v.title}</div>
          </div>
        </button>
      `;
    }).join('');
    attachImageFallbacks(grid);
    if (window.lucide) window.lucide.createIcons();
  }

  function renderGallery() {
    const grid = document.getElementById('latestImagesGrid');
    if (!grid) return;
    grid.innerHTML = LATEST_GALLERY_IMAGES.map(function (item) {
      return `
        <button type="button" data-gallery-title="${item.title}" data-gallery-img="${item.image}" class="group relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[4/3] shadow-sm hover:shadow-md transition text-left">
          <img src="${item.image}" alt="${item.title}" data-fallback-img="1" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex flex-col justify-end p-3">
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">${item.tag}</span>
            <span class="text-xs font-semibold text-white line-clamp-2 mt-0.5">${item.title}</span>
          </div>
        </button>
      `;
    }).join('');
    attachImageFallbacks(grid);
  }

  function attachImageFallbacks(root) {
    (root || document).querySelectorAll('img[data-fallback-img]').forEach(function (img) {
      img.addEventListener('error', function () {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = '1';
          img.src = FALLBACK_CAMPUS;
        }
      });
    });
  }

  function openModal(modalId) {
    document.querySelectorAll('.portal-modal').forEach(function (m) {
      m.classList.add('hidden');
      m.classList.remove('flex');
    });
    const el = document.getElementById(modalId);
    if (el) {
      el.classList.remove('hidden');
      el.classList.add('flex');
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.portal-modal').forEach(function (m) {
      m.classList.add('hidden');
      m.classList.remove('flex');
    });
  }

  function openInfoModal(title, body, badge, linkUrl) {
    const titleEl = document.getElementById('infoModalTitle');
    const bodyEl = document.getElementById('infoModalBody');
    const badgeEl = document.getElementById('infoModalBadge');
    const linkEl = document.getElementById('infoModalLink');
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.textContent = body;
    if (badgeEl) badgeEl.textContent = badge || 'LNMI Patna Portal';
    if (linkEl) {
      if (linkUrl) {
        linkEl.href = linkUrl;
        linkEl.classList.remove('hidden');
      } else {
        linkEl.classList.add('hidden');
      }
    }
    openModal('infoModal');
  }

  function openLightbox(title, imgSrc) {
    const imgEl = document.getElementById('lightboxImg');
    const titleEl = document.getElementById('lightboxTitle');
    if (imgEl) {
      imgEl.src = imgSrc;
      imgEl.alt = title;
    }
    if (titleEl) titleEl.textContent = title;
    openModal('lightboxModal');
  }

  function bindEvents() {
    const btnInc = document.getElementById('fontIncBtn');
    const btnDec = document.getElementById('fontDecBtn');
    const btnReset = document.getElementById('fontResetBtn');
    if (btnInc) btnInc.addEventListener('click', function () { state.fontScale = Math.min(125, state.fontScale + 5); applySettings(); });
    if (btnDec) btnDec.addEventListener('click', function () { state.fontScale = Math.max(85, state.fontScale - 5); applySettings(); });
    if (btnReset) btnReset.addEventListener('click', function () { state.fontScale = 100; applySettings(); });

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileNavPanel');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function () { mobileMenu.classList.toggle('hidden'); });
    }

    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', function () {
      state.currentSlide = (state.currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      renderCarousel();
      startCarouselTimer();
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      state.currentSlide = (state.currentSlide + 1) % HERO_SLIDES.length;
      renderCarousel();
      startCarouselTimer();
    });
    const dotsEl = document.getElementById('heroDots');
    if (dotsEl) {
      dotsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-slide-idx]');
        if (!btn) return;
        state.currentSlide = Number(btn.getAttribute('data-slide-idx'));
        renderCarousel();
        startCarouselTimer();
      });
    }

    document.querySelectorAll('[data-tab-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeNoticeTab = btn.getAttribute('data-tab-btn');
        renderNoticeBoard();
      });
    });
    const searchInput = document.getElementById('noticeSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.noticeQuery = e.target.value;
        renderNoticeBoard();
      });
    }

    document.addEventListener('click', function (e) {
      const openModalBtn = e.target.closest('[data-open-modal]');
      if (openModalBtn) {
        const target = openModalBtn.getAttribute('data-open-modal');
        const loginRole = openModalBtn.getAttribute('data-login-role');
        if (loginRole) {
          const roleEl = document.getElementById('lmsRoleTitle');
          if (roleEl) roleEl.textContent = loginRole;
        }
        openModal(target);
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeAllModals();
        return;
      }

      const infoTrigger = e.target.closest('[data-info-topic]');
      if (infoTrigger) {
        const key = infoTrigger.getAttribute('data-info-topic');
        const topic = INFO_TOPICS[key];
        if (topic) openInfoModal(topic.title, topic.body, 'Institute Information');
        return;
      }

      const noticeBtn = e.target.closest('[data-notice-id]');
      if (noticeBtn) {
        const id = noticeBtn.getAttribute('data-notice-id');
        const tab = noticeBtn.getAttribute('data-notice-tab') || 'notices';
        const list = NOTICES_DATA[tab] || NOTICES_DATA.notices;
        const found = list.find(function (n) { return n.id === id; });
        if (found) openInfoModal(found.title, found.detail, `${found.category} • ${found.date}`, found.url);
        return;
      }

      const videoBtn = e.target.closest('[data-video-title]');
      if (videoBtn) {
        const vt = videoBtn.getAttribute('data-video-title');
        const vy = videoBtn.getAttribute('data-video-year');
        const vu = videoBtn.getAttribute('data-video-url');
        openInfoModal(vt, `Official LNMI Patna featured video (${vy}). Open the official LNMI video page to watch the full recording.`, 'Featured Video', vu);
        return;
      }

      const galBtn = e.target.closest('[data-gallery-img]');
      if (galBtn) {
        openLightbox(galBtn.getAttribute('data-gallery-title'), galBtn.getAttribute('data-gallery-img'));
        return;
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllModals();
    });

    const readMoreBtn = document.getElementById('aboutReadMoreBtn');
    const extraAbout = document.getElementById('aboutExtraText');
    if (readMoreBtn && extraAbout) {
      readMoreBtn.addEventListener('click', function () {
        const hidden = extraAbout.classList.toggle('hidden');
        readMoreBtn.textContent = hidden ? 'Read More' : 'Show Less';
      });
    }

    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
      themeSelect.addEventListener('change', function (e) { state.theme = e.target.value; applySettings(); });
    }
    const widthFull = document.getElementById('widthFull');
    const widthBoxed = document.getElementById('widthBoxed');
    if (widthFull) widthFull.addEventListener('change', function () { state.fullWidth = true; applySettings(); });
    if (widthBoxed) widthBoxed.addEventListener('change', function () { state.fullWidth = false; applySettings(); });

    const inquiryForm = document.getElementById('inquiryFormEl');
    if (inquiryForm) {
      inquiryForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const fd = new FormData(inquiryForm);
        state.inquiries.push({ name: fd.get('name'), phone: fd.get('phone'), email: fd.get('email'), message: fd.get('message') });
        inquiryForm.reset();
        closeAllModals();
        showToast('Your inquiry has been submitted to LNMI Patna.', 'success');
      });
    }

    const grievanceForm = document.getElementById('grievanceFormEl');
    if (grievanceForm) {
      grievanceForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const fd = new FormData(grievanceForm);
        const trackingId = 'LNMI-2026-' + (1001 + state.grievances.length);
        state.grievances.push({
          trackingId: trackingId,
          name: fd.get('fullName'),
          category: fd.get('category'),
          caste: fd.get('caste'),
          subject: fd.get('subject'),
          status: 'Submitted — Pending Administrative Review',
          submittedAt: '25 Dec, 2026'
        });
        grievanceForm.reset();
        closeAllModals();
        showToast(`Grievance submitted! Tracking ID: ${trackingId}`, 'success');
      });
    }

    const trackForm = document.getElementById('trackGrievanceFormEl');
    if (trackForm) {
      trackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const input = document.getElementById('trackNumberInput');
        const resultEl = document.getElementById('trackGrievanceResult');
        if (!input || !resultEl) return;
        const code = input.value.trim().toUpperCase();
        const match = state.grievances.find(function (g) { return g.trackingId.toUpperCase() === code; });
        resultEl.classList.remove('hidden');
        if (match) {
          resultEl.className = 'mt-3 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm';
          resultEl.innerHTML = `
            <div class="font-bold">Tracking ID: ${match.trackingId}</div>
            <div class="mt-1"><strong>Applicant:</strong> ${match.name} (${match.category})</div>
            <div><strong>Subject:</strong> ${match.subject}</div>
            <div><strong>Status:</strong> ${match.status}</div>
            <div class="text-xs text-emerald-700 mt-1">Submitted: ${match.submittedAt}</div>
          `;
        } else {
          resultEl.className = 'mt-3 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm';
          resultEl.textContent = 'No grievance found for that tracking number. Try LNMI-2026-1001 or submit a new grievance first.';
        }
      });
    }

    const feedbackForm = document.getElementById('feedbackFormEl');
    if (feedbackForm) {
      feedbackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const fd = new FormData(feedbackForm);
        state.feedbacks.push({ name: fd.get('name'), email: fd.get('email'), subject: fd.get('subject') });
        feedbackForm.reset();
        closeAllModals();
        showToast('Thank you! Your feedback has been recorded.', 'success');
      });
    }

    const lmsForm = document.getElementById('lmsLoginFormEl');
    if (lmsForm) {
      lmsForm.addEventListener('submit', function (e) {
        e.preventDefault();
        lmsForm.reset();
        closeAllModals();
        showToast('Demo portal sign-in checked. Use the official lnmipat.ac.in ERP for live credentials.', 'success');
      });
    }
  }

  function init() {
    const savedTheme = safeStorageGet('lnmi_theme');
    const savedWidth = safeStorageGet('lnmi_width');
    if (savedTheme) state.theme = savedTheme;
    if (savedWidth === 'boxed') state.fullWidth = false;

    applySettings();
    renderCarousel();
    startCarouselTimer();
    renderLatestNewsSidebar();
    renderNoticeBoard();
    renderVideos();
    renderGallery();
    attachImageFallbacks(document);
    bindEvents();
    if (window.lucide) window.lucide.createIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
