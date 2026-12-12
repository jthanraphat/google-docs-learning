import React, { useState, useEffect } from 'react';
import {
  FileText,
  SpellCheck,
  BarChart3,
  Share2,
  Lock,
  Unlock,
  CheckCircle2,
  Circle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  X,
  Globe,
} from 'lucide-react';

const UNIT7_TOPICS = [
  {
    code: '7.1',
    title: 'ตรวจสอบคำสะกดและไวยากรณ์ (Spelling & grammar)',
    items: [
      'Google Docs จะขีดเส้นหยักสีแดงใต้คำที่สะกดผิด และเส้นสีน้ำเงินใต้จุดที่ควรปรับไวยากรณ์',
      'คลิกที่คำที่มีเส้นแดงเพื่อเลือกคำที่ถูกต้องทันที หรือกดเมนู Tools > Spelling and grammar > Spelling and grammar check',
    ],
  },
  {
    code: '7.2',
    title: 'ตรวจสอบสถิติจำนวนคำ (Word count)',
    items: [
      'เปิดผ่านเมนู Tools > Word count หรือกดคีย์ลัด Ctrl + Shift + C (Mac: Cmd + Shift + C)',
      'แสดงจำนวนหน้า (Pages), จำนวนคำ (Words), จำนวนตัวอักษร (Characters) และจำนวนตัวอักษรไม่รวมช่องว่าง',
    ],
  },
  {
    code: '7.3',
    title: 'การจำกัดสิทธิ์การแก้ไขและล็อกไฟล์ (Share & Lock file)',
    items: [
      'กดปุ่ม Share เพื่อตั้งสิทธิ์ผู้เข้าชมเป็น Viewer (อ่านอย่างเดียว) หรือ Commenter (แสดงความคิดเห็นได้อย่างเดียว) ป้องกันผู้อื่นเผลอแก้รายงาน',
      'ใช้โหมด Suggesting เพื่อตรวจแก้แบบขออนุมัติ และใช้คำสั่ง File information > Lock ใน Google Drive เพื่อล็อกไฟล์ฉบับสมบูรณ์',
    ],
  },
];

const INITIAL_TYPOS = {
  t1: { wrong: 'คอมพิวเตอร', correct: 'คอมพิวเตอร์', fixed: false },
  t2: { wrong: 'โปรแกรมม', correct: 'โปรแกรม', fixed: false },
  t3: { wrong: 'อินเทอร์เนต', correct: 'อินเทอร์เน็ต', fixed: false },
};

export default function Unit7View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoPostTest,
  onNotify,
}) {
  const [typos, setTypos] = useState(() => structuredClone(INITIAL_TYPOS));
  const [activeTypoId, setActiveTypoId] = useState(null);

  // Word Count Modal
  const [isWordCountOpen, setIsWordCountOpen] = useState(false);

  // Share Modal & Lock File
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareRole, setShareRole] = useState('editor'); // 'editor' | 'commenter' | 'viewer'
  const [draftShareRole, setDraftShareRole] = useState('editor');
  const [isFileLocked, setIsFileLocked] = useState(false);

  // Keyboard shortcut Ctrl+Shift+C for Word Count
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        openWordCount();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const fixedTypoCount = Object.values(typos).filter((t) => t.fixed).length;

  const handleFixTypo = (id) => {
    const nextTypos = {
      ...typos,
      [id]: { ...typos[id], fixed: true },
    };
    setTypos(nextTypos);
    setActiveTypoId(null);

    const nextFixedCount = Object.values(nextTypos).filter((t) => t.fixed).length;
    if (nextFixedCount === 3 && !missions.fixSpelling) {
      onCompleteMission('unit-7', 'fixSpelling');
      onNotify?.(
        'ภารกิจที่ 1 สำเร็จ! ตรวจและแก้ไขคำสะกดผิดครบทั้ง 3 คำเรียบร้อยแล้ว',
        'success'
      );
    } else {
      onNotify?.(
        `แก้ไขคำว่า "${typos[id].wrong}" → "${typos[id].correct}" แล้ว (${nextFixedCount}/3)`,
        'info'
      );
    }
  };

  const openWordCount = () => {
    setIsWordCountOpen(true);
    if (!missions.wordCount) {
      onCompleteMission('unit-7', 'wordCount');
      onNotify?.(
        'ภารกิจที่ 2 สำเร็จ! เปิดตรวจสอบสถิติจำนวนคำ (Word count) เรียบร้อยแล้ว',
        'success'
      );
    }
  };

  const openShareModal = () => {
    setDraftShareRole(shareRole);
    setIsShareOpen(true);
  };

  const handleSaveShare = () => {
    setShareRole(draftShareRole);
    setIsShareOpen(false);
    if (draftShareRole === 'viewer' && !missions.shareViewer) {
      onCompleteMission('unit-7', 'shareViewer');
      onNotify?.(
        'ภารกิจที่ 3 สำเร็จ! ตั้งค่าสิทธิ์ผู้เข้าชมเป็น Viewer (อ่านอย่างเดียว) เรียบร้อยแล้ว',
        'success'
      );
    } else {
      onNotify?.(`อัปเดตสิทธิ์การแชร์เป็น ${draftShareRole} เรียบร้อยแล้ว`, 'info');
    }
  };

  const handleResetSandbox = () => {
    setTypos(structuredClone(INITIAL_TYPOS));
    setActiveTypoId(null);
    setIsWordCountOpen(false);
    setIsShareOpen(false);
    setShareRole('editor');
    setDraftShareRole('editor');
    setIsFileLocked(false);
    onResetUnit?.('unit-7');
    onNotify?.('รีเซ็ตแบบฝึกหัดหน่วยที่ 7 เรียบร้อยแล้ว', 'info');
  };

  // Compute live document text & word count stats
  const fullDocumentText = `บทสรุปการตรวจทานเอกสารก่อนส่งงาน ปัจจุบันการใช้เครื่อง ${
    typos.t1.fixed ? typos.t1.correct : typos.t1.wrong
  } ร่วมกับ ${
    typos.t2.fixed ? typos.t2.correct : typos.t2.wrong
  } ประมวลผลคำบนคลาวด์ผ่านเครือข่าย ${
    typos.t3.fixed ? typos.t3.correct : typos.t3.wrong
  } ช่วยให้นักศึกษา ปวช. จัดทำรายงานได้รวดเร็ว ก่อนส่งงานให้ครูผู้สอนทุกครั้งควรตรวจสอบคำสะกด ดูสถิติจำนวนคำ และตั้งค่าสิทธิ์การแชร์ให้ปลอดภัย`;

  const charCount = fullDocumentText.length;
  const charNoSpaces = fullDocumentText.replace(/\s+/g, '').length;
  const approxWordCount = 46;

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  const renderWord = (id) => {
    const item = typos[id];
    if (item.fixed) {
      return (
        <span
          data-testid={`u7-fixed-${id}`}
          className="rounded bg-emerald-50 px-1 font-semibold text-emerald-700"
        >
          {item.correct}
        </span>
      );
    }

    return (
      <span className="relative inline-block">
        <button
          type="button"
          onClick={() => setActiveTypoId(activeTypoId === id ? null : id)}
          data-testid={`u7-typo-${id}`}
          className="cursor-pointer rounded px-0.5 font-semibold text-red-700 underline decoration-red-500 decoration-wavy decoration-2 underline-offset-4 hover:bg-red-50"
        >
          {item.wrong}
        </button>

        {activeTypoId === id && (
          <span
            data-testid={`u7-popover-${id}`}
            className="absolute left-0 top-full z-30 mt-1.5 flex w-56 flex-col gap-1.5 rounded-xl border border-[#DADCE0] bg-white p-2.5 text-left shadow-xl"
          >
            <span className="text-[11px] font-semibold text-[#5F6368]">
              คำแนะนำการสะกด (Spelling):
            </span>
            <button
              type="button"
              onClick={() => handleFixTypo(id)}
              data-testid={`u7-apply-fix-${id}`}
              className="rounded-lg bg-[#E8F0FE] px-3 py-1.5 text-left text-xs font-bold text-[#1A73E8] hover:bg-[#1A73E8] hover:text-white"
            >
              เปลี่ยนเป็น "{item.correct}"
            </button>
          </span>
        )}
      </span>
    );
  };

  return (
    <div className="space-y-6" data-testid="unit7-view">
      {/* Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 7 • Review Document
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              ตรวจทานงานเอกสาร (Review Document)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              ตรวจสอบคำสะกดที่ขีดเส้นแดง ดูสถิติจำนวนคำ (Word count) และตั้งค่าสิทธิ์การแชร์เป็น Viewer เพื่อป้องกันการแก้ไขโดยไม่ตั้งใจ
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 7</div>
            <div
              data-testid="unit7-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Content 7.1 - 7.3 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 7.1 – 7.3)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {UNIT7_TOPICS.map((topic) => (
            <div
              key={topic.code}
              className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA]/70 p-4"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#1A73E8] px-2 py-0.5 text-xs font-bold text-white">
                  {topic.code}
                </span>
                <h3 className="text-sm font-bold text-[#202124]">{topic.title}</h3>
              </div>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-[#3C4043]">
                {topic.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Missions Panel */}
      <section
        data-testid="unit7-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Interactive Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              ทำครบทั้ง 3 ข้อเพื่อจบเนื้อหาทั้ง 7 หน่วย และไปทำแบบทดสอบหลังเรียน (15 ข้อ)
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit7-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit7-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.fixSpelling
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.fixSpelling ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: แก้คำสะกดผิด</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  คลิกคำที่ขีดเส้นหยักสีแดงในหน้ากระดาษแล้วแก้ให้ถูกต้องครบทั้ง 3 คำ ({fixedTypoCount}/3)
                </p>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit7-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.wordCount
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.wordCount ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: ดู Word Count</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong className="text-[#1A73E8]">Tools &gt; Word count</strong> (Ctrl+Shift+C) เพื่อตรวจสอบสถิติจำนวนคำและตัวอักษร
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit7-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.shareViewer
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.shareViewer ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: แชร์แบบ Viewer</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong className="text-[#1A73E8]">Share</strong> แล้วเปลี่ยนสิทธิ์ผู้เข้าชมเป็น{' '}
                  <strong className="text-[#1A73E8]">Viewer (อ่านอย่างเดียว)</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {allDone && (
          <div
            data-testid="unit7-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="text-sm font-bold">
                  ยินดีด้วย! คุณผ่านภารกิจครบทุกหน่วยเรียนแล้ว (หน่วยที่ 1–7)
                </div>
                <div className="text-xs text-emerald-700">
                  พร้อมเข้าสู่แบบทดสอบหลังเรียน (Post-Test 15 ข้อ) และส่งผลการเรียนให้ครูผู้สอนได้เลย!
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoPostTest}
              data-testid="unit7-go-posttest-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ทำแบบทดสอบหลังเรียน (15 ข้อ)
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Interactive Sandbox */}
      <section
        data-testid="unit7-sandbox"
        className="overflow-hidden rounded-2xl border border-[#DADCE0] bg-[#F9FBFD] shadow-paper"
      >
        {/* Top Bar with Share Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DADCE0] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A73E8] text-white">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#202124]">
                  รายงานฉบับสมบูรณ์_ตรวจทานก่อนส่ง
                </span>
                {isFileLocked && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    <Lock className="h-3 w-3" /> Locked
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#5F6368]">
                สิทธิ์ปัจจุบัน: <strong>{shareRole === 'viewer' ? 'Viewer (อ่านอย่างเดียว)' : shareRole === 'commenter' ? 'Commenter (แสดงความเห็น)' : 'Editor (แก้ไขได้)'}</strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openShareModal}
            data-testid="u7-btn-share"
            className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#1557B0]"
          >
            <Share2 className="h-4 w-4" />
            Share ({shareRole === 'viewer' ? 'Viewer' : shareRole === 'commenter' ? 'Commenter' : 'Editor'})
          </button>
        </div>

        {/* Review Toolbar */}
        <div className="border-b border-[#DADCE0] bg-[#EDF2FA] px-3 py-2.5">
          <div className="toolbar-scroll flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                const firstUnfixed = Object.keys(typos).find((k) => !typos[k].fixed);
                if (firstUnfixed) {
                  setActiveTypoId(firstUnfixed);
                  onNotify?.('พบคำที่สะกดผิดขีดเส้นสีแดง — คลิกเลือกคำแนะนำเพื่อแก้ไขได้เลย', 'info');
                } else {
                  onNotify?.('ตรวจสอบแล้ว ไม่พบคำสะกดผิดในเอกสาร!', 'success');
                }
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 text-xs font-semibold text-[#202124] hover:bg-[#E8F0FE]"
            >
              <SpellCheck className="h-4 w-4 text-[#1A73E8]" />
              Spelling &amp; grammar ({3 - fixedTypoCount} คำผิด)
            </button>

            <button
              type="button"
              onClick={openWordCount}
              data-testid="u7-btn-word-count"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-[#1A73E8] px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1557B0]"
            >
              <BarChart3 className="h-4 w-4" />
              Tools &gt; Word count (Ctrl+Shift+C)
            </button>

            <button
              type="button"
              onClick={() => {
                setIsFileLocked((v) => !v);
                onNotify?.(
                  !isFileLocked
                    ? 'ล็อกไฟล์ใน Google Drive แล้ว (Lock file) — ป้องกันการแก้ไขเพิ่มเติม'
                    : 'ปลดล็อกไฟล์เรียบร้อยแล้ว',
                  'info'
                );
              }}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                isFileLocked
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#E8F0FE]'
              }`}
            >
              {isFileLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              {isFileLocked ? 'ปลดล็อกไฟล์' : 'Lock file (Drive)'}
            </button>
          </div>
        </div>

        {/* Document Paper with Clickable Red-Underlined Typos */}
        <div className="p-4 sm:p-8">
          <div className="mx-auto max-w-[740px] rounded border border-[#DADCE0] bg-white p-6 shadow-paper sm:p-10">
            <h3 className="text-xl font-bold text-[#202124]">
              บทสรุปการตรวจทานเอกสารก่อนส่งงานครูผู้สอน
            </h3>

            <p className="mt-4 text-[16px] leading-loose text-[#3C4043]">
              ปัจจุบันการใช้เครื่อง {renderWord('t1')} ร่วมกับ {renderWord('t2')}{' '}
              ประมวลผลคำบนคลาวด์ผ่านเครือข่าย {renderWord('t3')}{' '}
              ช่วยให้นักศึกษา ปวช. จัดทำรายงานโครงการและใบงานได้อย่างรวดเร็วและเป็นระบบมากขึ้น
              ก่อนส่งงานให้ครูผู้สอนทุกครั้ง ควรตรวจคำสะกดที่มีเส้นหยักสีแดงให้เรียบร้อย
              เช็กสถิติจำนวนคำด้วยคำสั่ง <strong>Word count</strong>{' '}
              และตั้งค่าสิทธิ์การแชร์เป็น <strong>Viewer</strong> เพื่อป้องกันไม่ให้ผู้อื่นเผลอแก้ไขข้อมูลสำคัญในรายงานของเรา
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F3F4] pt-3 text-xs text-[#5F6368]">
              <span>
                สถานะคำสะกด:{' '}
                <strong className={fixedTypoCount === 3 ? 'text-emerald-600' : 'text-red-600'}>
                  {fixedTypoCount === 3
                    ? '✓ ไม่พบคำสะกดผิด'
                    : `พบคำสะกดผิดคงเหลือ ${3 - fixedTypoCount} คำ (คลิกที่คำขีดเส้นแดงเพื่อแก้)`}
                </strong>
              </span>
              <span>
                สิทธิ์แชร์: <strong>{shareRole}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Word Count Modal */}
        {isWordCountOpen && (
          <div
            data-testid="u7-word-count-modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsWordCountOpen(false);
            }}
          >
            <div className="w-full max-w-[380px] rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
                <h3 className="text-base font-bold text-[#202124]">Word count (จำนวนคำ)</h3>
                <button
                  type="button"
                  onClick={() => setIsWordCountOpen(false)}
                  data-testid="u7-close-word-count"
                  aria-label="ปิดหน้าต่าง Word count"
                  className="rounded-lg p-1 text-[#5F6368] hover:bg-[#F1F3F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 divide-y divide-[#F1F3F4] text-sm">
                <div className="flex justify-between py-2.5">
                  <span className="text-[#5F6368]">Pages (จำนวนหน้า)</span>
                  <span className="font-bold text-[#202124]">1</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#5F6368]">Words (จำนวนคำโดยประมาณ)</span>
                  <span className="font-bold text-[#1A73E8]">{approxWordCount}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#5F6368]">Characters (จำนวนตัวอักษรรวมเว้นวรรค)</span>
                  <span className="font-bold text-[#202124]">{charCount}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#5F6368]">Characters excluding spaces</span>
                  <span className="font-bold text-[#202124]">{charNoSpaces}</span>
                </div>
              </div>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsWordCountOpen(false)}
                  className="rounded-lg bg-[#1A73E8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1557B0]"
                >
                  ตกลง (OK)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Share Permissions Modal */}
        {isShareOpen && (
          <div
            data-testid="u7-share-modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsShareOpen(false);
            }}
          >
            <div className="w-full max-w-[460px] rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#202124]">
                    Share "รายงานฉบับสมบูรณ์_ตรวจทานก่อนส่ง"
                  </h3>
                  <p className="text-xs text-[#5F6368]">กำหนดสิทธิ์การเข้าถึงเอกสาร</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsShareOpen(false)}
                  aria-label="ปิดหน้าต่าง Share"
                  className="rounded-lg p-1 text-[#5F6368] hover:bg-[#F1F3F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#202124]">
                        Anyone with the link
                      </div>
                      <div className="text-[11px] text-[#5F6368]">
                        ทุกคนที่มีลิงก์สามารถเข้าถึงเอกสารนี้ได้
                      </div>
                    </div>
                  </div>

                  <select
                    aria-label="ระดับสิทธิ์การแชร์ (Role)"
                    value={draftShareRole}
                    onChange={(e) => setDraftShareRole(e.target.value)}
                    data-testid="u7-share-role"
                    className="rounded-lg border border-[#1A73E8] bg-white px-3 py-1.5 text-xs font-bold text-[#1A73E8] outline-none"
                  >
                    <option value="editor">Editor (เอดิเตอร์)</option>
                    <option value="commenter">Commenter (แสดงความเห็น)</option>
                    <option value="viewer">Viewer (อ่านอย่างเดียว)</option>
                  </select>
                </div>

                <div className="rounded-lg bg-[#E8F0FE]/60 p-3 text-xs text-[#1557B0]">
                  <strong>คำอธิบายสิทธิ์:</strong>{' '}
                  {draftShareRole === 'viewer'
                    ? 'Viewer — ผู้เปิดลิงก์สามารถอ่านได้อย่างเดียว ไม่สามารถแก้ไขหรือลบเนื้อหาในเอกสารของคุณได้'
                    : draftShareRole === 'commenter'
                    ? 'Commenter — สามารถอ่านและเขียนความคิดเห็น (Comments) แต่แก้ไขเนื้อหาโดยตรงไม่ได้'
                    : 'Editor — สามารถพิมพ์แก้ไข ลบ และจัดรูปแบบทุกส่วนของเอกสารได้'}
                </div>

                <div className="flex justify-end gap-2 border-t border-[#DADCE0] pt-4">
                  <button
                    type="button"
                    onClick={() => setIsShareOpen(false)}
                    className="rounded-lg border border-[#DADCE0] px-4 py-2 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveShare}
                    data-testid="u7-btn-share-done"
                    className="rounded-lg bg-[#1A73E8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1557B0]"
                  >
                    Done (บันทึกสิทธิ์)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
