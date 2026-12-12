import React, { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { formatDisplayName } from '../utils/storage.js';

export default function SwitchUserModal({ isOpen, profile, onCancel, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="switch-modal-title"
      data-testid="switch-user-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel?.();
      }}
    >
      <div className="w-full max-w-[450px] rounded-2xl border border-[#DADCE0] bg-white p-6 text-center shadow-2xl">
        <div className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h2 id="switch-modal-title" className="text-lg font-bold text-[#202124]">
          ยืนยันการเปลี่ยนผู้เรียนและล้างข้อมูล?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
          การดำเนินการนี้จะ<strong className="text-[#202124]">ล้างข้อมูลโปรไฟล์ ความคืบหน้าภารกิจ (Progress Bar) และประวัติแบบทดสอบ</strong>ในเครื่องนี้ทั้งหมด เพื่อให้เพื่อนคนถัดไปลงทะเบียนเริ่มเรียนใหม่ตั้งแต่ต้น
        </p>

        {profile && (
          <div
            data-testid="switch-modal-current-user"
            className="mt-4 rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-3 text-left text-xs leading-relaxed text-[#202124]"
          >
            <div>
              <strong>ผู้เรียนปัจจุบัน:</strong> {formatDisplayName(profile)}
            </div>
            <div>
              <strong>รหัสนักศึกษา:</strong> {profile.studentId} • {profile.classLevel} {profile.studyGroup}
            </div>
            <div>
              <strong>สาขาวิชา:</strong> {profile.major}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onCancel}
            data-testid="btn-cancel-switch"
            className="rounded-lg border border-[#DADCE0] bg-white px-4 py-2.5 text-sm font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            onClick={onConfirm}
            data-testid="btn-confirm-switch"
            className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            ยืนยันเปลี่ยนผู้เรียน (ล้างข้อมูล)
          </button>
        </div>
      </div>
    </div>
  );
}
