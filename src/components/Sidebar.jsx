import React from 'react';
import {
  FileText,
  Home,
  CheckCircle2,
  Circle,
  Lock,
  ClipboardCheck,
  Pencil,
  UserRoundX,
  X,
} from 'lucide-react';
import { CURRICULUM_UNITS, ACTIVE_UNIT_IDS } from '../data/curriculum.js';
import { formatDisplayName, formatThaiDateTime, getInitials } from '../utils/storage.js';

export default function Sidebar({
  activeView,
  onSelectView,
  profile,
  progress,
  postTestResult,
  onEditProfile,
  onSwitchUser,
  onUpcomingClick,
  isMobileOpen,
  onCloseMobile,
}) {
  const completedCount = ACTIVE_UNIT_IDS.filter((id) =>
    progress.completedUnits.includes(id)
  ).length;
  const totalActive = ACTIVE_UNIT_IDS.length;
  const percent = Math.round((completedCount / totalActive) * 100);

  const handleNav = (view) => {
    onSelectView(view);
    onCloseMobile?.();
  };

  const sidebarBody = (
    <div className="flex h-full flex-col gap-4 overflow-y-auto bg-white p-4">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A73E8] text-white shadow-sm">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <div className="font-heading text-[15px] font-bold leading-tight text-[#202124]">
              Google Docs ปวช.
            </div>
            <div className="text-xs text-[#5F6368]">สื่อการสอนครบทั้ง 7 หน่วย</div>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="ปิดเมนู"
          className="rounded-lg border border-[#DADCE0] p-1.5 text-[#5F6368] hover:bg-[#F1F3F4] lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Compact Student Profile Card */}
      <section
        data-testid="profile-card"
        className="rounded-xl border border-[#1A73E8]/25 bg-gradient-to-b from-[#E8F0FE]/60 to-white p-3.5 shadow-sm"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1A73E8] font-heading text-sm font-bold text-white">
            {profile ? getInitials(profile.fullName) : '--'}
          </div>
          <div className="min-w-0 flex-1">
            <div
              data-testid="profile-name"
              title={formatDisplayName(profile)}
              className="truncate font-heading text-sm font-semibold text-[#202124]"
            >
              {formatDisplayName(profile)}
            </div>
            <div data-testid="profile-student-id" className="text-xs text-[#5F6368] tabular-nums">
              รหัส: {profile?.studentId || '-'}
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span
            data-testid="profile-class-group"
            className="rounded-full border border-[#1A73E8]/20 bg-[#E8F0FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1A73E8]"
          >
            {profile ? `${profile.classLevel} • ${profile.studyGroup}` : '-'}
          </span>
          <span
            data-testid="profile-major"
            className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#5F6368]"
          >
            {profile?.major || '-'}
          </span>
        </div>

        <div className="mt-2 border-t border-dashed border-[#DADCE0] pt-2 text-[11px] text-[#5F6368]">
          เริ่มเรียน:{' '}
          <time data-testid="profile-registered-at">
            {formatThaiDateTime(profile?.registeredAt)}
          </time>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-1.5">
          <button
            type="button"
            onClick={onEditProfile}
            data-testid="btn-edit-profile"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#1A73E8]/30 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1A73E8] transition hover:bg-[#E8F0FE]"
          >
            <Pencil className="h-3.5 w-3.5" />
            แก้ไขข้อมูล
          </button>
          <button
            type="button"
            onClick={onSwitchUser}
            data-testid="btn-switch-user"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
          >
            <UserRoundX className="h-3.5 w-3.5" />
            เปลี่ยนผู้เรียน (ล้างข้อมูล)
          </button>
        </div>
      </section>

      {/* Progress Bar */}
      <section
        data-testid="sidebar-progress-widget"
        className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-3"
      >
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          <span className="text-[#5F6368]">ความคืบหน้าการเรียน</span>
          <span data-testid="sidebar-progress-percent" className="text-[#1A73E8]">
            {percent}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[#DADCE0]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1A73E8] to-emerald-500 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p data-testid="sidebar-progress-summary" className="mt-1.5 text-[11px] text-[#5F6368]">
          ผ่านภารกิจครบแล้ว {completedCount} จาก {totalActive} หน่วยเรียน
        </p>
      </section>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1" aria-label="เมนูบทเรียน">
        <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#5F6368]">
          เริ่มต้นใช้งาน
        </div>
        <button
          type="button"
          onClick={() => handleNav('home')}
          data-testid="nav-home"
          className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
            activeView === 'home'
              ? 'bg-[#E8F0FE] font-semibold text-[#1A73E8]'
              : 'text-[#3C4043] hover:bg-[#F1F3F4]'
          }`}
        >
          <Home className="h-4 w-4 shrink-0" />
          <span>หน้าแรก & ปูพื้นฐาน</span>
        </button>

        <div className="mt-2 px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#5F6368]">
          บทเรียน 7 หน่วย
        </div>
        {CURRICULUM_UNITS.map((unit) => {
          const isAvailable = unit.status === 'available';
          const isCompleted = progress.completedUnits.includes(unit.id);
          const isActive = activeView === unit.id;

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => {
                if (isAvailable) {
                  handleNav(unit.id);
                } else {
                  onUpcomingClick?.(unit);
                }
              }}
              data-testid={`nav-${unit.id}`}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition ${
                !isAvailable
                  ? 'cursor-pointer text-[#80868B] hover:bg-[#F8F9FA]'
                  : isActive
                  ? 'bg-[#E8F0FE] font-semibold text-[#1A73E8]'
                  : 'text-[#3C4043] hover:bg-[#F1F3F4]'
              }`}
            >
              {isAvailable ? (
                isCompleted ? (
                  <CheckCircle2
                    data-testid={`nav-check-${unit.id}`}
                    className="h-4 w-4 shrink-0 text-emerald-600"
                  />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-[#BDC1C6]" />
                )
              ) : (
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#9AA0A6]" />
              )}
              <div className="min-w-0 flex-1">
                <div className="truncate leading-snug">
                  หน่วยที่ {unit.number}: {unit.title}
                </div>
                {!isAvailable && (
                  <div className="text-[10px] text-[#9AA0A6]">กำลังพัฒนาในเฟสถัดไป</div>
                )}
              </div>
            </button>
          );
        })}

        <div className="mt-2 px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#5F6368]">
          วัดผลหลังเรียน
        </div>
        <button
          type="button"
          onClick={() => handleNav('posttest')}
          data-testid="nav-posttest"
          className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition ${
            activeView === 'posttest'
              ? 'border-[#1A73E8] bg-[#1A73E8] text-white'
              : 'border-[#E8F0FE] bg-[#F8F9FA] text-[#202124] hover:bg-[#E8F0FE]/60'
          }`}
        >
          <span className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 shrink-0" />
            <span>แบบทดสอบหลังเรียน</span>
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              activeView === 'posttest'
                ? 'bg-white/20 text-white'
                : postTestResult
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {postTestResult
              ? `${postTestResult.score}/${postTestResult.totalQuestions}`
              : 'Post-Test'}
          </span>
        </button>
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-[300px] shrink-0 border-r border-[#DADCE0] bg-white lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-[300px] max-w-[85vw] shadow-2xl">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
