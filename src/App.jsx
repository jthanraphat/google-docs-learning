import React, { useState, useCallback } from 'react';
import { Menu, FileText } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import HomeView from './components/HomeView.jsx';
import Unit1View from './components/Unit1View.jsx';
import Unit2View from './components/Unit2View.jsx';
import Unit3View from './components/Unit3View.jsx';
import Unit4View from './components/Unit4View.jsx';
import Unit5View from './components/Unit5View.jsx';
import Unit6View from './components/Unit6View.jsx';
import Unit7View from './components/Unit7View.jsx';
import PostTestView from './components/PostTestView.jsx';
import RegistrationModal from './components/RegistrationModal.jsx';
import SwitchUserModal from './components/SwitchUserModal.jsx';
import {
  DEFAULT_PROGRESS,
  getStudentProfile,
  getLearningProgress,
  saveLearningProgress,
  getPostTestResult,
  clearAllStudentData,
  formatDisplayName,
} from './utils/storage.js';

const VIEW_TITLES = {
  home: 'หน้าแรก & คู่มือเริ่มต้น Google Docs',
  'unit-1': 'หน่วยที่ 1: จัดการงานเอกสาร (Manage Document)',
  'unit-2': 'หน่วยที่ 2: จัดรูปแบบข้อความ (Format Text)',
  'unit-3': 'หน่วยที่ 3: จัดการกับย่อหน้าในเอกสาร (Format Paragraph)',
  'unit-4': 'หน่วยที่ 4: แทรกวัตถุลงบนงานเอกสาร (Insert Object)',
  'unit-5': 'หน่วยที่ 5: จัดรูปแบบเอกสาร (Format Document)',
  'unit-6': 'หน่วยที่ 6: พิมพ์เอกสาร (Printing Document)',
  'unit-7': 'หน่วยที่ 7: ตรวจทานงานเอกสาร (Review Document)',
  posttest: 'แบบทดสอบหลังเรียน (Post-Test 15 ข้อ)',
};

export default function App() {
  const [profile, setProfile] = useState(() => getStudentProfile());
  const [progress, setProgress] = useState(() => getLearningProgress());
  const [postTestResult, setPostTestResult] = useState(() => getPostTestResult());
  const [activeView, setActiveView] = useState('home');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Modals
  const [regModal, setRegModal] = useState(() => ({
    open: !getStudentProfile(),
    mode: 'create',
  }));
  const [isSwitchModalOpen, setIsSwitchModalOpen] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const handleCompleteMission = useCallback((unitId, missionKey) => {
    const mapKey = {
      'unit-1': 'unit1Missions',
      'unit-2': 'unit2Missions',
      'unit-3': 'unit3Missions',
      'unit-4': 'unit4Missions',
      'unit-5': 'unit5Missions',
      'unit-6': 'unit6Missions',
      'unit-7': 'unit7Missions',
    }[unitId];
    if (!mapKey) return;

    setProgress((prev) => {
      const next = structuredClone(prev);
      next[mapKey][missionKey] = true;
      const allDone = Object.values(next[mapKey]).every(Boolean);
      if (allDone && !next.completedUnits.includes(unitId)) {
        next.completedUnits.push(unitId);
      }
      saveLearningProgress(next);
      return next;
    });
  }, []);

  const handleResetUnit = useCallback((unitId) => {
    const mapKey = {
      'unit-1': 'unit1Missions',
      'unit-2': 'unit2Missions',
      'unit-3': 'unit3Missions',
      'unit-4': 'unit4Missions',
      'unit-5': 'unit5Missions',
      'unit-6': 'unit6Missions',
      'unit-7': 'unit7Missions',
    }[unitId];
    if (!mapKey) return;

    setProgress((prev) => {
      const next = structuredClone(prev);
      next[mapKey] = { ...DEFAULT_PROGRESS[mapKey] };
      next.completedUnits = next.completedUnits.filter((id) => id !== unitId);
      saveLearningProgress(next);
      return next;
    });
  }, []);

  const handleProfileSaved = (savedProfile, { isEdit }) => {
    setProfile(savedProfile);
    setRegModal({ open: false, mode: 'create' });
    notify(
      isEdit
        ? 'อัปเดตข้อมูลผู้เรียนเรียบร้อยแล้ว (ความคืบหน้าบทเรียนยังคงอยู่)'
        : `ลงทะเบียนสำเร็จ! ยินดีต้อนรับ ${formatDisplayName(savedProfile)}`,
      'success'
    );
  };

  const handleConfirmSwitchUser = () => {
    clearAllStudentData();
    setProfile(null);
    setProgress(structuredClone(DEFAULT_PROGRESS));
    setPostTestResult(null);
    setActiveView('home');
    setIsSwitchModalOpen(false);
    setRegModal({ open: true, mode: 'create' });
    notify('ล้างข้อมูลผู้เรียนและความคืบหน้าเรียบร้อย พร้อมลงทะเบียนคนถัดไป', 'info');
  };

  const handleUpcomingClick = (unit) => {
    notify(
      `หน่วยที่ ${unit.number}: ${unit.title} — กำลังพัฒนาในเฟสถัดไป (Phase 2)`,
      'info'
    );
  };

  const isLocked = regModal.open && regModal.mode === 'create';

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#202124]">
      <div className={`flex min-h-screen ${isLocked ? 'pointer-events-none select-none blur-[2px]' : ''}`}>
        {/* Sidebar & Mobile Drawer */}
        <Sidebar
          activeView={activeView}
          onSelectView={(view) => {
            setActiveView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          profile={profile}
          progress={progress}
          postTestResult={postTestResult}
          onEditProfile={() => setRegModal({ open: true, mode: 'edit' })}
          onSwitchUser={() => setIsSwitchModalOpen(true)}
          onUpcomingClick={handleUpcomingClick}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Sticky Top Bar */}
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#DADCE0] bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(true)}
                aria-label="เปิดเมนูบทเรียน"
                data-testid="btn-mobile-menu"
                className="rounded-lg border border-[#DADCE0] p-2 text-[#5F6368] hover:bg-[#F1F3F4] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1A73E8]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>สื่อการสอน Google Docs (ระดับ ปวช.)</span>
                </div>
                <h1 className="truncate font-heading text-base font-bold text-[#202124] sm:text-lg">
                  {VIEW_TITLES[activeView] || VIEW_TITLES.home}
                </h1>
              </div>
            </div>

            {/* Compact Header Student Pill */}
            <div
              data-testid="topbar-student-pill"
              className="hidden shrink-0 items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-semibold text-[#3C4043] sm:inline-flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>
                {profile
                  ? `${formatDisplayName(profile)} (${profile.studentId})`
                  : 'รอการลงทะเบียน'}
              </span>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-6 sm:px-7 sm:py-8">
            {activeView === 'home' && (
              <HomeView
                progress={progress}
                onSelectView={(view) => {
                  setActiveView(view);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onUpcomingClick={handleUpcomingClick}
              />
            )}

            {activeView === 'unit-1' && (
              <Unit1View
                missions={progress.unit1Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoNextUnit={() => {
                  setActiveView('unit-2');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'unit-2' && (
              <Unit2View
                missions={progress.unit2Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoNextUnit={() => {
                  setActiveView('unit-3');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'unit-3' && (
              <Unit3View
                missions={progress.unit3Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoNextUnit={() => {
                  setActiveView('unit-4');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'unit-4' && (
              <Unit4View
                missions={progress.unit4Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoNextUnit={() => {
                  setActiveView('unit-5');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'unit-5' && (
              <Unit5View
                missions={progress.unit5Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoNextUnit={() => {
                  setActiveView('unit-6');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'unit-6' && (
              <Unit6View
                missions={progress.unit6Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoNextUnit={() => {
                  setActiveView('unit-7');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'unit-7' && (
              <Unit7View
                missions={progress.unit7Missions}
                onCompleteMission={handleCompleteMission}
                onResetUnit={handleResetUnit}
                onGoPostTest={() => {
                  setActiveView('posttest');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNotify={notify}
              />
            )}

            {activeView === 'posttest' && (
              <PostTestView
                profile={profile}
                completedUnits={progress.completedUnits}
                existingResult={postTestResult}
                onSubmitted={(res) => {
                  setPostTestResult(res);
                  notify(
                    `ส่งแบบทดสอบสำเร็จ! ได้ ${res.score}/${res.totalQuestions} คะแนน`,
                    'success'
                  );
                }}
                onResetResult={() => setPostTestResult(null)}
                onEditProfile={() => setRegModal({ open: true, mode: 'edit' })}
                onNotify={notify}
              />
            )}
          </main>
        </div>
      </div>

      {/* Onboarding & Edit Profile Modal */}
      <RegistrationModal
        isOpen={regModal.open}
        mode={regModal.mode}
        existingProfile={profile}
        onSaved={handleProfileSaved}
        onClose={() => setRegModal({ open: false, mode: 'create' })}
      />

      {/* Switch User Confirmation Dialog */}
      <SwitchUserModal
        isOpen={isSwitchModalOpen}
        profile={profile}
        onCancel={() => setIsSwitchModalOpen(false)}
        onConfirm={handleConfirmSwitchUser}
      />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[60] flex max-w-sm flex-col gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg transition ${
              t.type === 'success' ? 'bg-emerald-600' : 'bg-[#1A73E8]'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
