import React, { useState, useEffect } from 'react';
import { AlertCircle, X, GraduationCap } from 'lucide-react';
import { saveStudentProfile } from '../utils/storage.js';

export const PRESET_MAJORS = [
  'ช่างก่อสร้าง',
  'ช่างยนต์',
  'ช่างเชื่อมโลหะ',
  'เทคโนโลยียางและพอลิเมอร์',
  'ช่างไฟฟ้า',
  'เทคโนโลยีสารสนเทศ',
];

export const PRESET_PREFIXES = ['นาย', 'นางสาว', 'อื่นๆ'];
export const PRESET_CLASS_LEVELS = ['ปวช.1', 'ปวช.2', 'ปวช.3'];

function validateField(name, values) {
  switch (name) {
    case 'studentId': {
      const val = (values.studentId || '').trim();
      if (!val) return 'กรุณากรอกรหัสนักศึกษา';
      if (/[^0-9]/.test(val)) {
        return 'รหัสนักศึกษาต้องเป็นตัวเลขเท่านั้น ห้ามมีตัวอักษร ช่องว่าง หรือสัญลักษณ์';
      }
      if (val.length < 8 || val.length > 12) {
        return `รหัสนักศึกษาต้องมีความยาว 8–12 หลัก (ปัจจุบันกรอก ${val.length} หลัก)`;
      }
      return '';
    }
    case 'prefix':
      return PRESET_PREFIXES.includes((values.prefix || '').trim())
        ? ''
        : 'กรุณาเลือกคำนำหน้าชื่อ';
    case 'fullName': {
      const val = (values.fullName || '').trim();
      if (!val) return 'กรุณากรอกชื่อ-นามสกุล';
      const parts = val.split(/\s+/).filter(Boolean);
      if (parts.length < 2) {
        return 'กรุณากรอกทั้งชื่อและนามสกุล คั่นด้วยช่องว่าง (อย่างน้อย 2 ส่วน เช่น สมชาย ใจดี)';
      }
      return '';
    }
    case 'classLevel':
      return PRESET_CLASS_LEVELS.includes((values.classLevel || '').trim())
        ? ''
        : 'กรุณาเลือกระดับชั้น (ปวช.1 – ปวช.3)';
    case 'studyGroup':
      return (values.studyGroup || '').trim()
        ? ''
        : 'กรุณากรอกกลุ่มเรียนหรือห้องเรียน (เช่น กลุ่ม 1 หรือ ห้อง 1)';
    case 'major':
      return (values.major || '').trim() ? '' : 'กรุณาเลือกสาขาวิชา';
    case 'customMajor':
      if (values.major === 'อื่นๆ' && !(values.customMajor || '').trim()) {
        return 'กรุณาระบุชื่อสาขาวิชาของคุณ';
      }
      return '';
    default:
      return '';
  }
}

export default function RegistrationModal({
  isOpen,
  mode = 'create', // 'create' | 'edit'
  existingProfile = null,
  onSaved,
  onClose,
}) {
  const [values, setValues] = useState({
    studentId: '',
    prefix: '',
    fullName: '',
    classLevel: '',
    studyGroup: '',
    major: '',
    customMajor: '',
  });
  const [errors, setErrors] = useState({});
  const [showSummaryAlert, setShowSummaryAlert] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setShowSummaryAlert(false);

    if (mode === 'edit' && existingProfile) {
      const isPreset = PRESET_MAJORS.includes(existingProfile.major);
      setValues({
        studentId: existingProfile.studentId || '',
        prefix: existingProfile.prefix || '',
        fullName: existingProfile.fullName || '',
        classLevel: existingProfile.classLevel || '',
        studyGroup: existingProfile.studyGroup || '',
        major: isPreset ? existingProfile.major : existingProfile.major ? 'อื่นๆ' : '',
        customMajor: isPreset ? '' : existingProfile.major || '',
      });
    } else {
      setValues({
        studentId: '',
        prefix: '',
        fullName: '',
        classLevel: '',
        studyGroup: '',
        major: '',
        customMajor: '',
      });
    }
  }, [isOpen, mode, existingProfile]);

  useEffect(() => {
    if (!isOpen || mode !== 'edit') return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, mode, onClose]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    const next = { ...values, [field]: value };
    if (field === 'major' && value !== 'อื่นๆ') {
      next.customMajor = '';
    }
    setValues(next);

    if (errors[field] || (field === 'studentId' && value.length > 0)) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, next),
        ...(field === 'major' && value !== 'อื่นๆ' ? { customMajor: '' } : {}),
      }));
    }
  };

  const handleBlur = (field) => {
    if (values[field].trim() !== '' || errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, values),
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fields = [
      'studentId',
      'prefix',
      'fullName',
      'classLevel',
      'studyGroup',
      'major',
      'customMajor',
    ];
    const nextErrors = {};
    let valid = true;
    for (const f of fields) {
      const msg = validateField(f, values);
      if (msg) {
        nextErrors[f] = msg;
        valid = false;
      }
    }
    setErrors(nextErrors);

    if (!valid) {
      setShowSummaryAlert(true);
      return;
    }

    setShowSummaryAlert(false);
    const nowIso = new Date().toISOString();
    const resolvedMajor =
      values.major === 'อื่นๆ' ? values.customMajor.trim() : values.major.trim();

    const profileData = {
      studentId: values.studentId.trim(),
      prefix: values.prefix.trim(),
      fullName: values.fullName.trim().replace(/\s+/g, ' '),
      classLevel: values.classLevel.trim(),
      studyGroup: values.studyGroup.trim(),
      major: resolvedMajor,
      majorSelection: values.major.trim(),
      registeredAt:
        mode === 'edit' && existingProfile?.registeredAt
          ? existingProfile.registeredAt
          : nowIso,
      updatedAt: nowIso,
    };

    saveStudentProfile(profileData);
    onSaved?.(profileData, { isEdit: mode === 'edit' });
  };

  const inputBase =
    'w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#202124] bg-white outline-none transition focus:ring-2';
  const getInputClass = (field) =>
    `${inputBase} ${
      errors[field]
        ? 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-200'
        : 'border-[#DADCE0] focus:border-[#1A73E8] focus:ring-[#1A73E8]/20'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      data-testid="registration-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget && mode === 'edit') {
          onClose?.();
        }
      }}
    >
      <div className="w-full max-w-[620px] max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#DADCE0]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#DADCE0] bg-gradient-to-b from-[#E8F0FE]/70 to-white px-6 py-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] border border-[#1A73E8]/20 px-3 py-0.5 text-xs font-semibold text-[#1A73E8] mb-2">
              <GraduationCap className="h-3.5 w-3.5" />
              {mode === 'edit' ? 'แก้ไขข้อมูลผู้เรียน' : 'ลงทะเบียนบังคับก่อนเริ่มเรียน'}
            </span>
            <h2 id="reg-modal-title" className="text-xl font-bold text-[#202124]">
              {mode === 'edit'
                ? 'แก้ไขข้อมูลส่วนตัวนักศึกษา'
                : 'ยินดีต้อนรับสู่บทเรียน Google Docs (ปวช.)'}
            </h2>
            <p className="mt-1 text-sm text-[#5F6368]">
              {mode === 'edit'
                ? 'แก้ไขคำสะกดชื่อ รหัสนักศึกษา หรือข้อมูลห้องเรียนได้โดยไม่ล้างความคืบหน้าบทเรียน'
                : 'กรุณากรอกข้อมูลนักศึกษาให้ครบทั้ง 5 ส่วน เพื่อบันทึกความคืบหน้าและเชื่อมต่อคะแนนแบบทดสอบหลังเรียน'}
            </p>
          </div>
          {mode === 'edit' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              data-testid="btn-close-reg-modal"
              className="rounded-lg border border-[#DADCE0] p-2 text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5" data-testid="registration-form">
          {showSummaryAlert && (
            <div
              role="alert"
              data-testid="form-summary-alert"
              className="flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>กรุณาตรวจสอบและแก้ไขข้อมูลที่ระบุสีแดงให้ครบถ้วนถูกต้อง</span>
            </div>
          )}

          {/* 1. Student ID */}
          <div>
            <label htmlFor="inputStudentId" className="mb-1.5 block text-sm font-semibold text-[#202124]">
              1. รหัสนักศึกษา <span className="text-red-600">*</span>{' '}
              <span className="font-normal text-xs text-[#5F6368]">(ตัวเลขเท่านั้น 8–12 หลัก)</span>
            </label>
            <input
              id="inputStudentId"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="เช่น 6620101001"
              value={values.studentId}
              onChange={(e) => handleChange('studentId', e.target.value)}
              onBlur={() => handleBlur('studentId')}
              data-testid="input-student-id"
              className={getInputClass('studentId')}
            />
            {errors.studentId && (
              <p role="alert" data-testid="error-student-id" className="mt-1 text-xs font-semibold text-red-600">
                {errors.studentId}
              </p>
            )}
          </div>

          {/* 2 & 3. Prefix + Full Name */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[205px_1fr]">
            <div>
              <label htmlFor="selectPrefix" className="mb-1.5 block text-sm font-semibold text-[#202124]">
                2. คำนำหน้า <span className="text-red-600">*</span>
              </label>
              <select
                id="selectPrefix"
                value={values.prefix}
                onChange={(e) => handleChange('prefix', e.target.value)}
                onBlur={() => handleBlur('prefix')}
                data-testid="select-prefix"
                className={`${getInputClass('prefix')} whitespace-nowrap`}
              >
                <option value="">-- เลือกคำนำหน้า --</option>
                {PRESET_PREFIXES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              {errors.prefix && (
                <p role="alert" data-testid="error-prefix" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.prefix}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inputFullName" className="mb-1.5 block text-sm font-semibold text-[#202124]">
                3. ชื่อ-นามสกุล <span className="text-red-600">*</span>{' '}
                <span className="font-normal text-xs text-[#5F6368]">(คั่นด้วยเว้นวรรค)</span>
              </label>
              <input
                id="inputFullName"
                type="text"
                autoComplete="name"
                placeholder="เช่น สมชาย ใจดี"
                value={values.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                onBlur={() => handleBlur('fullName')}
                data-testid="input-full-name"
                className={getInputClass('fullName')}
              />
              {errors.fullName && (
                <p role="alert" data-testid="error-full-name" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.fullName}
                </p>
              )}
            </div>
          </div>

          {/* 4. Class Level & Study Group */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="selectClassLevel" className="mb-1.5 block text-sm font-semibold text-[#202124]">
                4. ระดับชั้น <span className="text-red-600">*</span>
              </label>
              <select
                id="selectClassLevel"
                value={values.classLevel}
                onChange={(e) => handleChange('classLevel', e.target.value)}
                onBlur={() => handleBlur('classLevel')}
                data-testid="select-class-level"
                className={getInputClass('classLevel')}
              >
                <option value="">-- เลือกระดับชั้น --</option>
                {PRESET_CLASS_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
              {errors.classLevel && (
                <p role="alert" data-testid="error-class-level" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.classLevel}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inputStudyGroup" className="mb-1.5 block text-sm font-semibold text-[#202124]">
                กลุ่มเรียน / ห้อง <span className="text-red-600">*</span>
              </label>
              <input
                id="inputStudyGroup"
                type="text"
                placeholder="เช่น กลุ่ม 1 หรือ ห้อง 1"
                value={values.studyGroup}
                onChange={(e) => handleChange('studyGroup', e.target.value)}
                onBlur={() => handleBlur('studyGroup')}
                data-testid="input-study-group"
                className={getInputClass('studyGroup')}
              />
              {errors.studyGroup && (
                <p role="alert" data-testid="error-study-group" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.studyGroup}
                </p>
              )}
            </div>
          </div>

          {/* 5. Major */}
          <div>
            <label htmlFor="selectMajor" className="mb-1.5 block text-sm font-semibold text-[#202124]">
              5. สาขาวิชา <span className="text-red-600">*</span>
            </label>
            <select
              id="selectMajor"
              value={values.major}
              onChange={(e) => handleChange('major', e.target.value)}
              onBlur={() => handleBlur('major')}
              data-testid="select-major"
              className={getInputClass('major')}
            >
              <option value="">-- เลือกสาขาวิชา --</option>
              {PRESET_MAJORS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
              <option value="อื่นๆ">อื่นๆ (ระบุชื่อสาขาวิชาเอง)</option>
            </select>
            {errors.major && (
              <p role="alert" data-testid="error-major" className="mt-1 text-xs font-semibold text-red-600">
                {errors.major}
              </p>
            )}
          </div>

          {/* Conditional Custom Major */}
          {values.major === 'อื่นๆ' && (
            <div data-testid="group-custom-major">
              <label htmlFor="inputCustomMajor" className="mb-1.5 block text-sm font-semibold text-[#202124]">
                ระบุชื่อสาขาวิชาของคุณ <span className="text-red-600">*</span>
              </label>
              <input
                id="inputCustomMajor"
                type="text"
                placeholder="เช่น อิเล็กทรอนิกส์ หรือ คอมพิวเตอร์ธุรกิจ"
                value={values.customMajor}
                onChange={(e) => handleChange('customMajor', e.target.value)}
                onBlur={() => handleBlur('customMajor')}
                data-testid="input-custom-major"
                className={getInputClass('customMajor')}
              />
              {errors.customMajor && (
                <p role="alert" data-testid="error-custom-major" className="mt-1 text-xs font-semibold text-red-600">
                  {errors.customMajor}
                </p>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex flex-col-reverse gap-2.5 border-t border-[#DADCE0] pt-4 sm:flex-row sm:justify-end">
            {mode === 'edit' && (
              <button
                type="button"
                onClick={onClose}
                data-testid="btn-cancel-edit"
                className="rounded-lg border border-[#DADCE0] bg-white px-4 py-2.5 text-sm font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
              >
                ยกเลิก
              </button>
            )}
            <button
              type="submit"
              data-testid="btn-submit-registration"
              className="rounded-lg bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1557B0] active:scale-[0.99]"
            >
              {mode === 'edit' ? 'บันทึกการแก้ไข' : 'บันทึกข้อมูลและเริ่มเรียน'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
