import React, { useState, useEffect } from 'react';
import {
  FileText,
  FolderInput,
  Download,
  Undo2,
  Redo2,
  Search,
  Scissors,
  Copy,
  ClipboardPaste,
  Eye,
  CheckCircle2,
  Circle,
  RotateCcw,
  ArrowRight,
  X,
  Printer,
  Sparkles,
} from 'lucide-react';

const TARGET_FILENAME = 'รายงานการฝึกงาน';
const TYPO_WORD = 'เทคโนโยลี';
const CORRECT_WORD = 'เทคโนโลยี';

const INITIAL_DOC_TEXT = `บทนำ: การประยุกต์ใช้เทคโนโยลีในสถานประกอบการ

ปัจจุบันสถานประกอบการด้านอุตสาหกรรมและงานช่างได้นำเทคโนโยลีสมัยใหม่เข้ามาช่วยจัดการเอกสารและรายงานผลการปฏิบัติงานอย่างแพร่หลาย นักศึกษา ปวช. จึงจำเป็นต้องฝึกทักษะการใช้เครื่องมือดิจิทัล เช่น Google Docs เพื่อจัดทำรายงานการฝึกงานได้อย่างรวดเร็วและเป็นมืออาชีพ

การเรียนรู้เทคโนโยลีบนคลาวด์ช่วยให้สามารถแก้ไขเอกสารร่วมกับครูนิเทศก์ได้ทุกที่ทุกเวลา`;

const LESSON_TOPICS = [
  {
    code: '1.1',
    title: 'การบริหารจัดการเอกสาร (File Management)',
    items: [
      'ตั้งชื่อไฟล์ (Rename): คลิกที่ชื่อไฟล์มุมซ้ายบน (ค่าเริ่มต้นคือ Untitled document) หรือเมนู File > Rename',
      'ย้ายโฟลเดอร์ (Move): กดไอคอนรูปโฟลเดอร์ข้างชื่อไฟล์ หรือ File > Move เพื่อจัดเก็บเข้าโฟลเดอร์รายวิชาใน Google Drive',
      'ดาวน์โหลด (Download): ไปที่ File > Download เลือกบันทึกเป็น Microsoft Word (.docx) หรือ PDF Document (.pdf)',
    ],
  },
  {
    code: '1.2',
    title: 'การตั้งค่ามุมมองและโหมดทำงาน (View & Modes)',
    items: [
      'ปรับขนาดมุมมอง (Zoom): เลือก 50%, 75%, 100%, 125%, 150% หรือ Fit ให้พอดีหน้าจอ',
      'มุมมองก่อนพิมพ์ (View > Show print layout): แสดงขอบกระดาษ A4 และรอยแบ่งหน้าจริง',
      'โหมดการทำงาน 3 แบบ: Editing (แก้ไขโดยตรง), Suggesting (แนะนำการแก้ไขเป็นสีเขียว), Viewing (อ่านอย่างเดียว)',
    ],
  },
  {
    code: '1.3',
    title: 'การค้นหาและแทนที่ (Find and replace)',
    items: [
      'เปิดผ่านเมนู Edit > Find and replace หรือกดคีย์ลัด Ctrl + H (Mac: Cmd + Shift + H)',
      'ใช้ค้นหาคำที่พิมพ์ผิดทั้งเอกสาร แล้วกด Replace all (แทนที่ทั้งหมด) เพื่อแก้ทุกจุดพร้อมกันในคลิกเดียว',
    ],
  },
  {
    code: '1.4',
    title: 'การย้าย คัดลอก และวาง (Cut, Copy, Paste)',
    items: [
      'Cut (Ctrl + X): ตัดข้อความเพื่อย้ายไปวางตำแหน่งใหม่',
      'Copy (Ctrl + C): คัดลอกข้อความเดิมเก็บไว้ในคลิปบอร์ด',
      'Paste (Ctrl + V): วางข้อความ (หรือกด Ctrl + Shift + V เพื่อวางแบบไม่ติดรูปแบบฟอนต์เดิม)',
    ],
  },
  {
    code: '1.5',
    title: 'การยกเลิกและทำซ้ำ (Undo / Redo)',
    items: [
      'Undo (Ctrl + Z): ย้อนกลับการแก้ไขล่าสุดทันที หากเผลอลบข้อความผิด',
      'Redo (Ctrl + Y): ทำซ้ำคำสั่งที่เพิ่งกด Undo กลับไป',
    ],
  },
];

export default function Unit1View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoNextUnit,
  onNotify,
}) {
  // Document Sandbox State
  const [docTitle, setDocTitle] = useState('Untitled document');
  const [docContent, setDocContent] = useState(INITIAL_DOC_TEXT);
  const [undoStack, setUndoStack] = useState([
    `บทนำ: การประยุกต์ใช้เทคโนโยลีในสถานประกอบการ\n\n(ฉบับร่างเริ่มต้นก่อนเพิ่มเนื้อหาย่อหน้าสรุป)`,
  ]);
  const [redoStack, setRedoStack] = useState([]);

  const [zoom, setZoom] = useState('100%');
  const [printLayout, setPrintLayout] = useState(true);
  const [docMode, setDocMode] = useState('Editing');
  const [clipboardText, setClipboardText] = useState('');

  // Sub-checks for Mission 3 (Zoom 125% + Undo)
  const [hasZoom125, setHasZoom125] = useState(missions.zoomUndo);
  const [hasClickedUndo, setHasClickedUndo] = useState(missions.zoomUndo);

  // Find & Replace Modal State
  const [isFindOpen, setIsFindOpen] = useState(false);
  const [findQuery, setFindQuery] = useState('');
  const [replaceQuery, setReplaceQuery] = useState('');
  const [findFeedback, setFindFeedback] = useState('');

  // Sync sub-checks when unit is externally reset (e.g. Switch User)
  useEffect(() => {
    if (!missions.zoomUndo) {
      setHasZoom125(false);
      setHasClickedUndo(false);
    }
  }, [missions.zoomUndo]);

  // Keyboard shortcut Ctrl+H for Find & Replace
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setIsFindOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Mission 1 check: Rename from Untitled document to target name
  const handleTitleChange = (val) => {
    setDocTitle(val);
    if (val.trim() === TARGET_FILENAME && !missions.rename) {
      onCompleteMission('unit-1', 'rename');
      onNotify?.('ภารกิจที่ 1 สำเร็จ! เปลี่ยนชื่อไฟล์เอกสารเรียบร้อยแล้ว', 'success');
    }
  };

  // Helper to update content with undo stack
  const updateContentWithHistory = (newText) => {
    setUndoStack((prev) => [...prev, docContent]);
    setRedoStack([]);
    setDocContent(newText);
  };

  // Mission 2: Find & Replace All
  const matchCount = findQuery
    ? docContent.split(findQuery).length - 1
    : 0;

  const handleReplaceAll = () => {
    if (!findQuery) {
      setFindFeedback('กรุณาพิมพ์คำที่ต้องการค้นหาก่อน');
      return;
    }
    const occurrences = docContent.split(findQuery).length - 1;
    if (occurrences === 0) {
      setFindFeedback(`ไม่พบคำว่า "${findQuery}" ในเอกสาร`);
      return;
    }
    const updated = docContent.split(findQuery).join(replaceQuery);
    updateContentWithHistory(updated);
    setFindFeedback(`แทนที่ "${findQuery}" ด้วย "${replaceQuery}" สำเร็จทั้งหมด ${occurrences} จุด!`);

    if (
      findQuery.trim() === TYPO_WORD &&
      replaceQuery.trim() === CORRECT_WORD &&
      !missions.findReplace
    ) {
      onCompleteMission('unit-1', 'findReplace');
      onNotify?.(
        `ภารกิจที่ 2 สำเร็จ! แทนที่คำผิด "${TYPO_WORD}" เป็น "${CORRECT_WORD}" ครบทุกจุดแล้ว`,
        'success'
      );
    }
  };

  // Mission 3 part A: Zoom to 125%
  const handleZoomChange = (nextZoom) => {
    setZoom(nextZoom);
    if (nextZoom === '125%') {
      setHasZoom125(true);
      if (hasClickedUndo && !missions.zoomUndo) {
        onCompleteMission('unit-1', 'zoomUndo');
        onNotify?.('ภารกิจที่ 3 สำเร็จ! ปรับ Zoom 125% และทดลอง Undo ครบถ้วน', 'success');
      } else if (!missions.zoomUndo) {
        onNotify?.('ปรับ Zoom เป็น 125% แล้ว เหลือทดลองกดปุ่ม Undo อีก 1 ขั้นตอน!', 'info');
      }
    }
  };

  // Mission 3 part B: Undo
  const handleUndo = () => {
    if (undoStack.length === 0) {
      onNotify?.('ไม่มีประวัติการแก้ไขให้ย้อนกลับแล้ว ลองพิมพ์แก้ไขในกระดาษก่อนกด Undo', 'info');
      return;
    }
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, docContent]);
    setDocContent(previous);
    setHasClickedUndo(true);

    if (hasZoom125 && !missions.zoomUndo) {
      onCompleteMission('unit-1', 'zoomUndo');
      onNotify?.('ภารกิจที่ 3 สำเร็จ! ปรับ Zoom 125% และกด Undo ย้อนกลับการแก้ไขเรียบร้อย', 'success');
    } else if (!missions.zoomUndo) {
      onNotify?.('ย้อนกลับ (Undo) สำเร็จ! อย่าลืมปรับ Zoom เป็น 125% เพื่อพิชิตภารกิจที่ 3', 'info');
    }
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setUndoStack((prev) => [...prev, docContent]);
    setDocContent(next);
    onNotify?.('ทำซ้ำ (Redo) เรียบร้อยแล้ว', 'info');
  };

  const handleCopySample = () => {
    const firstLine = docContent.split('\n')[0] || '';
    setClipboardText(firstLine);
    onNotify?.(`คัดลอก (Copy) "${firstLine.slice(0, 28)}..." ลงคลิปบอร์ดจำลองแล้ว`, 'info');
  };

  const handleCutSample = () => {
    const lines = docContent.split('\n');
    const lastLine = lines[lines.length - 1] || '';
    if (!lastLine.trim()) return;
    setClipboardText(lastLine);
    updateContentWithHistory(lines.slice(0, -1).join('\n'));
    onNotify?.('ตัดข้อความย่อหน้าสุดท้าย (Cut) แล้ว สามารถกด Paste หรือ Undo ได้', 'info');
  };

  const handlePasteSample = () => {
    if (!clipboardText) {
      onNotify?.('คลิปบอร์ดจำลองยังว่างอยู่ ลองกด Copy หรือ Cut ก่อนนะคะ', 'info');
      return;
    }
    updateContentWithHistory(`${docContent}\n\n${clipboardText}`);
    onNotify?.('วางข้อความ (Paste) ต่อท้ายเอกสารเรียบร้อย', 'info');
  };

  const handleResetSandbox = () => {
    setDocTitle('Untitled document');
    setDocContent(INITIAL_DOC_TEXT);
    setUndoStack([
      `บทนำ: การประยุกต์ใช้เทคโนโยลีในสถานประกอบการ\n\n(ฉบับร่างเริ่มต้นก่อนเพิ่มเนื้อหาย่อหน้าสรุป)`,
    ]);
    setRedoStack([]);
    setZoom('100%');
    setPrintLayout(true);
    setDocMode('Editing');
    setFindQuery('');
    setReplaceQuery('');
    setFindFeedback('');
    setHasZoom125(false);
    setHasClickedUndo(false);
    onResetUnit?.('unit-1');
    onNotify?.('รีเซ็ตหน้ากระดาษจำลองหน่วยที่ 1 เรียบร้อยแล้ว', 'info');
  };

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  const zoomScale =
    zoom === '75%'
      ? 'text-[13px]'
      : zoom === '125%'
      ? 'text-[18px]'
      : zoom === '150%'
      ? 'text-[21px]'
      : 'text-[15px]';

  // Helper to render highlighted matches when Find modal is open
  const renderHighlightedPreview = () => {
    if (!isFindOpen || !findQuery) return null;
    const parts = docContent.split(findQuery);
    if (parts.length <= 1) return null;
    return (
      <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        <strong>พบคำค้นหา "{findQuery}" จำนวน {parts.length - 1} จุดในเอกสาร:</strong>{' '}
        กดปุ่ม <strong>Replace all (แทนที่ทั้งหมด)</strong> เพื่อแก้ไขทุกตำแหน่งพร้อมกัน
      </div>
    );
  };

  return (
    <div className="space-y-6" data-testid="unit1-view">
      {/* Unit Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 1 • Manage Document
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              จัดการงานเอกสาร (Manage Document)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              เรียนรู้การตั้งชื่อ จัดเก็บ ปรับมุมมอง ค้นหา-แทนที่คำผิด และย้อนกลับการแก้ไข พร้อมฝึกปฏิบัติจริงบนหน้ากระดาษจำลองด้านล่าง
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 1</div>
            <div
              data-testid="unit1-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Learning Content 1.1 - 1.5 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 1.1 – 1.5)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {LESSON_TOPICS.map((topic) => (
            <div
              key={topic.code}
              className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA]/70 p-4"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#1A73E8] px-2 py-0.5 font-heading text-xs font-bold text-white">
                  {topic.code}
                </span>
                <h3 className="text-sm font-bold text-[#202124]">{topic.title}</h3>
              </div>
              <ul className="mt-2.5 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-[#3C4043] list-disc">
                {topic.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Checklist Panel */}
      <section
        data-testid="unit1-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Interactive Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              ทำครบทั้ง 3 ข้อบนหน้ากระดาษจำลองด้านล่างเพื่อปลดล็อกเครื่องหมายถูกประจำหน่วยที่ 1
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit1-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit1-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.rename
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.rename ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: ตั้งชื่อไฟล์</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เปลี่ยนชื่อเอกสารจาก <code className="rounded bg-[#F1F3F4] px-1">Untitled document</code> เป็น{' '}
                  <strong className="text-[#1A73E8]">{TARGET_FILENAME}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit1-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.findReplace
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.findReplace ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: Find & Replace</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong>Find and replace</strong> ค้นหาคำผิด{' '}
                  <strong className="text-red-600">{TYPO_WORD}</strong> แล้วแทนที่ทั้งหมดด้วย{' '}
                  <strong className="text-emerald-700">{CORRECT_WORD}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit1-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.zoomUndo
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.zoomUndo ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: Zoom & Undo</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  ปรับ <strong>Zoom เป็น 125%</strong> และกดปุ่ม <strong>Undo</strong> ย้อนกลับการแก้ไขล่าสุด
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      hasZoom125 || missions.zoomUndo
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {hasZoom125 || missions.zoomUndo ? '✓' : '○'} Zoom 125%
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      hasClickedUndo || missions.zoomUndo
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {hasClickedUndo || missions.zoomUndo ? '✓' : '○'} กด Undo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Completion Banner */}
        {allDone && (
          <div
            data-testid="unit1-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="font-heading text-sm font-bold">
                  ยอดเยี่ยมมาก! ผ่านภารกิจหน่วยที่ 1 ครบทั้งหมดแล้ว
                </div>
                <div className="text-xs text-emerald-700">
                  ระบบบันทึกความคืบหน้าลงในเครื่องและปลดล็อกเครื่องหมายถูกให้เรียบร้อยแล้ว
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoNextUnit}
              data-testid="unit1-next-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ไปเรียนหน่วยที่ 2 ต่อ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* Google Docs Interactive Sandbox                           */}
      {/* ========================================================= */}
      <section
        data-testid="unit1-sandbox"
        className="relative overflow-hidden rounded-2xl border border-[#DADCE0] bg-[#F9FBFD] shadow-paper"
      >
        {/* Simulated Google Docs Top Title Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DADCE0] bg-white px-4 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1A73E8] text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  aria-label="ชื่อไฟล์เอกสาร (Rename)"
                  data-testid="sandbox-doc-title"
                  className="w-full max-w-[260px] rounded border border-transparent bg-[#F8F9FA] px-2.5 py-1 font-heading text-sm font-semibold text-[#202124] hover:border-[#DADCE0] focus:border-[#1A73E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
                />
                <span className="text-[11px] text-emerald-700 font-medium">
                  ☁ บันทึกอัตโนมัติใน Drive แล้ว
                </span>
              </div>
              <div className="mt-1 flex flex-wrap gap-3 text-xs text-[#5F6368]">
                <button
                  type="button"
                  onClick={() =>
                    onNotify?.('File > Move: ย้ายเอกสารไปยังโฟลเดอร์ "งานวิชาคอมพิวเตอร์ ปวช." แล้ว (จำลอง)', 'info')
                  }
                  className="inline-flex items-center gap-1 hover:text-[#1A73E8]"
                >
                  <FolderInput className="h-3.5 w-3.5" /> File &gt; Move
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNotify?.(`File > Download: เตรียมส่งออก "${docTitle}.pdf" (จำลอง)`, 'info')
                  }
                  className="inline-flex items-center gap-1 hover:text-[#1A73E8]"
                >
                  <Download className="h-3.5 w-3.5" /> File &gt; Download (.pdf)
                </button>
              </div>
            </div>
          </div>

          {/* Mode Badge */}
          <div className="flex items-center gap-2">
            <label htmlFor="unit1ModeSelect" className="sr-only">
              โหมดเอกสาร
            </label>
            <select
              id="unit1ModeSelect"
              value={docMode}
              onChange={(e) => {
                setDocMode(e.target.value);
                onNotify?.(`สลับเป็นโหมด ${e.target.value} แล้ว`, 'info');
              }}
              className="rounded-full border border-[#1A73E8]/30 bg-[#E8F0FE] px-3 py-1.5 text-xs font-semibold text-[#1A73E8] outline-none"
            >
              <option value="Editing">✏ Editing (แก้ไข)</option>
              <option value="Suggesting">💬 Suggesting (แนะนำ)</option>
              <option value="Viewing">👁 Viewing (อ่านอย่างเดียว)</option>
            </select>
          </div>
        </div>

        {/* Touch-friendly Horizontal Scrollable Toolbar */}
        <div className="border-b border-[#DADCE0] bg-[#EDF2FA] px-3 py-2">
          <div className="toolbar-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={handleUndo}
              data-testid="sandbox-btn-undo"
              title="Undo (Ctrl+Z)"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-transparent bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#202124] shadow-sm transition hover:border-[#1A73E8]/40 hover:bg-[#E8F0FE]"
            >
              <Undo2 className="h-4 w-4 text-[#1A73E8]" />
              Undo
            </button>

            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              data-testid="sandbox-btn-redo"
              title="Redo (Ctrl+Y)"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-transparent bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#202124] shadow-sm transition hover:border-[#1A73E8]/40 hover:bg-[#E8F0FE] disabled:opacity-45"
            >
              <Redo2 className="h-4 w-4 text-[#5F6368]" />
              Redo
            </button>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            {/* Zoom Select */}
            <div className="flex shrink-0 items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1 shadow-sm">
              <span className="text-[11px] font-semibold text-[#5F6368]">Zoom:</span>
              <select
                aria-label="ระดับการซูม (Zoom)"
                value={zoom}
                onChange={(e) => handleZoomChange(e.target.value)}
                data-testid="sandbox-select-zoom"
                className="min-h-[32px] bg-transparent text-xs font-bold text-[#202124] outline-none"
              >
                <option value="75%">75%</option>
                <option value="100%">100%</option>
                <option value="125%">125%</option>
                <option value="150%">150%</option>
              </select>
            </div>

            {/* Print Layout Toggle */}
            <button
              type="button"
              onClick={() => setPrintLayout((v) => !v)}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                printLayout
                  ? 'bg-[#E8F0FE] text-[#1A73E8] border border-[#1A73E8]/30'
                  : 'bg-white/80 text-[#5F6368]'
              }`}
            >
              <Printer className="h-4 w-4" />
              Print layout
            </button>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            {/* Find & Replace Button */}
            <button
              type="button"
              onClick={() => {
                setIsFindOpen(true);
                setFindFeedback('');
              }}
              data-testid="sandbox-btn-find-replace"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-[#1A73E8] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1557B0]"
            >
              <Search className="h-4 w-4" />
              Find and replace (Ctrl+H)
            </button>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            {/* Cut / Copy / Paste */}
            <button
              type="button"
              onClick={handleCutSample}
              title="Cut (Ctrl+X)"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-[#3C4043] hover:bg-[#E8F0FE]"
            >
              <Scissors className="h-3.5 w-3.5" /> Cut
            </button>
            <button
              type="button"
              onClick={handleCopySample}
              title="Copy (Ctrl+C)"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-[#3C4043] hover:bg-[#E8F0FE]"
            >
              <Copy className="h-3.5 w-3.5" /> Copy
            </button>
            <button
              type="button"
              onClick={handlePasteSample}
              title="Paste (Ctrl+V)"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-[#3C4043] hover:bg-[#E8F0FE]"
            >
              <ClipboardPaste className="h-3.5 w-3.5" /> Paste
            </button>
          </div>
        </div>

        {/* Simulated Paper Canvas */}
        <div className="p-4 sm:p-8">
          {renderHighlightedPreview()}

          <div
            className={`mx-auto transition-all duration-200 ${
              printLayout
                ? 'max-w-[740px] rounded border border-[#DADCE0] bg-white p-6 shadow-paper sm:p-10'
                : 'max-w-full rounded-lg border border-dashed border-[#DADCE0] bg-white p-5'
            }`}
          >
            {docMode === 'Viewing' && (
              <div className="mb-3 flex items-center gap-1.5 rounded-lg bg-[#E8F0FE] px-3 py-1.5 text-xs font-semibold text-[#1A73E8]">
                <Eye className="h-4 w-4" />
                กำลังอยู่ในโหมด Viewing (อ่านอย่างเดียว) — สลับกลับเป็น Editing เพื่อพิมพ์แก้ไข
              </div>
            )}

            <textarea
              value={docContent}
              readOnly={docMode === 'Viewing'}
              onChange={(e) => updateContentWithHistory(e.target.value)}
              rows={9}
              aria-label="พื้นที่หน้ากระดาษเอกสารจำลอง"
              data-testid="sandbox-doc-textarea"
              className={`w-full resize-y border-0 bg-transparent leading-relaxed text-[#202124] outline-none ${zoomScale} ${
                docMode === 'Suggesting' ? 'text-emerald-800' : ''
              }`}
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F3F4] pt-3 text-xs text-[#5F6368]">
              <span>
                มุมมอง: <strong>{printLayout ? 'Print layout' : 'Pageless'}</strong> • Zoom:{' '}
                <strong>{zoom}</strong> • โหมด: <strong>{docMode}</strong>
              </span>
              <span>
                ประวัติ Undo: <strong>{undoStack.length}</strong> ขั้นตอน
              </span>
            </div>
          </div>
        </div>

        {/* Find & Replace Dialog Overlay */}
        {isFindOpen && (
          <div
            data-testid="find-replace-modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsFindOpen(false);
            }}
          >
            <div className="w-full max-w-[440px] rounded-2xl border border-[#DADCE0] bg-white p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#202124]">
                    Find and replace (ค้นหาและแทนที่)
                  </h3>
                  <p className="text-xs text-[#5F6368]">คีย์ลัดใน Google Docs จริง: Ctrl + H</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFindOpen(false)}
                  aria-label="ปิดหน้าต่างค้นหาและแทนที่"
                  data-testid="btn-close-find-replace"
                  className="rounded-lg p-1.5 text-[#5F6368] hover:bg-[#F1F3F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3.5">
                <div>
                  <label htmlFor="inputFindWord" className="mb-1 block text-xs font-semibold text-[#202124]">
                    ค้นหา (Find)
                  </label>
                  <input
                    id="inputFindWord"
                    type="text"
                    placeholder={`เช่น ${TYPO_WORD}`}
                    value={findQuery}
                    onChange={(e) => {
                      setFindQuery(e.target.value);
                      setFindFeedback('');
                    }}
                    data-testid="input-find-word"
                    className="w-full rounded-lg border border-[#DADCE0] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                  />
                  {findQuery && (
                    <p className="mt-1 text-xs font-medium text-[#1A73E8]">
                      พบคำนี้ในเอกสาร {matchCount} ตำแหน่ง
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inputReplaceWord" className="mb-1 block text-xs font-semibold text-[#202124]">
                    แทนที่ด้วย (Replace with)
                  </label>
                  <input
                    id="inputReplaceWord"
                    type="text"
                    placeholder={`เช่น ${CORRECT_WORD}`}
                    value={replaceQuery}
                    onChange={(e) => setReplaceQuery(e.target.value)}
                    data-testid="input-replace-word"
                    className="w-full rounded-lg border border-[#DADCE0] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                  />
                </div>

                {findFeedback && (
                  <div
                    data-testid="find-replace-feedback"
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800"
                  >
                    {findFeedback}
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsFindOpen(false)}
                    className="rounded-lg border border-[#DADCE0] px-3.5 py-2 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
                  >
                    ปิด
                  </button>
                  <button
                    type="button"
                    onClick={handleReplaceAll}
                    data-testid="btn-replace-all"
                    className="rounded-lg bg-[#1A73E8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1557B0]"
                  >
                    Replace all (แทนที่ทั้งหมด)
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
