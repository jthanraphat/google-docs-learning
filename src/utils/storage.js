/**
 * Unified localStorage persistence for:
 * 1. Student Onboarding Profile (registeredAt)
 * 2. Phase 1 Curriculum & Interactive Sandbox Mission Progress
 * 3. Post-Test Results & Google Sheets Webhook URL
 */

export const STORAGE_KEYS = {
  PROFILE: 'ggdocs_student_profile',
  PROGRESS: 'ggdocs_learning_progress_v1',
  POSTTEST: 'ggdocs_posttest_result',
  SHEETS_URL: 'ggdocs_sheets_webhook_url',
};

export const DEFAULT_PROGRESS = {
  unit1Missions: {
    rename: false,
    findReplace: false,
    zoomUndo: false,
  },
  unit2Missions: {
    headingBold: false,
    colorImportant: false,
    numberedList: false,
  },
  unit3Missions: {
    alignSpacing: false,
    styleTheme: false,
    pageBreak: false,
  },
  unit4Missions: {
    imageWrap: false,
    insertTable3x3: false,
    tableHeaderColor: false,
  },
  unit5Missions: {
    pageSetup: false,
    headerText: false,
    pageNumber: false,
  },
  unit6Missions: {
    customPages: false,
    toggleHeaderFooter: false,
    printOrPdf: false,
  },
  unit7Missions: {
    fixSpelling: false,
    wordCount: false,
    shareViewer: false,
  },
  completedUnits: [], // e.g. ['unit-1', ..., 'unit-7']
};

export function getStudentProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.studentId || !parsed.fullName) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveStudentProfile(profile) {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

export function getLearningProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw);
    return {
      unit1Missions: {
        ...DEFAULT_PROGRESS.unit1Missions,
        ...(parsed?.unit1Missions || {}),
      },
      unit2Missions: {
        ...DEFAULT_PROGRESS.unit2Missions,
        ...(parsed?.unit2Missions || {}),
      },
      unit3Missions: {
        ...DEFAULT_PROGRESS.unit3Missions,
        ...(parsed?.unit3Missions || {}),
      },
      unit4Missions: {
        ...DEFAULT_PROGRESS.unit4Missions,
        ...(parsed?.unit4Missions || {}),
      },
      unit5Missions: {
        ...DEFAULT_PROGRESS.unit5Missions,
        ...(parsed?.unit5Missions || {}),
      },
      unit6Missions: {
        ...DEFAULT_PROGRESS.unit6Missions,
        ...(parsed?.unit6Missions || {}),
      },
      unit7Missions: {
        ...DEFAULT_PROGRESS.unit7Missions,
        ...(parsed?.unit7Missions || {}),
      },
      completedUnits: Array.isArray(parsed?.completedUnits)
        ? parsed.completedUnits
        : [],
    };
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

export function saveLearningProgress(progress) {
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
}

export function getPostTestResult() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.POSTTEST);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function savePostTestResult(result) {
  localStorage.setItem(STORAGE_KEYS.POSTTEST, JSON.stringify(result));
}

export function clearPostTestResult() {
  localStorage.removeItem(STORAGE_KEYS.POSTTEST);
}

export function getSheetsWebhookUrl() {
  return localStorage.getItem(STORAGE_KEYS.SHEETS_URL) || '';
}

export function saveSheetsWebhookUrl(url) {
  localStorage.setItem(STORAGE_KEYS.SHEETS_URL, url.trim());
}

/**
 * Clears all student-specific data (profile, progress, missions, Post-Test)
 * for switching students on a shared lab computer.
 */
export function clearAllStudentData() {
  localStorage.removeItem(STORAGE_KEYS.PROFILE);
  localStorage.removeItem(STORAGE_KEYS.PROGRESS);
  localStorage.removeItem(STORAGE_KEYS.POSTTEST);
}

export function formatDisplayName(profile) {
  if (!profile) return 'ยังไม่ได้ลงทะเบียน';
  const prefix = profile.prefix && profile.prefix !== 'อื่นๆ' ? profile.prefix : '';
  return `${prefix}${profile.fullName}`.trim();
}

export function getInitials(fullName) {
  if (!fullName) return '--';
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
}

export function formatThaiDateTime(isoString) {
  if (!isoString) return '-';
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return new Intl.DateTimeFormat('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return isoString;
  }
}
