import React, { useState, useMemo, useEffect } from 'react';

// ============================================================================
// 1. STRUCTURED EXAMINATION & SYLLABUS DATA (ALL 28 VERIFIED ENTRIES)
// ============================================================================

const SPECIALISATIONS = [
  {
    code: 'C',
    name: 'Human Resource Management',
    shortName: 'HR Management',
    abbr: 'HR',
    icon: 'users',
    badgeClass: 'badge-hr',
  },
  {
    code: 'A',
    name: 'Marketing Management',
    shortName: 'Marketing',
    abbr: 'MKT',
    icon: 'trending',
    badgeClass: 'badge-mkt',
  },
  {
    code: 'B',
    name: 'Financial Management',
    shortName: 'Finance',
    abbr: 'FIN',
    icon: 'rupee',
    badgeClass: 'badge-fin',
  },
  {
    code: 'I',
    name: 'International Business Management',
    shortName: 'International Business',
    abbr: 'IB',
    icon: 'globe',
    badgeClass: 'badge-ib',
  },
  {
    code: 'D',
    name: 'IT and System Management',
    shortName: 'IT & Systems',
    abbr: 'IT',
    icon: 'cpu',
    badgeClass: 'badge-it',
  },
  {
    code: 'H',
    name: 'Hospital and Healthcare Management',
    shortName: 'Healthcare',
    abbr: 'HHM',
    icon: 'heart',
    badgeClass: 'badge-hhm',
  },
];

const FIRST_YEAR_EXAMS = [
  {
    id: '01MBL101',
    date: '05-Jan-2027',
    isoDate: '2027-01-05',
    day: 'Tuesday',
    time: '3:00 PM – 5:00 PM',
    code: '01MBL101',
    name: 'Management Process and OB',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL102',
    date: '07-Jan-2027',
    isoDate: '2027-01-07',
    day: 'Thursday',
    time: '3:00 PM – 5:00 PM',
    code: '01MBL102',
    name: 'Management and Cost Accounting',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL103',
    date: '09-Jan-2027',
    isoDate: '2027-01-09',
    day: 'Saturday',
    time: '3:00 PM – 5:00 PM',
    code: '01MBL103',
    name: 'Fundamentals of Statistics and Data Analytics',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL104',
    date: '11-Jan-2027',
    isoDate: '2027-01-11',
    day: 'Monday',
    time: '3:00 PM – 5:00 PM',
    code: '01MBL104',
    name: 'Information Technology and AI for Managers',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL105',
    date: '13-Jan-2027',
    isoDate: '2027-01-13',
    day: 'Wednesday',
    time: '10:30 AM – 12:30 PM',
    code: '01MBL105',
    name: 'Legal and Business Environment',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL106',
    date: '14-Jan-2027',
    isoDate: '2027-01-14',
    day: 'Thursday',
    time: '10:30 AM – 12:30 PM',
    code: '01MBL106',
    name: 'Business Communication',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL107',
    date: '15-Jan-2027',
    isoDate: '2027-01-15',
    day: 'Friday',
    time: '10:30 AM – 12:30 PM',
    code: '01MBL107',
    name: 'Managerial Economics',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: '01MBL108',
    date: '16-Jan-2027',
    isoDate: '2027-01-16',
    day: 'Saturday',
    time: '10:30 AM – 12:30 PM',
    code: '01MBL108',
    name: 'Skills for Managers',
    year: 'FY',
    semester: 'I',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
];

const SECOND_YEAR_COMMON_EXAMS = [
  {
    id: 'MBL657',
    date: '04-Jan-2027',
    isoDate: '2027-01-04',
    day: 'Monday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL657',
    name: 'Business Analysis',
    year: 'SY',
    semester: 'III',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
  {
    id: 'MBL658',
    date: '06-Jan-2027',
    isoDate: '2027-01-06',
    day: 'Wednesday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL658',
    name: 'Advanced Strategic Management',
    year: 'SY',
    semester: 'III',
    category: 'Common Subject',
    specCode: 'COMMON',
  },
];

const SECOND_YEAR_SPECIALISATION_EXAMS = [
  // A - Marketing Management
  {
    id: 'MBL659',
    date: '08-Jan-2027',
    isoDate: '2027-01-08',
    day: 'Friday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL659',
    name: 'International and Service Marketing',
    year: 'SY',
    semester: 'III',
    category: 'Marketing Management',
    specCode: 'A',
  },
  {
    id: 'MBL660',
    date: '11-Jan-2027',
    isoDate: '2027-01-11',
    day: 'Monday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL660',
    name: 'Marketing Strategies and CRM',
    year: 'SY',
    semester: 'III',
    category: 'Marketing Management',
    specCode: 'A',
  },
  {
    id: 'MBL661',
    date: '13-Jan-2027',
    isoDate: '2027-01-13',
    day: 'Wednesday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL661',
    name: 'Digital Marketing',
    year: 'SY',
    semester: 'III',
    category: 'Marketing Management',
    specCode: 'A',
  },

  // B - Financial Management
  {
    id: 'MBL612',
    date: '14-Jan-2027',
    isoDate: '2027-01-14',
    day: 'Thursday',
    time: '10:30 AM – 12:30 PM',
    code: 'MBL612',
    name: 'Project Management and Infrastructure Finance',
    year: 'SY',
    semester: 'III',
    category: 'Financial Management',
    specCode: 'B',
  },
  {
    id: 'MBL614',
    date: '15-Jan-2027',
    isoDate: '2027-01-15',
    day: 'Friday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL614',
    name: 'Mergers, Acquisitions and Corporate Valuation',
    year: 'SY',
    semester: 'III',
    category: 'Financial Management',
    specCode: 'B',
  },
  {
    id: 'MBL664',
    date: '16-Jan-2027',
    isoDate: '2027-01-16',
    day: 'Saturday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL664',
    name: 'Financial Markets and System',
    year: 'SY',
    semester: 'III',
    category: 'Financial Management',
    specCode: 'B',
  },

  // C - Human Resource Management
  {
    id: 'MBL617',
    date: '14-Jan-2027',
    isoDate: '2027-01-14',
    day: 'Thursday',
    time: '10:30 AM – 12:30 PM',
    code: 'MBL617',
    name: 'Planning, Procurement and Placement of HR',
    year: 'SY',
    semester: 'III',
    category: 'Human Resource Management',
    specCode: 'C',
  },
  {
    id: 'MBL619',
    date: '15-Jan-2027',
    isoDate: '2027-01-15',
    day: 'Friday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL619',
    name: 'Compensation and Benefits Management',
    year: 'SY',
    semester: 'III',
    category: 'Human Resource Management',
    specCode: 'C',
  },
  {
    id: 'MBL618',
    date: '16-Jan-2027',
    isoDate: '2027-01-16',
    day: 'Saturday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL618',
    name: 'Human Resource Development',
    year: 'SY',
    semester: 'III',
    category: 'Human Resource Management',
    specCode: 'C',
  },

  // D - IT and System Management
  {
    id: 'MBL622',
    date: '18-Jan-2027',
    isoDate: '2027-01-18',
    day: 'Monday',
    time: '10:30 AM – 12:30 PM',
    code: 'MBL622',
    name: 'Strategic Management of Information Technology',
    year: 'SY',
    semester: 'III',
    category: 'IT and System Management',
    specCode: 'D',
  },
  {
    id: 'MBL623',
    date: '19-Jan-2027',
    isoDate: '2027-01-19',
    day: 'Tuesday',
    time: '10:30 AM – 12:30 PM',
    code: 'MBL623',
    name: 'Managing Software Projects',
    year: 'SY',
    semester: 'III',
    category: 'IT and System Management',
    specCode: 'D',
  },
  {
    id: 'MBL624',
    date: '20-Jan-2027',
    isoDate: '2027-01-20',
    day: 'Wednesday',
    time: '10:30 AM – 12:30 PM',
    code: 'MBL624',
    name: 'Information System Audit and Security',
    year: 'SY',
    semester: 'III',
    category: 'IT and System Management',
    specCode: 'D',
  },

  // H - Hospital and Healthcare Management
  {
    id: 'MBL642',
    date: '08-Jan-2027',
    isoDate: '2027-01-08',
    day: 'Friday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL642',
    name: 'Hospital Planning',
    year: 'SY',
    semester: 'III',
    category: 'Hospital and Healthcare Management',
    specCode: 'H',
  },
  {
    id: 'MBL643',
    date: '11-Jan-2027',
    isoDate: '2027-01-11',
    day: 'Monday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL643',
    name: 'Quality Management in Healthcare',
    year: 'SY',
    semester: 'III',
    category: 'Hospital and Healthcare Management',
    specCode: 'H',
  },
  {
    id: 'MBL644',
    date: '13-Jan-2027',
    isoDate: '2027-01-13',
    day: 'Wednesday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL644',
    name: 'Hospital Materials Management',
    year: 'SY',
    semester: 'III',
    category: 'Hospital and Healthcare Management',
    specCode: 'H',
  },

  // I - International Business Management
  {
    id: 'MBL647',
    date: '14-Jan-2027',
    isoDate: '2027-01-14',
    day: 'Thursday',
    time: '10:30 AM – 12:30 PM',
    code: 'MBL647',
    name: 'Principles of International Business',
    year: 'SY',
    semester: 'III',
    category: 'International Business Management',
    specCode: 'I',
  },
  {
    id: 'MBL648',
    date: '15-Jan-2027',
    isoDate: '2027-01-15',
    day: 'Friday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL648',
    name: 'Marketing and Logistics in IB',
    year: 'SY',
    semester: 'III',
    category: 'International Business Management',
    specCode: 'I',
  },
  {
    id: 'MBL649',
    date: '16-Jan-2027',
    isoDate: '2027-01-16',
    day: 'Saturday',
    time: '3:00 PM – 5:00 PM',
    code: 'MBL649',
    name: 'Cross Cultural Management',
    year: 'SY',
    semester: 'III',
    category: 'International Business Management',
    specCode: 'I',
  },
];

function getStartMinutes(timeRange) {
  const startPart = timeRange.split('–')[0].trim();
  const [timeStr, period] = startPart.split(' ');
  let [hours, minutes] = timeStr.split(':').map(Number);
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

// ============================================================================
// 2. INLINE SVG ICONS (ZERO EXTERNAL ICON DEPENDENCIES)
// ============================================================================

function Icon({ name, size = 16, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    style: { flexShrink: 0 },
    'aria-hidden': true,
  };

  switch (name) {
    case 'graduation':
      return (
        <svg {...props}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'award':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'trending':
      return (
        <svg {...props}>
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case 'rupee':
      return (
        <svg {...props}>
          <path d="M6 3h12" />
          <path d="M6 8h12" />
          <path d="m6 13 8.5 8" />
          <path d="M6 13h3a4 4 0 0 0 0-8" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'printer':
      return (
        <svg {...props}>
          <polyline points="6 9 6 2 18 2 18 9" />
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <rect x="6" y="14" width="12" height="8" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case 'reset':
      return (
        <svg {...props}>
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    case 'arrowLeft':
      return (
        <svg {...props}>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...props}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props} strokeWidth={3}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    default:
      return null;
  }
}

function AcademicEmblem({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="12"
        fill="#0F5132"
        stroke="#10B981"
        strokeWidth="1.5"
      />
      <path
        d="M14 18C17.5 16.8 21.5 17.6 24 19.3C26.5 17.6 30.5 16.8 34 18V30.5C30.5 29.3 26.5 30.1 24 31.8C21.5 30.1 17.5 29.3 14 30.5V18Z"
        fill="#FFFFFF"
      />
      <path d="M24 19.3V31.8" stroke="#0F5132" strokeWidth="1.5" />
      <circle cx="24" cy="12.5" r="2" fill="#D97706" />
      <rect x="17" y="35" width="14" height="2.5" rx="1.25" fill="#10B981" />
    </svg>
  );
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT (FULLY RESPONSIVE + INTERNAL CSS)
// ============================================================================

export default function App() {
  const [view, setView] = useState('selection');
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSpecs, setSelectedSpecs] = useState([]);
  const [limitNotice, setLimitNotice] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Set page title, Inter font, and lazy-load jsPDF + AutoTable for PDF export
  useEffect(() => {
    document.title = 'MBA Examination Timetable – January 2027';
      let viewport = document.querySelector('meta[name="viewport"]');
      if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      document.head.appendChild(viewport);
      }
    viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0';
    if (!document.getElementById('inter-google-font')) {
      const link = document.createElement('link');
      link.id = 'inter-google-font';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById('jspdf-cdn')) {
      const script = document.createElement('script');
      script.id = 'jspdf-cdn';
      script.src =
        'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.async = true;
      script.onload = () => {
        if (!document.getElementById('jspdf-autotable-cdn')) {
          const autoTableScript = document.createElement('script');
          autoTableScript.id = 'jspdf-autotable-cdn';
          autoTableScript.src =
            'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js';
          autoTableScript.async = true;
          document.head.appendChild(autoTableScript);
        }
      };
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!limitNotice) return;
    const timer = setTimeout(() => setLimitNotice(false), 3000);
    return () => clearTimeout(timer);
  }, [limitNotice]);

  const handleSelectYear = (year) => {
    setSelectedYear(year);
    setLimitNotice(false);
    if (year === 'FY') {
      setSelectedSpecs([]);
      setView('timetable');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (year === 'SY') {
      setView('selection');
    }
  };

  const handleToggleSpec = (code) => {
    setLimitNotice(false);
    setSelectedSpecs((prev) => {
      if (prev.includes(code)) {
        return prev.filter((item) => item !== code);
      }
      if (prev.length >= 2) {
        setLimitNotice(true);
        return prev;
      }
      return [...prev, code];
    });
  };

  const handleViewSecondYearTimetable = () => {
    if (selectedYear === 'SY' && selectedSpecs.length === 2) {
      setView('timetable');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleChangeSelection = () => {
    setView('selection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSelectedYear(null);
    setSelectedSpecs([]);
    setLimitNotice(false);
    setView('selection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredTimetable = useMemo(() => {
    if (!selectedYear) return [];

    let list = [];
    if (selectedYear === 'FY') {
      list = [...FIRST_YEAR_EXAMS];
    } else if (selectedYear === 'SY') {
      if (selectedSpecs.length !== 2) return [];
      const specPapers = SECOND_YEAR_SPECIALISATION_EXAMS.filter((exam) =>
        selectedSpecs.includes(exam.specCode)
      );
      list = [...SECOND_YEAR_COMMON_EXAMS, ...specPapers];
    }

    list.sort((a, b) => {
      if (a.isoDate !== b.isoDate) {
        return a.isoDate.localeCompare(b.isoDate);
      }
      return getStartMinutes(a.time) - getStartMinutes(b.time);
    });

    const slotCounts = {};
    list.forEach((item) => {
      const key = `${item.isoDate}_${item.time}`;
      slotCounts[key] = (slotCounts[key] || 0) + 1;
    });

    const todayIso = new Date().toISOString().split('T')[0];
    const nextUpcomingExam = list.find((item) => item.isoDate >= todayIso);
    const nextExamId = nextUpcomingExam ? nextUpcomingExam.id : null;

    return list.map((item) => ({
      ...item,
      isConcurrentSlot: slotCounts[`${item.isoDate}_${item.time}`] > 1,
      isNextExam: item.id === nextExamId,
    }));
  }, [selectedYear, selectedSpecs]);

  const selectedSpecDetails = useMemo(() => {
    return selectedSpecs
      .map((code) => SPECIALISATIONS.find((s) => s.code === code))
      .filter(Boolean);
  }, [selectedSpecs]);

  const hasConcurrentExams = useMemo(
    () => filteredTimetable.some((exam) => exam.isConcurrentSlot),
    [filteredTimetable]
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    setIsDownloadingPdf(true);
    try {
      const jspdfLib = window.jspdf;
      if (!jspdfLib || !jspdfLib.jsPDF) {
        window.print();
        setIsDownloadingPdf(false);
        return;
      }

      const { jsPDF } = jspdfLib;
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = doc.internal.pageSize.getWidth();

      doc.setFillColor(15, 81, 50);
      doc.rect(0, 0, pageWidth, 27, 'F');

      doc.setFillColor(16, 185, 129);
      doc.rect(0, 27, pageWidth, 1.5, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.text('MBA Examination Timetable – January 2027', 14, 13.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(209, 250, 229);
      doc.text(
        'Personalised Examination Schedule • January 2027 Session',
        14,
        21
      );

      doc.setFillColor(244, 246, 245);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(
        14,
        34,
        pageWidth - 28,
        selectedYear === 'SY' ? 24 : 16,
        2,
        2,
        'FD'
      );

      doc.setFontSize(9.5);
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      const yearLabel =
        selectedYear === 'FY'
          ? 'First Year MBA (Semester I)'
          : 'Second Year MBA (Semester III)';
      doc.text(`Academic Year & Semester: ${yearLabel}`, 18, 41);
      doc.text(
        `Total Examinations: ${filteredTimetable.length}`,
        pageWidth - 62,
        41
      );

      if (selectedYear === 'SY' && selectedSpecDetails.length === 2) {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139);
        doc.text(
          `Specialisation 1: [${selectedSpecDetails[0].code}] ${selectedSpecDetails[0].name}`,
          18,
          47.5
        );
        doc.text(
          `Specialisation 2: [${selectedSpecDetails[1].code}] ${selectedSpecDetails[1].name}`,
          18,
          53.5
        );
      }

      const tableStartY = selectedYear === 'SY' ? 64 : 56;
      const tableColumns = [
        'Date',
        'Day',
        'Examination Time',
        'Course Code',
        'Subject Name',
        'Category',
      ];
      const tableRows = filteredTimetable.map((item) => [
        item.date,
        item.day,
        item.time,
        item.code,
        item.name,
        item.specCode === 'COMMON'
          ? 'Common Subject'
          : `${item.category} (${item.specCode})`,
      ]);

      if (typeof doc.autoTable === 'function') {
        doc.autoTable({
          startY: tableStartY,
          head: [tableColumns],
          body: tableRows,
          theme: 'grid',
          headStyles: {
            fillColor: [15, 81, 50],
            textColor: [255, 255, 255],
            fontStyle: 'bold',
            fontSize: 8.5,
            cellPadding: 3,
          },
          bodyStyles: {
            textColor: [30, 41, 59],
            fontSize: 8.5,
            cellPadding: 3,
          },
          alternateRowStyles: {
            fillColor: [248, 250, 249],
          },
          columnStyles: {
            0: { cellWidth: 23, fontStyle: 'bold' },
            1: { cellWidth: 21 },
            2: { cellWidth: 34 },
            3: { cellWidth: 22, fontStyle: 'bold', textColor: [15, 81, 50] },
            4: { cellWidth: 48 },
            5: { cellWidth: 34, fontSize: 7.8 },
          },
          margin: { left: 14, right: 14 },
        });
      }

      const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 10 : 185;
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(
        'Note: Please verify seating arrangement and reporting instructions prior to examination.',
        14,
        finalY
      );
      doc.text(
        'Personalised MBA Examination Timetable • January 2027 Session',
        14,
        finalY + 5
      );

      const fileName =
        selectedYear === 'FY'
          ? 'MBA_FirstYear_Sem1_Timetable_Jan2027.pdf'
          : `MBA_SecondYear_Sem3_${selectedSpecs.join(
              '_'
            )}_Timetable_Jan2027.pdf`;

      doc.save(fileName);
    } catch (err) {
      console.error('PDF generation error:', err);
      window.print();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="app-shell">
      {/* ====================================================================
          INTERNAL CSS (FULLY RESPONSIVE — EMERALD & SLATE THEME)
         ==================================================================== */}
      <style>{`
        :root {
          --bg: #F4F6F5;
          --surface: #FFFFFF;
          --primary: #0F5132;
          --primary-hover: #0B3D26;
          --vibrant: #10B981;
          --amber: #D97706;
          --text-main: #1E293B;
          --text-muted: #64748B;
          --border: #E2E8F0;
          --shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04);
          --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.06);
        }

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body {
          width: 100%;
          overflow-x: hidden;
          background-color: var(--bg);
          color: var(--text-main);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.45;
          -webkit-font-smoothing: antialiased;
          -webkit-text-size-adjust: 100%;
        }

        button {
          font-family: inherit;
        }

        .app-shell {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          width: 100%;
          overflow-x: hidden;
          background-color: var(--bg);
          color: var(--text-main);
        }

        .container {
          width: 100%;
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 14px;
        }

        @media (min-width: 640px) {
          .container {
            padding: 0 20px;
          }
        }

        @media (min-width: 1024px) {
          .container {
            padding: 0 24px;
          }
        }

        /* Header */
        .site-header {
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 30;
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 0;
        }

        .brand-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          padding: 0;
          min-width: 0;
        }

        .brand-title {
          font-size: clamp(14px, 3.5vw, 15.5px);
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .session-pill {
          display: none;
          align-items: center;
          gap: 6px;
          padding: 2px 8px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 600;
          background: #ECFDF5;
          color: var(--primary);
          border: 1px solid #A7F3D0;
          flex-shrink: 0;
        }

        @media (min-width: 420px) {
          .session-pill {
            display: inline-flex;
          }
        }

        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
        }

        .dot-emerald { background: var(--vibrant); }
        .dot-amber { background: var(--amber); }

        .btn-reset-header {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 11px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          background: var(--bg);
          border: 1px solid var(--border);
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }

        .btn-reset-header:hover {
          color: var(--primary);
          background: #ECFDF5;
          border-color: #A7F3D0;
        }

        /* Main */
        .main-content {
          flex: 1;
          padding: 16px 0 28px;
        }

        @media (min-width: 640px) {
          .main-content {
            padding: 20px 0 32px;
          }
        }

        /* Compact Hero */
        .hero-bar {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding-bottom: 14px;
          margin-bottom: 16px;
          border-bottom: 1px solid var(--border);
        }

        @media (min-width: 768px) {
          .hero-bar {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
            gap: 16px;
          }
        }

        .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--primary);
          margin-bottom: 4px;
        }

        .hero-kicker svg {
          color: var(--amber);
        }

        .hero-title {
          font-size: clamp(19px, 4.5vw, 24px);
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
          line-height: 1.2;
          word-wrap: break-word;
        }

        .hero-subtitle {
          font-size: 13px;
          color: var(--text-muted);
          max-width: 360px;
        }

        @media (min-width: 768px) {
          .hero-subtitle {
            text-align: right;
          }
        }

        /* Section Labels */
        .step-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        /* Year Selection Grid (Compact Horizontal Cards) */
        .year-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
          margin-bottom: 16px;
        }

        @media (min-width: 640px) {
          .year-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
        }

        .year-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          min-width: 0;
          text-align: left;
          padding: 12px 14px;
          border-radius: 12px;
          background: var(--surface);
          border: 2px solid var(--border);
          box-shadow: var(--shadow-xs);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .year-card:hover {
          border-color: var(--vibrant);
          box-shadow: var(--shadow-sm);
        }

        .year-card.active {
          background: #F0FDF4;
          border-color: var(--primary);
        }

        .year-card-left {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
          flex: 1;
        }

        .year-icon-box {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #ECFDF5;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }

        .year-card:hover .year-icon-box,
        .year-card.active .year-icon-box {
          background: var(--primary);
          color: #FFFFFF;
        }

        .year-text-wrap {
          min-width: 0;
        }

        .year-title-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
        }

        .year-title {
          font-size: 14.5px;
          font-weight: 700;
          color: var(--text-main);
        }

        .sem-tag {
          font-size: 10px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 6px;
          background: var(--primary);
          color: #FFFFFF;
          flex-shrink: 0;
        }

        .sem-tag-dark {
          background: var(--text-main);
        }

        .year-desc {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .year-arrow {
          color: var(--amber);
          flex-shrink: 0;
          transition: transform 0.15s ease;
        }

        .year-card:hover .year-arrow {
          transform: translateX(3px);
        }

        .active-pill {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
          background: #FEF3C7;
          color: var(--amber);
          flex-shrink: 0;
        }

        /* Specialisation Selection Panel */
        .spec-panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 14px;
          box-shadow: var(--shadow-xs);
        }

        @media (min-width: 640px) {
          .spec-panel {
            padding: 16px 18px;
          }
        }

        .spec-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
          padding-bottom: 12px;
          border-bottom: 1px solid #F1F5F9;
        }

        .spec-heading {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
        }

        .spec-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .counter-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 11px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          border: 1px solid;
          white-space: nowrap;
        }

        .counter-pill.pending {
          background: #FFFBEB;
          color: #92400E;
          border-color: #FDE68A;
        }

        .counter-pill.ready {
          background: #ECFDF5;
          color: var(--primary);
          border-color: #6EE7B7;
        }

        .alert-bar {
          margin-top: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          border-radius: 8px;
          background: #FFFBEB;
          border: 1px solid #FDE68A;
          color: #92400E;
          font-size: 12px;
          font-weight: 500;
        }

        /* Compact Responsive Specialisation Grid */
        .spec-grid {
          margin-top: 12px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 9px;
        }

        @media (min-width: 580px) {
          .spec-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
        }

        @media (min-width: 900px) {
          .spec-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .spec-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          min-width: 0;
          text-align: left;
          padding: 11px 12px;
          border-radius: 10px;
          background: var(--surface);
          border: 2px solid var(--border);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .spec-card:hover:not(.disabled) {
          border-color: var(--vibrant);
          background: #F0FDF4;
        }

        .spec-card.selected {
          background: #ECFDF5;
          border-color: var(--primary);
          box-shadow: var(--shadow-xs);
        }

        .spec-card.disabled {
          background: #F8FAFC;
          opacity: 0.55;
          cursor: not-allowed;
        }

        .spec-card-left {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
          flex: 1;
        }

        .spec-code-badge {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          background: var(--bg);
          color: var(--text-main);
          border: 1px solid var(--border);
        }

        .spec-card.selected .spec-code-badge {
          background: var(--primary);
          color: #FFFFFF;
          border-color: var(--primary);
        }

        .spec-icon-wrap {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          background: #F1F5F9;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .spec-card.selected .spec-icon-wrap {
          background: #D1FAE5;
          color: var(--primary);
        }

        .spec-text-wrap {
          min-width: 0;
        }

        .spec-name {
          font-size: 12.5px;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1.25;
          word-wrap: break-word;
        }

        .spec-meta {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 1px;
        }

        .check-circle {
          width: 19px;
          height: 19px;
          border-radius: 50%;
          border: 1.5px solid #CBD5E1;
          background: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .spec-card.selected .check-circle {
          background: var(--primary);
          border-color: var(--primary);
          color: #FFFFFF;
        }

        /* Spec Footer Action Row */
        .spec-footer {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid #F1F5F9;
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: stretch;
          justify-content: space-between;
        }

        @media (min-width: 640px) {
          .spec-footer {
            flex-direction: row;
            align-items: center;
          }
        }

        .spec-status-text {
          font-size: 12px;
          color: var(--text-muted);
          text-align: center;
        }

        @media (min-width: 640px) {
          .spec-status-text {
            text-align: left;
          }
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 20px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: all 0.15s ease;
          width: 100%;
          background: var(--primary);
          color: #FFFFFF;
        }

        @media (min-width: 640px) {
          .btn-primary {
            width: auto;
            white-space: nowrap;
          }
        }

        .btn-primary:hover:not(:disabled) {
          background: var(--primary-hover);
        }

        .btn-primary:disabled {
          background: #E2E8F0;
          color: #94A3B8;
          cursor: not-allowed;
        }

        /* Timetable View Toolbar */
        .toolbar {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 14px;
        }

        @media (min-width: 720px) {
          .toolbar {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .btn-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: var(--primary);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          padding: 2px 0;
          align-self: flex-start;
        }

        .btn-back:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }

        .toolbar-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .btn-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 9px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-main);
          transition: all 0.15s ease;
          flex: 1 1 auto;
        }

        @media (min-width: 640px) {
          .btn-action {
            flex: 0 0 auto;
            padding: 8px 13px;
          }
        }

        .btn-action:hover {
          background: #F0FDF4;
          border-color: #A7F3D0;
        }

        .btn-action-emerald {
          background: var(--primary);
          color: #FFFFFF;
          border-color: var(--primary);
        }

        .btn-action-emerald:hover {
          background: var(--primary-hover);
          border-color: var(--primary-hover);
        }

        /* Printable Timetable Card */
        .timetable-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow-xs);
        }

        .tt-banner {
          background: var(--primary);
          color: #FFFFFF;
          padding: 16px;
          border-bottom: 4px solid var(--vibrant);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        @media (min-width: 640px) {
          .tt-banner {
            padding: 18px 22px;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .tt-banner-left {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
        }

        .tt-kicker {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #A7F3D0;
        }

        .tt-title {
          font-size: clamp(15.5px, 4vw, 18.5px);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.01em;
          margin-top: 2px;
          line-height: 1.25;
        }

        .tt-count-box {
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          padding: 8px 14px;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 8px;
          flex-shrink: 0;
        }

        @media (min-width: 640px) {
          .tt-count-box {
            display: block;
            text-align: right;
          }
        }

        .tt-count-label {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #A7F3D0;
        }

        @media (min-width: 640px) {
          .tt-count-label {
            display: block;
          }
        }

        .tt-count-value {
          font-size: 20px;
          font-weight: 800;
          color: #FCD34D;
        }

        .tt-count-unit {
          font-size: 12px;
          color: #FFFFFF;
          margin-left: 4px;
        }

        .tt-meta {
          background: var(--bg);
          padding: 12px 16px;
          border-bottom: 1px solid var(--border);
          font-size: 12.5px;
        }

        @media (min-width: 640px) {
          .tt-meta {
            padding: 12px 22px;
            font-size: 13px;
          }
        }

        .tt-meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px 16px;
        }

        .tt-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .tt-meta-label {
          color: var(--text-muted);
        }

        .tt-meta-val {
          font-weight: 700;
          color: var(--text-main);
        }

        .tt-meta-emerald {
          color: var(--primary);
        }

        .tt-spec-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          margin-top: 8px;
        }

        .concurrent-note {
          margin: 12px 14px 0;
          padding: 10px 12px;
          border-radius: 8px;
          background: #FFFBEB;
          border: 1px solid #FDE68A;
          color: #92400E;
          font-size: 12px;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        @media (min-width: 640px) {
          .concurrent-note {
            margin: 14px 22px 0;
          }
        }

        /* Badges */
        .badge {
          display: inline-flex;
          align-items: center;
          padding: 2px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid transparent;
          line-height: 1.3;
        }

        .badge-common { background: #F1F5F9; color: #334155; border-color: #E2E8F0; }
        .badge-hr { background: #ECFDF5; color: #065F46; border-color: #A7F3D0; }
        .badge-mkt { background: #F0FDFA; color: #115E59; border-color: #99F6E4; }
        .badge-fin { background: #FFFBEB; color: #92400E; border-color: #FDE68A; }
        .badge-ib { background: #F0F9FF; color: #075985; border-color: #BAE6FD; }
        .badge-it { background: #F5F3FF; color: #5B21B6; border-color: #DDD6FE; }
        .badge-hhm { background: #FFF1F2; color: #9F1239; border-color: #FECDD3; }
        .badge-same { background: #FEF3C7; color: #92400E; border-color: #FDE68A; font-size: 10px; }
        .badge-next { background: var(--amber); color: #FFFFFF; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; padding: 1px 6px; border-radius: 4px; }

        /* Desktop Table */
        .table-wrapper {
          display: none;
          padding: 18px 22px;
        }

        @media (min-width: 768px) {
          .table-wrapper {
            display: block;
          }
        }

        .table-scroll {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          border: 1px solid var(--border);
          border-radius: 8px;
        }

        .exam-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .exam-table thead tr {
          background: var(--primary);
          color: #FFFFFF;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .exam-table th {
          padding: 11px 14px;
          font-weight: 600;
          white-space: nowrap;
        }

        .exam-table td {
          padding: 12px 14px;
          border-top: 1px solid var(--border);
          font-size: 13.5px;
          vertical-align: top;
        }

        .exam-table tbody tr:nth-child(even) {
          background: #F8FAF9;
        }

        .exam-table tbody tr.next-row {
          background: #FFFBEB;
        }

        .exam-table tbody tr:hover {
          background: #ECFDF5;
        }

        .cell-date {
          font-weight: 700;
          color: var(--text-main);
          white-space: nowrap;
        }

        .date-flex {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .cell-day {
          color: var(--text-muted);
          white-space: nowrap;
        }

        .cell-time {
          font-weight: 500;
          color: var(--text-main);
          white-space: nowrap;
        }

        .time-flex {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .cell-code {
          font-weight: 700;
          color: var(--primary);
          white-space: nowrap;
        }

        .subject-title {
          font-weight: 600;
          color: var(--text-main);
        }

        .subject-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 5px;
        }

        /* Mobile Cards */
        .mobile-cards {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        @media (min-width: 768px) {
          .mobile-cards {
            display: none;
          }
        }

        .exam-mobile-card {
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px;
          background: #FFFFFF;
        }

        .exam-mobile-card.next-card {
          background: #FFFBEB;
          border-color: var(--amber);
        }

        .mc-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding-bottom: 8px;
          border-bottom: 1px solid #F1F5F9;
        }

        .mc-date-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px;
        }

        .mc-date {
          font-size: 12.5px;
          font-weight: 800;
          color: var(--text-main);
        }

        .mc-day {
          font-size: 12px;
          color: var(--text-muted);
        }

        .mc-code {
          font-size: 11px;
          font-weight: 700;
          color: var(--primary);
          background: #ECFDF5;
          border: 1px solid #A7F3D0;
          padding: 2px 7px;
          border-radius: 6px;
          white-space: nowrap;
        }

        .mc-subject {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
          margin: 8px 0;
          line-height: 1.3;
        }

        .mc-bottom {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 12px;
          color: var(--text-muted);
        }

        .mc-badges {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px;
        }

        /* Card Footer */
        .tt-footer {
          padding: 11px 16px;
          background: var(--bg);
          border-top: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 11.5px;
          color: var(--text-muted);
        }

        @media (min-width: 640px) {
          .tt-footer {
            padding: 11px 22px;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .tt-footer-session {
          font-weight: 600;
          color: var(--text-main);
        }

        /* Site Footer */
        .site-footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          margin-top: auto;
        }

        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          padding: 12px 0;
          font-size: 12px;
          color: var(--text-muted);
          text-align: center;
        }

        @media (min-width: 640px) {
          .footer-inner {
            flex-direction: row;
            text-align: left;
          }
        }

        .footer-strong {
          font-weight: 500;
          color: var(--text-main);
        }

        /* Print Media Styles */
        @media print {
          body {
            background: #FFFFFF !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .main-content {
            padding: 0 !important;
          }
          .container {
            max-width: 100% !important;
            padding: 0 !important;
          }
          .timetable-card {
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
          }
          .table-wrapper {
            display: block !important;
            padding: 14px 0 !important;
          }
          .mobile-cards {
            display: none !important;
          }
        }
      `}</style>

      {/* ====================================================================
          SLIM HEADER
         ==================================================================== */}
      <header className="site-header no-print">
        <div className="container header-inner">
          <button
            type="button"
            onClick={handleReset}
            className="brand-btn"
            title="Return to Home"
          >
            <AcademicEmblem size={32} />
            <span className="brand-title">MBA Exam Planner</span>
            <span className="session-pill">
              <span className="dot dot-emerald" />
              Jan 2027
            </span>
          </button>

          {(selectedYear || view === 'timetable') && (
            <button
              type="button"
              onClick={handleReset}
              className="btn-reset-header"
            >
              <Icon name="reset" size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT
         ==================================================================== */}
      <main className="main-content">
        <div className="container">
          {view === 'selection' ? (
            <>
              {/* Compact Hero Section */}
              <section className="hero-bar">
                <div>
                  <div className="hero-kicker">
                    <Icon name="calendar" size={13} />
                    <span>Personalised Examination Schedule</span>
                  </div>
                  <h1 className="hero-title">
                    MBA Examination Timetable – January 2027
                  </h1>
                </div>
                <p className="hero-subtitle">
                  Select your year and specialisations to view your applicable
                  papers immediately.
                </p>
              </section>

              {/* Step 1: Compact Year Selection Cards */}
              <section aria-labelledby="year-heading">
                <h2 id="year-heading" className="step-label">
                  Step 1 • Select Year of Study
                </h2>

                <div className="year-grid">
                  <button
                    type="button"
                    onClick={() => handleSelectYear('FY')}
                    className={`year-card ${
                      selectedYear === 'FY' ? 'active' : ''
                    }`}
                  >
                    <div className="year-card-left">
                      <div className="year-icon-box">
                        <Icon name="graduation" size={20} />
                      </div>
                      <div className="year-text-wrap">
                        <div className="year-title-row">
                          <span className="year-title">First Year MBA</span>
                          <span className="sem-tag">Sem I</span>
                        </div>
                        <p className="year-desc">
                          8 Common Papers • Instant View
                        </p>
                      </div>
                    </div>
                    <Icon name="arrowRight" size={16} className="year-arrow" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectYear('SY')}
                    className={`year-card ${
                      selectedYear === 'SY' ? 'active' : ''
                    }`}
                  >
                    <div className="year-card-left">
                      <div className="year-icon-box">
                        <Icon name="award" size={20} />
                      </div>
                      <div className="year-text-wrap">
                        <div className="year-title-row">
                          <span className="year-title">Second Year MBA</span>
                          <span className="sem-tag sem-tag-dark">Sem III</span>
                        </div>
                        <p className="year-desc">
                          2 Common + 2 Specialisations
                        </p>
                      </div>
                    </div>
                    {selectedYear === 'SY' ? (
                      <span className="active-pill">Active</span>
                    ) : (
                      <Icon
                        name="arrowRight"
                        size={16}
                        className="year-arrow"
                      />
                    )}
                  </button>
                </div>
              </section>

              {/* Step 2: Compact Responsive Specialisation Grid (Second Year Only) */}
              {selectedYear === 'SY' && (
                <section className="spec-panel" aria-labelledby="spec-heading">
                  <div className="spec-header">
                    <div>
                      <h2 id="spec-heading" className="spec-heading">
                        Step 2 • Select Your Two Specialisations
                      </h2>
                      <p className="spec-sub">
                        Choose any two specialisations to filter your Semester
                        III schedule.
                      </p>
                    </div>

                    <span
                      className={`counter-pill ${
                        selectedSpecs.length === 2 ? 'ready' : 'pending'
                      }`}
                    >
                      <span
                        className={`dot ${
                          selectedSpecs.length === 2
                            ? 'dot-emerald'
                            : 'dot-amber'
                        }`}
                      />
                      <span>{selectedSpecs.length} of 2 selected</span>
                    </span>
                  </div>

                  {limitNotice && (
                    <div role="alert" className="alert-bar">
                      <Icon name="alert" size={15} />
                      <span>
                        Maximum 2 specialisations allowed. Deselect one to
                        switch.
                      </span>
                    </div>
                  )}

                  <div className="spec-grid">
                    {SPECIALISATIONS.map((spec) => {
                      const isSelected = selectedSpecs.includes(spec.code);
                      const isMaxReached =
                        selectedSpecs.length === 2 && !isSelected;

                      return (
                        <button
                          key={spec.code}
                          type="button"
                          onClick={() => handleToggleSpec(spec.code)}
                          aria-pressed={isSelected}
                          className={`spec-card ${
                            isSelected ? 'selected' : ''
                          } ${isMaxReached ? 'disabled' : ''}`}
                        >
                          <div className="spec-card-left">
                            <span className="spec-code-badge">{spec.code}</span>
                            <div className="spec-icon-wrap">
                              <Icon name={spec.icon} size={15} />
                            </div>
                            <div className="spec-text-wrap">
                              <div className="spec-name">{spec.name}</div>
                              <div className="spec-meta">
                                {spec.abbr} • 3 Papers
                              </div>
                            </div>
                          </div>

                          <div className="check-circle">
                            {isSelected && <Icon name="check" size={11} />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="spec-footer">
                    <p className="spec-status-text">
                      {selectedSpecs.length === 0 &&
                        'Choose any 2 specialisations above to unlock your timetable.'}
                      {selectedSpecs.length === 1 &&
                        '1 selected — pick 1 more specialisation to continue.'}
                      {selectedSpecs.length === 2 &&
                        'Ready: 2 common subjects + 6 specialisation papers (8 total).'}
                    </p>

                    <button
                      type="button"
                      disabled={selectedSpecs.length !== 2}
                      onClick={handleViewSecondYearTimetable}
                      className="btn-primary"
                    >
                      <span>View My Timetable</span>
                      <Icon name="arrowRight" size={15} />
                    </button>
                  </div>
                </section>
              )}
            </>
          ) : (
            /* ================================================================
                PERSONALISED TIMETABLE VIEW
               ================================================================ */
            <>
              <div className="toolbar no-print">
                <button
                  type="button"
                  onClick={handleChangeSelection}
                  className="btn-back"
                >
                  <Icon name="arrowLeft" size={15} />
                  <span>
                    {selectedYear === 'SY'
                      ? 'Change Specialisations / Year'
                      : 'Change Year of Study'}
                  </span>
                </button>

                <div className="toolbar-actions">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn-action"
                  >
                    <Icon name="printer" size={14} />
                    <span>Print Timetable</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isDownloadingPdf}
                    className="btn-action btn-action-emerald"
                  >
                    <Icon name="download" size={14} />
                    <span>
                      {isDownloadingPdf ? 'Preparing PDF...' : 'Download PDF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-action"
                  >
                    <Icon name="reset" size={14} />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="timetable-card">
                <div className="tt-banner">
                  <div className="tt-banner-left">
                    <AcademicEmblem size={38} />
                    <div>
                      <p className="tt-kicker">
                        Personalised Examination Schedule
                      </p>
                      <h1 className="tt-title">
                        MBA Examination Timetable – January 2027
                      </h1>
                    </div>
                  </div>

                  <div className="tt-count-box">
                    <span className="tt-count-label">Total Examinations</span>
                    <div>
                      <span className="tt-count-value">
                        {filteredTimetable.length}
                      </span>
                      <span className="tt-count-unit">Papers</span>
                    </div>
                  </div>
                </div>

                <div className="tt-meta">
                  {selectedYear === 'FY' ? (
                    <div className="tt-meta-row">
                      <span className="tt-meta-item">
                        <span className="tt-meta-label">Year:</span>
                        <span className="tt-meta-val">First Year MBA</span>
                      </span>
                      <span className="tt-meta-item">
                        <span className="tt-meta-label">Semester:</span>
                        <span className="tt-meta-val tt-meta-emerald">
                          Semester I
                        </span>
                      </span>
                      <span className="tt-meta-item">
                        <span className="tt-meta-label">Category:</span>
                        <span className="badge badge-hr">Common Subjects</span>
                      </span>
                      <span className="tt-meta-item">
                        <span className="tt-meta-label">Total Papers:</span>
                        <span className="tt-meta-val">8</span>
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="tt-meta-row">
                        <span className="tt-meta-item">
                          <span className="tt-meta-label">Year:</span>
                          <span className="tt-meta-val">Second Year MBA</span>
                        </span>
                        <span className="tt-meta-item">
                          <span className="tt-meta-label">Semester:</span>
                          <span className="tt-meta-val tt-meta-emerald">
                            Semester III
                          </span>
                        </span>
                        <span className="tt-meta-item">
                          <span className="tt-meta-label">Total Papers:</span>
                          <span className="tt-meta-val">
                            8 (2 Common + 6 Specialisation)
                          </span>
                        </span>
                      </div>

                      <div className="tt-spec-row">
                        <span className="tt-meta-label">
                          Selected Specialisations:
                        </span>
                        {selectedSpecDetails.map((spec, idx) => (
                          <span
                            key={spec.code}
                            className={`badge ${spec.badgeClass}`}
                          >
                            Spec {idx + 1} ({spec.code}): {spec.name}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {hasConcurrentExams && (
                  <div className="concurrent-note">
                    <Icon name="alert" size={16} />
                    <p>
                      <strong>Schedule Note:</strong> Two papers from your
                      selected specialisations fall on the same date and time
                      slot as per the January 2027 schedule. Both papers are
                      displayed below.
                    </p>
                  </div>
                )}

                {/* Desktop Table (forced visible when printing) */}
                <div className="table-wrapper">
                  <div className="table-scroll">
                    <table className="exam-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Day</th>
                          <th>Examination Time</th>
                          <th>Course Code</th>
                          <th>Subject Name</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTimetable.map((exam) => {
                          const specMeta = SPECIALISATIONS.find(
                            (s) => s.code === exam.specCode
                          );
                          return (
                            <tr
                              key={exam.id}
                              className={exam.isNextExam ? 'next-row' : ''}
                            >
                              <td className="cell-date">
                                <div className="date-flex">
                                  <span>{exam.date}</span>
                                  {exam.isNextExam && (
                                    <span className="badge-next no-print">
                                      Next
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="cell-day">{exam.day}</td>
                              <td className="cell-time">
                                <div className="time-flex">
                                  <Icon
                                    name="clock"
                                    size={14}
                                    className="no-print"
                                  />
                                  <span>{exam.time}</span>
                                </div>
                              </td>
                              <td className="cell-code">{exam.code}</td>
                              <td>
                                <div className="subject-title">{exam.name}</div>
                                {selectedYear === 'SY' && (
                                  <div className="subject-tags">
                                    {exam.specCode === 'COMMON' ? (
                                      <span className="badge badge-common">
                                        Common Subject
                                      </span>
                                    ) : (
                                      <span
                                        className={`badge ${
                                          specMeta
                                            ? specMeta.badgeClass
                                            : 'badge-hr'
                                        }`}
                                      >
                                        {specMeta
                                          ? specMeta.shortName
                                          : exam.category}{' '}
                                        ({exam.specCode})
                                      </span>
                                    )}
                                    {exam.isConcurrentSlot && (
                                      <span className="badge badge-same">
                                        Same Slot
                                      </span>
                                    )}
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile Cards (hidden when printing) */}
                <div className="mobile-cards">
                  {filteredTimetable.map((exam) => {
                    const specMeta = SPECIALISATIONS.find(
                      (s) => s.code === exam.specCode
                    );
                    return (
                      <div
                        key={exam.id}
                        className={`exam-mobile-card ${
                          exam.isNextExam ? 'next-card' : ''
                        }`}
                      >
                        <div className="mc-top">
                          <div className="mc-date-group">
                            <span className="mc-date">{exam.date}</span>
                            <span className="mc-day">({exam.day})</span>
                            {exam.isNextExam && (
                              <span className="badge-next">Next</span>
                            )}
                          </div>
                          <span className="mc-code">{exam.code}</span>
                        </div>

                        <div className="mc-subject">{exam.name}</div>

                        <div className="mc-bottom">
                          <span className="time-flex">
                            <Icon name="clock" size={13} />
                            <span>{exam.time}</span>
                          </span>

                          <div className="mc-badges">
                            {selectedYear === 'SY' ? (
                              exam.specCode === 'COMMON' ? (
                                <span className="badge badge-common">
                                  Common Subject
                                </span>
                              ) : (
                                <span
                                  className={`badge ${
                                    specMeta ? specMeta.badgeClass : 'badge-hr'
                                  }`}
                                >
                                  {specMeta
                                    ? specMeta.shortName
                                    : exam.category}
                                </span>
                              )
                            ) : (
                              <span className="badge badge-common">
                                Common Subject
                              </span>
                            )}
                            {exam.isConcurrentSlot && (
                              <span className="badge badge-same">
                                Same Slot
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="tt-footer">
                  <p>
                    Note: Please report to the examination hall at least 20
                    minutes before the scheduled start time.
                  </p>
                  <p className="tt-footer-session">Session: January 2027</p>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* ====================================================================
          MINIMAL FOOTER
         ==================================================================== */}
      <footer className="site-footer no-print">
        <div className="container footer-inner">
          <p className="footer-strong">
            MBA Examination Timetable • January 2027 • For Personal Use
          </p>
          <p>Personal Schedule Generator</p>
        </div>
      </footer>
    </div>
  );
}
