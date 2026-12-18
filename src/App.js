import React, { useState, useMemo, useEffect, useRef } from 'react';

/* Visitor counter — free Abacus counting API (no account / API key needed).
   Every new browser session that opens the page adds +1 and shows the total.
   The same namespace/key is used by the live shareable page, so both share
   one combined count. Change `namespace` to start a fresh counter. */
const VISITOR_COUNTER = {
  namespace: 'mba-exam-planner-prashant-jan2027',
  key: 'visits',
};

/* ============================================================================
   MBA EXAMINATION TIMETABLE — JANUARY 2027
   Premium responsive UI · All 28 verified examination entries preserved
   Drop-in replacement: same data, same logic, same PDF/print behaviour.
   ============================================================================ */

const SPECIALISATIONS = [
  { code: 'C', name: 'Human Resource Management', shortName: 'HR Management', abbr: 'HR', icon: 'users', accent: '#10B981', soft: '#ECFDF5', ink: '#065F46' },
  { code: 'A', name: 'Marketing Management', shortName: 'Marketing', abbr: 'MKT', icon: 'trending', accent: '#14B8A6', soft: '#F0FDFA', ink: '#115E59' },
  { code: 'B', name: 'Financial Management', shortName: 'Finance', abbr: 'FIN', icon: 'rupee', accent: '#F59E0B', soft: '#FFFBEB', ink: '#92400E' },
  { code: 'I', name: 'International Business Management', shortName: 'International Business', abbr: 'IB', icon: 'globe', accent: '#0EA5E9', soft: '#F0F9FF', ink: '#075985' },
  { code: 'D', name: 'IT and System Management', shortName: 'IT & Systems', abbr: 'IT', icon: 'cpu', accent: '#8B5CF6', soft: '#F5F3FF', ink: '#5B21B6' },
  { code: 'H', name: 'Hospital and Healthcare Management', shortName: 'Healthcare', abbr: 'HHM', icon: 'heart', accent: '#F43F5E', soft: '#FFF1F2', ink: '#9F1239' },
];

const PM = '3:00 PM – 5:00 PM';
const AM = '10:30 AM – 12:30 PM';

/* [code, date, day, time, subject, specCode] */
const mk = (year, semester) => ([code, date, day, time, name, specCode]) => {
  const [d, mon, y] = date.split('-');
  const months = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
  const spec = SPECIALISATIONS.find((s) => s.code === specCode);
  return {
    id: code, code, date, day, time, name, year, semester, specCode,
    isoDate: `${y}-${months[mon]}-${d}`,
    category: spec ? spec.name : 'Common Subject',
  };
};

const FIRST_YEAR_EXAMS = [
  ['01MBL101', '05-Jan-2027', 'Tuesday', PM, 'Management Process and OB', 'COMMON'],
  ['01MBL102', '07-Jan-2027', 'Thursday', PM, 'Management and Cost Accounting', 'COMMON'],
  ['01MBL103', '09-Jan-2027', 'Saturday', PM, 'Fundamentals of Statistics and Data Analytics', 'COMMON'],
  ['01MBL104', '11-Jan-2027', 'Monday', PM, 'Information Technology and AI for Managers', 'COMMON'],
  ['01MBL105', '13-Jan-2027', 'Wednesday', AM, 'Legal and Business Environment', 'COMMON'],
  ['01MBL106', '14-Jan-2027', 'Thursday', AM, 'Business Communication', 'COMMON'],
  ['01MBL107', '15-Jan-2027', 'Friday', AM, 'Managerial Economics', 'COMMON'],
  ['01MBL108', '16-Jan-2027', 'Saturday', AM, 'Skills for Managers', 'COMMON'],
].map(mk('FY', 'I'));

const SECOND_YEAR_COMMON_EXAMS = [
  ['MBL657', '04-Jan-2027', 'Monday', PM, 'Business Analysis', 'COMMON'],
  ['MBL658', '06-Jan-2027', 'Wednesday', PM, 'Advanced Strategic Management', 'COMMON'],
].map(mk('SY', 'III'));

const SECOND_YEAR_SPECIALISATION_EXAMS = [
  /* A — Marketing */
  ['MBL659', '08-Jan-2027', 'Friday', PM, 'International and Service Marketing', 'A'],
  ['MBL660', '11-Jan-2027', 'Monday', PM, 'Marketing Strategies and CRM', 'A'],
  ['MBL661', '13-Jan-2027', 'Wednesday', PM, 'Digital Marketing', 'A'],
  /* B — Finance */
  ['MBL612', '14-Jan-2027', 'Thursday', AM, 'Project Management and Infrastructure Finance', 'B'],
  ['MBL614', '15-Jan-2027', 'Friday', PM, 'Mergers, Acquisitions and Corporate Valuation', 'B'],
  ['MBL664', '16-Jan-2027', 'Saturday', PM, 'Financial Markets and System', 'B'],
  /* C — HR */
  ['MBL617', '14-Jan-2027', 'Thursday', AM, 'Planning, Procurement and Placement of HR', 'C'],
  ['MBL619', '15-Jan-2027', 'Friday', PM, 'Compensation and Benefits Management', 'C'],
  ['MBL618', '16-Jan-2027', 'Saturday', PM, 'Human Resource Development', 'C'],
  /* D — IT & Systems */
  ['MBL622', '18-Jan-2027', 'Monday', AM, 'Strategic Management of Information Technology', 'D'],
  ['MBL623', '19-Jan-2027', 'Tuesday', AM, 'Managing Software Projects', 'D'],
  ['MBL624', '20-Jan-2027', 'Wednesday', AM, 'Information System Audit and Security', 'D'],
  /* H — Healthcare */
  ['MBL642', '08-Jan-2027', 'Friday', PM, 'Hospital Planning', 'H'],
  ['MBL643', '11-Jan-2027', 'Monday', PM, 'Quality Management in Healthcare', 'H'],
  ['MBL644', '13-Jan-2027', 'Wednesday', PM, 'Hospital Materials Management', 'H'],
  /* I — International Business */
  ['MBL647', '14-Jan-2027', 'Thursday', AM, 'Principles of International Business', 'I'],
  ['MBL648', '15-Jan-2027', 'Friday', PM, 'Marketing and Logistics in IB', 'I'],
  ['MBL649', '16-Jan-2027', 'Saturday', PM, 'Cross Cultural Management', 'I'],
].map(mk('SY', 'III'));

function getStartMinutes(timeRange) {
  const [timeStr, period] = timeRange.split('–')[0].trim().split(' ');
  let [hours, minutes] = timeStr.split(':').map(Number);
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function daysUntil(isoDate) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(`${isoDate}T00:00:00`);
  return Math.round((target - today) / 86400000);
}

/* ============================== ICONS ============================== */

const PATHS = {
  graduation: <><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>,
  award: <><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  trending: <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>,
  rupee: <><path d="M6 3h12" /><path d="M6 8h12" /><path d="m6 13 8.5 8" /><path d="M6 13h3a4 4 0 0 0 0-8" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  cpu: <><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" /></>,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  printer: <><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>,
  reset: <><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></>,
  arrowLeft: <><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></>,
  arrowRight: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
  alert: <><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></>,
  check: <polyline points="20 6 9 17 4 12" />,
  spark: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
};

function Icon({ name, size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={name === 'check' ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"
      className={className} style={{ flexShrink: 0 }} aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

function AcademicEmblem({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
      <defs>
        <linearGradient id="emblem-g" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#059669" /><stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#emblem-g)" />
      <rect x="2" y="2" width="44" height="44" rx="13" fill="none" stroke="rgba(255,255,255,.35)" />
      <path d="M14 18C17.5 16.8 21.5 17.6 24 19.3C26.5 17.6 30.5 16.8 34 18V30.5C30.5 29.3 26.5 30.1 24 31.8C21.5 30.1 17.5 29.3 14 30.5V18Z" fill="#fff" />
      <path d="M24 19.3V31.8" stroke="#065F46" strokeWidth="1.5" />
      <circle cx="24" cy="12.5" r="2.2" fill="#FBBF24" />
      <rect x="17" y="35" width="14" height="2.5" rx="1.25" fill="#34D399" />
    </svg>
  );
}

/* ============================== APP ============================== */

export default function App() {
  const [view, setView] = useState('selection');
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSpecs, setSelectedSpecs] = useState([]);
  const [limitNotice, setLimitNotice] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [visitorCount, setVisitorCount] = useState(null);
  const [displayedCount, setDisplayedCount] = useState(0);
  const countedRef = useRef(false);

  /* Count this visit once per browser session (refreshes don't inflate it),
     then show the running total. Fails silently if the counter is unreachable. */
  useEffect(() => {
    if (countedRef.current) return;
    countedRef.current = true;
    const { namespace, key } = VISITOR_COUNTER;
    const base = `https://abacus.jasoncameron.dev`;
    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem('mba-visitor-counted') === '1';
    } catch (e) { /* storage unavailable — count anyway */ }
    const url = alreadyCounted
      ? `${base}/get/${namespace}/${key}`
      : `${base}/hit/${namespace}/${key}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    fetch(url, { signal: controller.signal, cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('counter'))))
      .then((data) => {
        if (typeof data.value === 'number') {
          setVisitorCount(data.value);
          try { sessionStorage.setItem('mba-visitor-counted', '1'); } catch (e) {}
        }
      })
      .catch(() => { /* counter offline — page works exactly as before */ })
      .finally(() => clearTimeout(timeout));
  }, []);

  /* Animate the number counting up when it arrives */
  useEffect(() => {
    if (visitorCount === null) return;
    const duration = 900;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplayedCount(Math.round(visitorCount * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visitorCount]);

  useEffect(() => {
    document.title = 'MBA Examination Timetable – January 2027';
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      document.head.appendChild(viewport);
    }
    viewport.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
    if (!document.getElementById('inter-google-font')) {
      const link = document.createElement('link');
      link.id = 'inter-google-font';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap';
      document.head.appendChild(link);
    }
    if (!document.getElementById('jspdf-cdn')) {
      const script = document.createElement('script');
      script.id = 'jspdf-cdn';
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.async = true;
      script.onload = () => {
        if (!document.getElementById('jspdf-autotable-cdn')) {
          const s = document.createElement('script');
          s.id = 'jspdf-autotable-cdn';
          s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js';
          s.async = true;
          document.head.appendChild(s);
        }
      };
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!limitNotice) return;
    const t = setTimeout(() => setLimitNotice(false), 3200);
    return () => clearTimeout(t);
  }, [limitNotice]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleSelectYear = (year) => {
    setSelectedYear(year);
    setLimitNotice(false);
    if (year === 'FY') { setSelectedSpecs([]); setView('timetable'); scrollTop(); }
  };

  const handleToggleSpec = (code) => {
    setLimitNotice(false);
    setSelectedSpecs((prev) => {
      if (prev.includes(code)) return prev.filter((c) => c !== code);
      if (prev.length >= 2) { setLimitNotice(true); return prev; }
      return [...prev, code];
    });
  };

  const handleReset = () => {
    setSelectedYear(null); setSelectedSpecs([]); setLimitNotice(false);
    setView('selection'); scrollTop();
  };

  const filteredTimetable = useMemo(() => {
    if (!selectedYear) return [];
    let list = [];
    if (selectedYear === 'FY') list = [...FIRST_YEAR_EXAMS];
    else if (selectedSpecs.length === 2) {
      list = [...SECOND_YEAR_COMMON_EXAMS,
        ...SECOND_YEAR_SPECIALISATION_EXAMS.filter((e) => selectedSpecs.includes(e.specCode))];
    } else return [];

    list.sort((a, b) => a.isoDate !== b.isoDate
      ? a.isoDate.localeCompare(b.isoDate)
      : getStartMinutes(a.time) - getStartMinutes(b.time));

    const slotCounts = {};
    list.forEach((i) => { const k = `${i.isoDate}_${i.time}`; slotCounts[k] = (slotCounts[k] || 0) + 1; });
    const todayIso = new Date().toISOString().split('T')[0];
    const next = list.find((i) => i.isoDate >= todayIso);

    return list.map((i) => ({
      ...i,
      isConcurrentSlot: slotCounts[`${i.isoDate}_${i.time}`] > 1,
      isNextExam: next ? i.id === next.id : false,
    }));
  }, [selectedYear, selectedSpecs]);

  const selectedSpecDetails = useMemo(
    () => selectedSpecs.map((c) => SPECIALISATIONS.find((s) => s.code === c)).filter(Boolean),
    [selectedSpecs]
  );
  const hasConcurrentExams = filteredTimetable.some((e) => e.isConcurrentSlot);
  const nextExam = filteredTimetable.find((e) => e.isNextExam);

  const handleDownloadPdf = () => {
    setIsDownloadingPdf(true);
    try {
      const lib = window.jspdf;
      if (!lib || !lib.jsPDF || typeof lib.jsPDF !== 'function') { window.print(); return; }
      const doc = new lib.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();

      doc.setFillColor(6, 78, 59); doc.rect(0, 0, pageWidth, 27, 'F');
      doc.setFillColor(16, 185, 129); doc.rect(0, 27, pageWidth, 1.5, 'F');
      doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
      doc.text('MBA Examination Timetable – January 2027', 14, 13.5);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(209, 250, 229);
      doc.text('Personalised Examination Schedule • January 2027 Session', 14, 21);

      doc.setFillColor(244, 246, 245); doc.setDrawColor(226, 232, 240);
      doc.roundedRect(14, 34, pageWidth - 28, selectedYear === 'SY' ? 24 : 16, 2, 2, 'FD');
      doc.setFontSize(9.5); doc.setTextColor(30, 41, 59); doc.setFont('helvetica', 'bold');
      doc.text(`Academic Year & Semester: ${selectedYear === 'FY' ? 'First Year MBA (Semester I)' : 'Second Year MBA (Semester III)'}`, 18, 41);
      doc.text(`Total Examinations: ${filteredTimetable.length}`, pageWidth - 62, 41);
      if (selectedYear === 'SY' && selectedSpecDetails.length === 2) {
        doc.setFont('helvetica', 'normal'); doc.setTextColor(100, 116, 139);
        doc.text(`Specialisation 1: [${selectedSpecDetails[0].code}] ${selectedSpecDetails[0].name}`, 18, 47.5);
        doc.text(`Specialisation 2: [${selectedSpecDetails[1].code}] ${selectedSpecDetails[1].name}`, 18, 53.5);
      }

      if (typeof doc.autoTable === 'function') {
        doc.autoTable({
          startY: selectedYear === 'SY' ? 64 : 56,
          head: [['Date', 'Day', 'Examination Time', 'Course Code', 'Subject Name', 'Category']],
          body: filteredTimetable.map((i) => [i.date, i.day, i.time, i.code, i.name,
            i.specCode === 'COMMON' ? 'Common Subject' : `${i.category} (${i.specCode})`]),
          theme: 'grid',
          headStyles: { fillColor: [6, 78, 59], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5, cellPadding: 3 },
          bodyStyles: { textColor: [30, 41, 59], fontSize: 8.5, cellPadding: 3 },
          alternateRowStyles: { fillColor: [248, 250, 249] },
          columnStyles: {
            0: { cellWidth: 23, fontStyle: 'bold' }, 1: { cellWidth: 21 }, 2: { cellWidth: 34 },
            3: { cellWidth: 22, fontStyle: 'bold', textColor: [6, 78, 59] },
            4: { cellWidth: 48 }, 5: { cellWidth: 34, fontSize: 7.8 },
          },
          margin: { left: 14, right: 14 },
        });
      }
      const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 10 : 185;
      doc.setFontSize(8); doc.setTextColor(100, 116, 139);
      doc.text('Note: Please verify seating arrangement and reporting instructions prior to examination.', 14, finalY);
      doc.text('Personalised MBA Examination Timetable • January 2027 Session', 14, finalY + 5);
      doc.save(selectedYear === 'FY'
        ? 'MBA_FirstYear_Sem1_Timetable_Jan2027.pdf'
        : `MBA_SecondYear_Sem3_${selectedSpecs.join('_')}_Timetable_Jan2027.pdf`);
    } catch (err) {
      console.error('PDF generation error:', err);
      window.print();
    } finally { setIsDownloadingPdf(false); }
  };

  const specBadge = (exam) => {
    const meta = SPECIALISATIONS.find((s) => s.code === exam.specCode);
    if (!meta) return <span className="badge badge-common">Common Subject</span>;
    return (
      <span className="badge" style={{ background: meta.soft, color: meta.ink, borderColor: `${meta.accent}55` }}>
        <span className="badge-dot" style={{ background: meta.accent }} />
        {meta.shortName} ({meta.code})
      </span>
    );
  };

  return (
    <div className="app-shell">
      <style>{CSS}</style>

      {/* Ambient background */}
      <div className="bg" aria-hidden="true">
        <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <header className="site-header no-print">
        <div className="container header-inner">
          <button type="button" onClick={handleReset} className="brand-btn" title="Return to Home">
            <AcademicEmblem size={36} />
            <span className="brand-text">
              <span className="brand-title">MBA Exam Planner</span>
              <span className="brand-sub">January 2027 Session</span>
            </span>
            <span className="session-pill"><span className="pulse-dot" />Jan 2027</span>
          </button>
          {visitorCount !== null && (
            <span className="visitor-pill" title="Total visits to this planner">
              <Icon name="eye" size={14} />
              <strong>{displayedCount.toLocaleString('en-IN')}</strong>
              <span className="visitor-label">{visitorCount === 1 ? 'visit' : 'visits'}</span>
            </span>
          )}
          {(selectedYear || view === 'timetable') && (
            <button type="button" onClick={handleReset} className="btn-ghost">
              <Icon name="reset" size={14} /><span>Reset</span>
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {view === 'selection' ? (
            <div className="fade-up">
              {/* HERO */}
              <section className="hero">
                <div className="hero-copy">
                  <div className="hero-kicker"><Icon name="spark" size={13} /> Personalised Examination Schedule</div>
                  <h1 className="hero-title">Your January 2027<br /><em>exam timetable,</em><br />beautifully sorted.</h1>
                  <p className="hero-subtitle">
                    Pick your year — and for Second Year, your two specialisations —
                    and get exactly your papers, in order, ready to print or save as PDF.
                  </p>
                  <div className="hero-stats">
                    <div className="stat"><strong>28</strong><span>papers listed</span></div>
                    <div className="stat"><strong>6</strong><span>specialisations</span></div>
                    <div className="stat"><strong>4–20 Jan</strong><span>exam window</span></div>
                  </div>
                </div>
                <div className="hero-card" aria-hidden="true">
                  <div className="hero-card-top"><Icon name="calendar" size={16} /><span>January 2027</span><span className="hero-card-badge">Sem I &amp; III</span></div>
                  {[
                    ['04', 'Mon', 'Business Analysis', 'SY · Common'],
                    ['05', 'Tue', 'Management Process and OB', 'FY · Common'],
                    ['13', 'Wed', 'Digital Marketing', 'SY · Marketing'],
                    ['14', 'Thu', 'Planning, Procurement and Placement of HR', 'SY · HR'],
                  ].map(([d, day, name, tag]) => (
                    <div className="hero-row" key={name}>
                      <div className="hero-date"><strong>{d}</strong><span>{day}</span></div>
                      <div className="hero-row-text"><strong>{name}</strong><span>{tag}</span></div>
                    </div>
                  ))}
                  <div className="hero-card-foot">Your full personalised list is two taps away ↓</div>
                </div>
              </section>

              {/* STEP 1 */}
              <section aria-labelledby="year-heading">
                <div className="step-head">
                  <span className="step-num">1</span>
                  <div><h2 id="year-heading">Select your year of study</h2><p>First Year goes straight to your timetable.</p></div>
                </div>
                <div className="year-grid">
                  <button type="button" onClick={() => handleSelectYear('FY')}
                    className={`year-card ${selectedYear === 'FY' ? 'active' : ''}`}>
                    <span className="year-glow" />
                    <span className="year-icon"><Icon name="graduation" size={24} /></span>
                    <span className="year-text">
                      <span className="year-title-row"><span className="year-title">First Year MBA</span><span className="sem-tag">Sem I</span></span>
                      <span className="year-desc">8 common papers · 5–16 January · instant view</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="year-arrow" />
                  </button>

                  <button type="button" onClick={() => handleSelectYear('SY')}
                    className={`year-card ${selectedYear === 'SY' ? 'active' : ''}`}>
                    <span className="year-glow" />
                    <span className="year-icon"><Icon name="award" size={24} /></span>
                    <span className="year-text">
                      <span className="year-title-row"><span className="year-title">Second Year MBA</span><span className="sem-tag sem-tag-dark">Sem III</span></span>
                      <span className="year-desc">2 common + your 2 specialisations · 8 papers</span>
                    </span>
                    {selectedYear === 'SY'
                      ? <span className="active-pill">Selected</span>
                      : <Icon name="arrowRight" size={18} className="year-arrow" />}
                  </button>
                </div>
              </section>

              {/* STEP 2 */}
              {selectedYear === 'SY' && (
                <section className="spec-panel fade-up" aria-labelledby="spec-heading">
                  <div className="spec-header">
                    <div className="step-head" style={{ margin: 0 }}>
                      <span className="step-num">2</span>
                      <div>
                        <h2 id="spec-heading">Choose your two specialisations</h2>
                        <p>Any two — we’ll merge them with your common papers.</p>
                      </div>
                    </div>
                    <span className={`counter-pill ${selectedSpecs.length === 2 ? 'ready' : 'pending'}`}>
                      <span className="counter-dots">
                        {[0, 1].map((i) => <span key={i} className={`counter-dot ${selectedSpecs.length > i ? 'on' : ''}`} />)}
                      </span>
                      {selectedSpecs.length} of 2 selected
                    </span>
                  </div>

                  <div className="progress-track" aria-hidden="true">
                    <div className="progress-fill" style={{ width: `${selectedSpecs.length * 50}%` }} />
                  </div>

                  {limitNotice && (
                    <div role="alert" className="alert-bar">
                      <Icon name="alert" size={15} />
                      <span>Maximum 2 specialisations allowed. Deselect one to switch.</span>
                    </div>
                  )}

                  <div className="spec-grid">
                    {SPECIALISATIONS.map((spec) => {
                      const isSelected = selectedSpecs.includes(spec.code);
                      const isDimmed = selectedSpecs.length === 2 && !isSelected;
                      return (
                        <button key={spec.code} type="button" aria-pressed={isSelected}
                          onClick={() => handleToggleSpec(spec.code)}
                          className={`spec-card ${isSelected ? 'selected' : ''} ${isDimmed ? 'dimmed' : ''}`}
                          style={{ '--accent': spec.accent, '--soft': spec.soft, '--ink': spec.ink }}>
                          <span className="spec-top">
                            <span className="spec-icon"><Icon name={spec.icon} size={20} /></span>
                            <span className="check-circle">{isSelected && <Icon name="check" size={11} />}</span>
                          </span>
                          <span className="spec-name">{spec.name}</span>
                          <span className="spec-meta">
                            <span className="spec-code">{spec.code}</span> {spec.abbr} · 3 papers
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="spec-footer">
                    <p className="spec-status">
                      {selectedSpecs.length === 0 && 'Choose any 2 specialisations above to unlock your timetable.'}
                      {selectedSpecs.length === 1 && `1 selected (${selectedSpecDetails[0]?.shortName}) — pick 1 more to continue.`}
                      {selectedSpecs.length === 2 && `Ready: ${selectedSpecDetails.map((s) => s.shortName).join(' + ')} — 2 common + 6 specialisation papers.`}
                    </p>
                    <button type="button" disabled={selectedSpecs.length !== 2}
                      onClick={() => { setView('timetable'); scrollTop(); }} className="btn-primary">
                      <span>View my timetable</span><Icon name="arrowRight" size={16} />
                    </button>
                  </div>
                </section>
              )}
            </div>
          ) : (
            /* ================= TIMETABLE ================= */
            <div className="fade-up">
              <div className="toolbar no-print">
                <button type="button" className="btn-back"
                  onClick={() => { setView('selection'); scrollTop(); }}>
                  <Icon name="arrowLeft" size={15} />
                  <span>{selectedYear === 'SY' ? 'Change specialisations / year' : 'Change year of study'}</span>
                </button>
                <div className="toolbar-actions">
                  <button type="button" className="btn-action" onClick={() => window.print()}>
                    <Icon name="printer" size={14} /><span>Print</span>
                  </button>
                  <button type="button" className="btn-action btn-action-primary"
                    onClick={handleDownloadPdf} disabled={isDownloadingPdf}>
                    <Icon name="download" size={14} />
                    <span>{isDownloadingPdf ? 'Preparing…' : 'Download PDF'}</span>
                  </button>
                  <button type="button" className="btn-action" onClick={handleReset}>
                    <Icon name="reset" size={14} /><span>Reset</span>
                  </button>
                </div>
              </div>

              {nextExam && (
                <div className="next-banner no-print">
                  <div className="next-left">
                    <span className="next-label"><span className="pulse-dot" /> Next exam</span>
                    <strong>{nextExam.name}</strong>
                    <span className="next-meta">{nextExam.date} ({nextExam.day}) · {nextExam.time} · {nextExam.code}</span>
                  </div>
                  <div className="next-count">
                    <strong>{daysUntil(nextExam.isoDate) === 0 ? 'Today' : daysUntil(nextExam.isoDate)}</strong>
                    <span>{daysUntil(nextExam.isoDate) === 0 ? 'all the best!' : daysUntil(nextExam.isoDate) === 1 ? 'day to go' : 'days to go'}</span>
                  </div>
                </div>
              )}

              <div className="timetable-card">
                <div className="tt-banner">
                  <div className="tt-banner-left">
                    <AcademicEmblem size={44} />
                    <div>
                      <p className="tt-kicker">Personalised Examination Schedule</p>
                      <h1 className="tt-title">MBA Examination Timetable – January 2027</h1>
                      <p className="tt-sub">
                        {selectedYear === 'FY'
                          ? 'First Year MBA · Semester I · Common Subjects'
                          : `Second Year MBA · Semester III · ${selectedSpecDetails.map((s) => s.shortName).join(' + ')}`}
                      </p>
                    </div>
                  </div>
                  <div className="tt-count-box">
                    <span className="tt-count-value">{filteredTimetable.length}</span>
                    <span className="tt-count-label">papers total</span>
                  </div>
                </div>

                <div className="tt-meta">
                  <span className="meta-chip"><Icon name="graduation" size={13} />{selectedYear === 'FY' ? 'First Year MBA' : 'Second Year MBA'}</span>
                  <span className="meta-chip"><Icon name="calendar" size={13} />Semester {selectedYear === 'FY' ? 'I' : 'III'}</span>
                  <span className="meta-chip"><Icon name="clock" size={13} />{filteredTimetable[0]?.date} → {filteredTimetable[filteredTimetable.length - 1]?.date}</span>
                  {selectedYear === 'SY' && selectedSpecDetails.map((s, i) => (
                    <span key={s.code} className="badge" style={{ background: s.soft, color: s.ink, borderColor: `${s.accent}55` }}>
                      <span className="badge-dot" style={{ background: s.accent }} />
                      Spec {i + 1} ({s.code}): {s.name}
                    </span>
                  ))}
                </div>

                {hasConcurrentExams && (
                  <div className="concurrent-note">
                    <Icon name="alert" size={16} />
                    <p><strong>Schedule note:</strong> Two papers from your selected specialisations fall in the same date &amp; time slot in the January 2027 schedule. Both are shown below, marked “Same slot”.</p>
                  </div>
                )}

                {/* Desktop / tablet table */}
                <div className="table-wrapper">
                  <div className="table-scroll">
                    <table className="exam-table">
                      <thead>
                        <tr><th>#</th><th>Date</th><th>Day</th><th>Examination Time</th><th>Course Code</th><th>Subject Name</th></tr>
                      </thead>
                      <tbody>
                        {filteredTimetable.map((exam, idx) => (
                          <tr key={exam.id} className={exam.isNextExam ? 'next-row' : ''}>
                            <td className="cell-num">{String(idx + 1).padStart(2, '0')}</td>
                            <td className="cell-date">
                              <span className="date-flex">{exam.date}
                                {exam.isNextExam && <span className="badge-next no-print">Next</span>}
                              </span>
                            </td>
                            <td className="cell-day">{exam.day}</td>
                            <td className="cell-time"><span className="time-flex"><Icon name="clock" size={14} className="no-print" />{exam.time}</span></td>
                            <td><span className="code-chip">{exam.code}</span></td>
                            <td>
                              <div className="subject-title">{exam.name}</div>
                              <div className="subject-tags">
                                {specBadge(exam)}
                                {exam.isConcurrentSlot && <span className="badge badge-same">Same slot</span>}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile timeline cards */}
                <div className="mobile-cards">
                  {filteredTimetable.map((exam, idx) => (
                    <div key={exam.id} className={`exam-mobile-card ${exam.isNextExam ? 'next-card' : ''}`}>
                      <div className="mc-rail" aria-hidden="true">
                        <span className="mc-dot" />
                        {idx < filteredTimetable.length - 1 && <span className="mc-line" />}
                      </div>
                      <div className="mc-body">
                        <div className="mc-top">
                          <span className="mc-date">{exam.date} <span className="mc-day">· {exam.day}</span></span>
                          {exam.isNextExam && <span className="badge-next">Next</span>}
                          <span className="code-chip">{exam.code}</span>
                        </div>
                        <div className="mc-subject">{exam.name}</div>
                        <div className="mc-bottom">
                          <span className="time-flex"><Icon name="clock" size={13} />{exam.time}</span>
                          <span className="mc-badges">
                            {specBadge(exam)}
                            {exam.isConcurrentSlot && <span className="badge badge-same">Same slot</span>}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="tt-footer">
                  <p>Please report to the examination hall at least 20 minutes before the scheduled start time.</p>
                  <p className="tt-footer-session">Session: January 2027</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="site-footer no-print">
        <div className="container footer-inner">
          <p><strong>MBA Examination Timetable</strong> · January 2027 · For personal use</p>
          <p>
            {visitorCount !== null
              ? <>👀 {displayedCount.toLocaleString('en-IN')} {visitorCount === 1 ? 'visit' : 'visits'} so far · </>
              : null}
            Personal Schedule Generator
          </p>
        </div>
      </footer>
    </div>
  );
}

/* ============================== STYLES ============================== */

const CSS = `
:root{
  --bg:#EEF3F0; --surface:#FFFFFF; --ink:#0B1F17; --text:#1E293B; --muted:#64748B;
  --primary:#065F46; --primary-deep:#064E3B; --vibrant:#10B981; --mint:#D1FAE5;
  --amber:#D97706; --gold:#FBBF24; --border:#E2E8F0;
  --shadow-sm:0 2px 10px rgba(6,78,59,.07);
  --shadow-md:0 12px 32px -8px rgba(6,78,59,.16);
  --shadow-lg:0 28px 60px -18px rgba(6,78,59,.28);
  --radius:18px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
html,body{width:100%;overflow-x:hidden}
body{
  background:var(--bg);color:var(--text);line-height:1.5;
  font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;
}
button{font-family:inherit;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:3px solid rgba(16,185,129,.55);outline-offset:2px}

.app-shell{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;position:relative;isolation:isolate}
.container{width:100%;max-width:1120px;margin:0 auto;padding:0 16px}
@media(min-width:640px){.container{padding:0 24px}}

/* Ambient background */
.bg{position:fixed;inset:0;z-index:-1;overflow:hidden;background:
  linear-gradient(180deg,#F2F7F3 0%,#EEF3F0 40%,#E9F0EB 100%)}
.orb{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;will-change:transform}
.orb-1{width:520px;height:520px;background:#6EE7B7;top:-220px;right:-140px;animation:drift 18s ease-in-out infinite alternate}
.orb-2{width:420px;height:420px;background:#FDE68A;bottom:-200px;left:-160px;opacity:.4;animation:drift 22s ease-in-out infinite alternate-reverse}
.orb-3{width:300px;height:300px;background:#A7F3D0;top:38%;left:55%;opacity:.35}
.grid-overlay{position:absolute;inset:0;
  background-image:linear-gradient(rgba(6,78,59,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(6,78,59,.045) 1px,transparent 1px);
  background-size:44px 44px;
  -webkit-mask-image:radial-gradient(ellipse 90% 60% at 50% 0%,#000 30%,transparent 75%);
          mask-image:radial-gradient(ellipse 90% 60% at 50% 0%,#000 30%,transparent 75%)}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-40px,36px) scale(1.08)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.fade-up{animation:fadeUp .5s cubic-bezier(.22,1,.36,1) both}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(16,185,129,.5)}70%{box-shadow:0 0 0 7px rgba(16,185,129,0)}100%{box-shadow:0 0 0 0 rgba(16,185,129,0)}}
.pulse-dot{width:7px;height:7px;border-radius:50%;background:var(--vibrant);display:inline-block;animation:pulse 2s infinite}

/* Header — glass */
.site-header{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.78);
  backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);
  border-bottom:1px solid rgba(6,78,59,.09)}
.header-inner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0}
.brand-btn{display:flex;align-items:center;gap:11px;background:none;border:none;cursor:pointer;text-align:left;padding:2px;min-width:0;border-radius:12px}
.brand-text{display:flex;flex-direction:column;min-width:0}
.brand-title{font-size:15.5px;font-weight:800;color:var(--ink);letter-spacing:-.01em;white-space:nowrap}
.brand-sub{font-size:11px;color:var(--muted);font-weight:500;white-space:nowrap}
.session-pill{display:none;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;
  font-size:11px;font-weight:700;background:#ECFDF5;color:var(--primary);border:1px solid #A7F3D0;margin-left:4px}
@media(min-width:480px){.session-pill{display:inline-flex}}
.visitor-pill{display:inline-flex;align-items:center;gap:6px;margin-left:auto;padding:6px 12px;border-radius:999px;
  font-size:12px;font-weight:600;color:var(--muted);background:rgba(255,255,255,.75);
  border:1px solid rgba(6,78,59,.14);white-space:nowrap;animation:fadeUp .5s both}
.visitor-pill svg{color:var(--primary)}
.visitor-pill strong{font-size:13px;font-weight:800;color:var(--primary-deep);font-variant-numeric:tabular-nums}
.visitor-label{display:none}
@media(min-width:480px){.visitor-label{display:inline}}
.btn-ghost{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:10px;
  font-size:12.5px;font-weight:600;color:var(--muted);background:rgba(255,255,255,.7);
  border:1px solid var(--border);cursor:pointer;transition:all .15s;flex-shrink:0}
.btn-ghost:hover{color:var(--primary);background:#ECFDF5;border-color:#A7F3D0}

.main-content{flex:1;padding:26px 0 40px}
@media(min-width:768px){.main-content{padding:40px 0 56px}}

/* Hero */
.hero{display:grid;grid-template-columns:1fr;gap:26px;margin-bottom:34px;align-items:center}
@media(min-width:900px){.hero{grid-template-columns:1.15fr .85fr;gap:44px;margin-bottom:44px}}
.hero-kicker{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:800;
  text-transform:uppercase;letter-spacing:.09em;color:var(--primary);
  background:rgba(255,255,255,.75);border:1px solid #A7F3D0;padding:6px 12px;border-radius:999px;margin-bottom:16px}
.hero-kicker svg{color:var(--amber)}
.hero-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(34px,7.5vw,58px);font-weight:700;
  line-height:1.04;letter-spacing:-.015em;color:var(--ink)}
.hero-title em{font-style:italic;background:linear-gradient(92deg,#059669,#10B981 55%,#D97706);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.hero-subtitle{margin-top:16px;font-size:15.5px;color:#475569;max-width:520px}
.hero-stats{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.stat{background:rgba(255,255,255,.8);border:1px solid rgba(6,78,59,.1);border-radius:14px;
  padding:10px 16px;display:flex;flex-direction:column;box-shadow:var(--shadow-sm)}
.stat strong{font-size:18px;font-weight:800;color:var(--primary-deep);line-height:1.15}
.stat span{font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}

.hero-card{background:linear-gradient(160deg,rgba(255,255,255,.92),rgba(236,253,245,.85));
  border:1px solid rgba(6,78,59,.12);border-radius:22px;padding:18px;box-shadow:var(--shadow-lg);
  transform:rotate(.6deg)}
.hero-card-top{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--ink);font-size:14px;padding-bottom:12px;border-bottom:1px dashed #CBD5E1}
.hero-card-top svg{color:var(--primary)}
.hero-card-badge{margin-left:auto;font-size:10.5px;font-weight:700;background:var(--primary-deep);color:#A7F3D0;padding:3px 9px;border-radius:999px}
.hero-row{display:flex;gap:13px;align-items:center;padding:11px 2px;border-bottom:1px solid rgba(226,232,240,.8)}
.hero-date{width:46px;height:46px;flex-shrink:0;border-radius:13px;background:var(--primary-deep);color:#fff;
  display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}
.hero-date strong{font-size:17px;font-weight:800}
.hero-date span{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#A7F3D0}
.hero-row-text{display:flex;flex-direction:column;min-width:0}
.hero-row-text strong{font-size:13.5px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hero-row-text span{font-size:11.5px;color:var(--muted)}
.hero-card-foot{padding-top:12px;font-size:12px;font-weight:600;color:var(--primary);text-align:center}
@media(max-width:899px){.hero-card{transform:none}}

/* Steps */
.step-head{display:flex;gap:13px;align-items:flex-start;margin-bottom:16px}
.step-num{width:32px;height:32px;flex-shrink:0;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font-size:14px;font-weight:800;color:#fff;background:linear-gradient(145deg,#059669,#064E3B);
  box-shadow:0 6px 16px -4px rgba(6,78,59,.5)}
.step-head h2{font-size:18px;font-weight:800;color:var(--ink);letter-spacing:-.01em;line-height:1.25}
.step-head p{font-size:13px;color:var(--muted);margin-top:2px}

/* Year cards */
.year-grid{display:grid;grid-template-columns:1fr;gap:14px;margin-bottom:30px}
@media(min-width:700px){.year-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}}
.year-card{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;width:100%;
  text-align:left;padding:22px;border-radius:var(--radius);cursor:pointer;
  background:rgba(255,255,255,.88);border:2px solid rgba(6,78,59,.1);box-shadow:var(--shadow-sm);
  transition:transform .18s,box-shadow .18s,border-color .18s}
.year-card:hover{transform:translateY(-3px);border-color:var(--vibrant);box-shadow:var(--shadow-md)}
.year-card.active{border-color:var(--primary);background:linear-gradient(150deg,#F0FDF4,#ECFDF5)}
.year-glow{position:absolute;width:190px;height:190px;border-radius:50%;background:#A7F3D0;
  filter:blur(55px);opacity:0;top:-90px;right:-50px;transition:opacity .25s;pointer-events:none}
.year-card:hover .year-glow,.year-card.active .year-glow{opacity:.65}
.year-icon{width:54px;height:54px;border-radius:16px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
  background:#ECFDF5;color:var(--primary);transition:all .18s;position:relative}
.year-card:hover .year-icon,.year-card.active .year-icon{background:linear-gradient(145deg,#059669,#064E3B);color:#fff}
.year-text{flex:1;min-width:0;position:relative}
.year-title-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.year-title{font-size:17px;font-weight:800;color:var(--ink)}
.sem-tag{font-size:10.5px;font-weight:800;padding:3px 9px;border-radius:999px;background:var(--primary);color:#fff;letter-spacing:.03em}
.sem-tag-dark{background:var(--ink)}
.year-desc{display:block;font-size:13px;color:var(--muted);margin-top:4px}
.year-arrow{color:var(--amber);transition:transform .18s;position:relative}
.year-card:hover .year-arrow{transform:translateX(4px)}
.active-pill{font-size:11px;font-weight:800;padding:5px 12px;border-radius:999px;background:#FEF3C7;color:#92400E;flex-shrink:0;position:relative}

/* Specialisation panel */
.spec-panel{background:rgba(255,255,255,.9);border:1px solid rgba(6,78,59,.1);border-radius:22px;
  padding:20px;box-shadow:var(--shadow-md)}
@media(min-width:640px){.spec-panel{padding:28px}}
.spec-header{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:14px}
.counter-pill{display:inline-flex;align-items:center;gap:9px;padding:7px 14px;border-radius:999px;
  font-size:12.5px;font-weight:700;border:1px solid;white-space:nowrap}
.counter-pill.pending{background:#FFFBEB;color:#92400E;border-color:#FDE68A}
.counter-pill.ready{background:#ECFDF5;color:var(--primary);border-color:#6EE7B7}
.counter-dots{display:inline-flex;gap:5px}
.counter-dot{width:9px;height:9px;border-radius:50%;background:#E2E8F0;transition:all .2s}
.counter-dot.on{background:var(--vibrant);transform:scale(1.15)}
.progress-track{height:6px;border-radius:999px;background:#E8EFEA;margin:18px 0 4px;overflow:hidden}
.progress-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#059669,#10B981,#FBBF24);transition:width .45s cubic-bezier(.22,1,.36,1)}
.alert-bar{margin-top:14px;display:flex;align-items:center;gap:9px;padding:11px 14px;border-radius:12px;
  background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;font-size:13px;font-weight:600;animation:fadeUp .3s both}

.spec-grid{margin-top:18px;display:grid;grid-template-columns:1fr;gap:12px}
@media(min-width:540px){.spec-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:920px){.spec-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}}
.spec-card{--accent:#10B981;--soft:#ECFDF5;--ink:#065F46;
  display:flex;flex-direction:column;gap:8px;width:100%;text-align:left;padding:18px;border-radius:16px;
  background:#fff;border:2px solid var(--border);cursor:pointer;position:relative;overflow:hidden;
  transition:transform .16s,box-shadow .16s,border-color .16s,opacity .16s}
.spec-card::before{content:'';position:absolute;inset:0 0 auto 0;height:4px;
  background:linear-gradient(90deg,var(--accent),transparent);opacity:0;transition:opacity .16s}
.spec-card:hover:not(.dimmed){transform:translateY(-3px);border-color:var(--accent);box-shadow:0 14px 28px -12px var(--accent)}
.spec-card:hover::before,.spec-card.selected::before{opacity:1}
.spec-card.selected{background:var(--soft);border-color:var(--accent);box-shadow:0 14px 28px -14px var(--accent)}
.spec-card.dimmed{opacity:.45}
.spec-top{display:flex;align-items:center;justify-content:space-between}
.spec-icon{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;
  background:var(--soft);color:var(--ink);transition:all .16s}
.spec-card.selected .spec-icon{background:var(--accent);color:#fff}
.check-circle{width:22px;height:22px;border-radius:50%;border:2px solid #CBD5E1;background:#fff;
  display:flex;align-items:center;justify-content:center;color:#fff;transition:all .16s}
.spec-card.selected .check-circle{background:var(--accent);border-color:var(--accent)}
.spec-name{font-size:15px;font-weight:800;color:var(--ink);line-height:1.3}
.spec-meta{font-size:12px;color:var(--muted);font-weight:500;display:flex;align-items:center;gap:7px}
.spec-code{font-size:11px;font-weight:800;width:20px;height:20px;border-radius:6px;display:inline-flex;
  align-items:center;justify-content:center;background:var(--soft);color:var(--ink);border:1px solid var(--accent)}

.spec-footer{margin-top:22px;padding-top:20px;border-top:1px solid #EDF2EE;
  display:flex;flex-direction:column;gap:14px;align-items:stretch}
@media(min-width:700px){.spec-footer{flex-direction:row;align-items:center;justify-content:space-between}}
.spec-status{font-size:13px;color:var(--muted);text-align:center}
@media(min-width:700px){.spec-status{text-align:left;max-width:60%}}
.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:15px 28px;
  border-radius:14px;font-size:14.5px;font-weight:800;border:none;cursor:pointer;width:100%;
  background:linear-gradient(135deg,#059669,#064E3B);color:#fff;
  box-shadow:0 14px 28px -10px rgba(6,78,59,.55);transition:all .16s}
@media(min-width:700px){.btn-primary{width:auto;white-space:nowrap}}
.btn-primary:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 18px 34px -10px rgba(6,78,59,.6)}
.btn-primary:disabled{background:#E2E8F0;color:#94A3B8;cursor:not-allowed;box-shadow:none}

/* Toolbar */
.toolbar{display:flex;flex-direction:column;gap:12px;margin-bottom:16px}
@media(min-width:760px){.toolbar{flex-direction:row;align-items:center;justify-content:space-between}}
.btn-back{display:inline-flex;align-items:center;gap:7px;background:none;border:none;color:var(--primary);
  font-size:13.5px;font-weight:700;cursor:pointer;padding:4px 0;align-self:flex-start}
.btn-back:hover{text-decoration:underline}
.toolbar-actions{display:flex;flex-wrap:wrap;gap:9px}
.btn-action{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:11px 16px;
  border-radius:12px;font-size:13px;font-weight:700;cursor:pointer;flex:1 1 auto;
  border:1px solid rgba(6,78,59,.14);background:rgba(255,255,255,.9);color:var(--ink);transition:all .15s}
@media(min-width:640px){.btn-action{flex:0 0 auto}}
.btn-action:hover{background:#F0FDF4;border-color:#A7F3D0;transform:translateY(-1px)}
.btn-action-primary{background:linear-gradient(135deg,#059669,#064E3B);color:#fff;border-color:transparent;
  box-shadow:0 10px 22px -8px rgba(6,78,59,.55)}
.btn-action-primary:hover{background:linear-gradient(135deg,#047857,#064E3B)}
.btn-action:disabled{opacity:.6;cursor:wait}

/* Next exam banner */
.next-banner{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:16px;
  padding:18px 20px;border-radius:var(--radius);color:#fff;position:relative;overflow:hidden;
  background:linear-gradient(120deg,#064E3B,#065F46 55%,#047857);box-shadow:var(--shadow-md)}
.next-banner::after{content:'';position:absolute;width:260px;height:260px;border-radius:50%;
  background:rgba(251,191,36,.28);filter:blur(60px);right:-70px;top:-120px}
.next-left{display:flex;flex-direction:column;gap:2px;min-width:0;position:relative;z-index:1}
.next-label{display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:800;
  text-transform:uppercase;letter-spacing:.09em;color:#FCD34D}
.next-left strong{font-size:clamp(16px,3.5vw,20px);font-weight:800;line-height:1.25}
.next-meta{font-size:12.5px;color:#A7F3D0}
.next-count{text-align:center;flex-shrink:0;position:relative;z-index:1;
  background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:10px 16px}
.next-count strong{display:block;font-size:26px;font-weight:900;color:#FCD34D;line-height:1}
.next-count span{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#D1FAE5}

/* Timetable card */
.timetable-card{background:var(--surface);border:1px solid rgba(6,78,59,.1);border-radius:22px;
  overflow:hidden;box-shadow:var(--shadow-lg)}
.tt-banner{position:relative;overflow:hidden;color:#fff;padding:24px 20px;
  background:linear-gradient(125deg,#052E22,#064E3B 45%,#047857);
  display:flex;flex-direction:column;gap:18px}
.tt-banner::before{content:'';position:absolute;width:340px;height:340px;border-radius:50%;
  background:rgba(52,211,153,.35);filter:blur(70px);right:-90px;top:-170px}
.tt-banner::after{content:'';position:absolute;left:0;right:0;bottom:0;height:4px;
  background:linear-gradient(90deg,#10B981,#FBBF24,#10B981)}
@media(min-width:700px){.tt-banner{padding:30px 32px;flex-direction:row;align-items:center;justify-content:space-between}}
.tt-banner-left{display:flex;align-items:center;gap:16px;min-width:0;position:relative;z-index:1}
.tt-kicker{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:#6EE7B7}
.tt-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(20px,4.5vw,28px);font-weight:700;
  line-height:1.18;margin-top:4px}
.tt-sub{font-size:13px;color:#A7F3D0;margin-top:5px}
.tt-count-box{position:relative;z-index:1;display:flex;align-items:baseline;gap:9px;flex-shrink:0;
  background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:14px 20px}
@media(min-width:700px){.tt-count-box{flex-direction:column;align-items:center;gap:0;padding:16px 26px}}
.tt-count-value{font-size:36px;font-weight:900;color:#FCD34D;line-height:1}
.tt-count-label{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:#D1FAE5}

.tt-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:16px 20px;
  background:#F7FAF8;border-bottom:1px solid var(--border)}
@media(min-width:700px){.tt-meta{padding:16px 32px}}
.meta-chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--primary-deep);
  background:#fff;border:1px solid #D8E6DC;padding:5px 11px;border-radius:999px}
.meta-chip svg{color:var(--vibrant)}

.concurrent-note{margin:16px 20px 0;padding:13px 15px;border-radius:13px;background:#FFFBEB;
  border:1px solid #FDE68A;color:#92400E;font-size:13px;display:flex;gap:10px;align-items:flex-start}
@media(min-width:700px){.concurrent-note{margin:18px 32px 0}}
.concurrent-note svg{margin-top:1px}

/* Badges */
.badge{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;
  font-size:11px;font-weight:700;border:1px solid transparent;line-height:1.35}
.badge-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.badge-common{background:#F1F5F9;color:#334155;border-color:#E2E8F0}
.badge-same{background:#FEF3C7;color:#92400E;border-color:#FDE68A}
.badge-next{background:linear-gradient(135deg,#F59E0B,#D97706);color:#fff;font-size:10px;font-weight:800;
  text-transform:uppercase;letter-spacing:.05em;padding:2px 8px;border-radius:999px;flex-shrink:0}
.code-chip{display:inline-block;font-size:11.5px;font-weight:800;color:var(--primary-deep);
  background:#ECFDF5;border:1px solid #A7F3D0;padding:3px 9px;border-radius:8px;white-space:nowrap;
  font-variant-numeric:tabular-nums}

/* Table (tablet & desktop) */
.table-wrapper{display:none;padding:22px 32px 28px}
@media(min-width:768px){.table-wrapper{display:block}}
.table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--border);border-radius:14px}
.exam-table{width:100%;border-collapse:collapse;text-align:left;min-width:640px}
.exam-table thead tr{background:linear-gradient(90deg,#064E3B,#065F46);color:#fff;
  font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.exam-table th{padding:13px 16px;font-weight:700;white-space:nowrap}
.exam-table td{padding:15px 16px;border-top:1px solid #EDF2EE;font-size:13.5px;vertical-align:top}
.exam-table tbody tr{transition:background .13s}
.exam-table tbody tr:nth-child(even){background:#F8FAF9}
.exam-table tbody tr:hover{background:#ECFDF5}
.exam-table tbody tr.next-row{background:#FFFBEB;box-shadow:inset 4px 0 0 var(--gold)}
.cell-num{font-weight:800;color:#B6C4BB;font-variant-numeric:tabular-nums}
.cell-date{font-weight:800;color:var(--ink);white-space:nowrap}
.date-flex{display:flex;align-items:center;gap:8px}
.cell-day{color:var(--muted);white-space:nowrap}
.cell-time{font-weight:600;white-space:nowrap}
.time-flex{display:inline-flex;align-items:center;gap:6px}
.time-flex svg{color:var(--vibrant)}
.subject-title{font-weight:700;color:var(--ink);line-height:1.35}
.subject-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}

/* Mobile timeline */
.mobile-cards{padding:20px 16px 8px;display:flex;flex-direction:column}
@media(min-width:768px){.mobile-cards{display:none}}
.exam-mobile-card{display:flex;gap:14px}
.mc-rail{display:flex;flex-direction:column;align-items:center;flex-shrink:0;padding-top:20px}
.mc-dot{width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid var(--vibrant);flex-shrink:0;z-index:1}
.next-card .mc-dot{background:var(--gold);border-color:var(--amber);box-shadow:0 0 0 5px #FEF3C7}
.mc-line{width:2px;flex:1;background:linear-gradient(180deg,#A7F3D0,#E2E8F0);margin:4px 0}
.mc-body{flex:1;min-width:0;border:1px solid var(--border);border-radius:16px;padding:15px 16px;
  margin-bottom:14px;background:#fff;box-shadow:var(--shadow-sm)}
.next-card .mc-body{background:linear-gradient(150deg,#FFFBEB,#FFF7E0);border-color:var(--gold)}
.mc-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.mc-date{font-size:13px;font-weight:800;color:var(--ink)}
.mc-day{color:var(--muted);font-weight:600}
.mc-top .code-chip{margin-left:auto}
.mc-subject{font-size:15.5px;font-weight:800;color:var(--ink);margin:9px 0;line-height:1.32}
.mc-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px;
  font-size:12.5px;color:var(--muted);font-weight:600}
.mc-badges{display:flex;flex-wrap:wrap;gap:5px}

.tt-footer{padding:15px 20px;background:#F7FAF8;border-top:1px solid var(--border);
  display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted)}
@media(min-width:700px){.tt-footer{padding:15px 32px;flex-direction:row;align-items:center;justify-content:space-between}}
.tt-footer-session{font-weight:800;color:var(--primary-deep)}

/* Footer */
.site-footer{margin-top:auto;border-top:1px solid rgba(6,78,59,.09);background:rgba(255,255,255,.7);
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.footer-inner{display:flex;flex-direction:column;align-items:center;gap:3px;padding:16px 0;
  font-size:12px;color:var(--muted);text-align:center}
@media(min-width:640px){.footer-inner{flex-direction:row;justify-content:space-between;text-align:left}}
.footer-inner strong{color:var(--ink)}

/* Small phones */
@media(max-width:380px){
  .container{padding:0 12px}
  .year-card{padding:17px;gap:13px}
  .year-icon{width:46px;height:46px;border-radius:13px}
  .spec-panel{padding:16px}
  .tt-banner{padding:20px 16px}
  .tt-banner-left{gap:12px}
  .next-banner{padding:15px 16px}
  .btn-action{padding:10px 10px;font-size:12px}
}
/* Large screens */
@media(min-width:1400px){.container{max-width:1200px}}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  html{scroll-behavior:auto}
}

/* Print */
@media print{
  body{background:#fff!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .no-print,.bg{display:none!important}
  .main-content{padding:0!important}
  .container{max-width:100%!important;padding:0!important}
  .timetable-card{border:none!important;box-shadow:none!important;border-radius:0!important}
  .table-wrapper{display:block!important;padding:16px 0!important}
  .mobile-cards{display:none!important}
  .exam-table{min-width:0}
}
`;
