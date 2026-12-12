import React, { useState } from 'react';
import {
  FileText,
  SlidersHorizontal,
  Hash,
  PanelTop,
  PanelBottom,
  CheckCircle2,
  Circle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  X,
  RectangleVertical,
  RectangleHorizontal,
} from 'lucide-react';

const UNIT5_TOPICS = [
  {
    code: '5.1',
    title: 'การตั้งค่าหน้ากระดาษ (File > Page setup)',
    items: [
      'Orientation (แนวกระดาษ): แนวตั้ง (Portrait) สำหรับรายงานทั่วไป และแนวนอน (Landscape) สำหรับตารางกว้างหรือใบประกาศ',
      'Paper size: เลือกขนาด A4 (21.0 × 29.7 ซม.) ซึ่งเป็นมาตรฐานงานราชการและสถานศึกษาในประเทศไทย',
      'Margins (ระยะขอบ): กำหนดขอบ บน-ล่าง-ซ้าย-ขวา (หน่วยเซนติเมตร) เพื่อเว้นที่เข้าเล่มรายงาน',
    ],
  },
  {
    code: '5.2',
    title: 'การจัดวางองค์ประกอบหน้ากระดาษให้สมดุล (Page Balance)',
    items: [
      'เว้นพื้นที่ว่าง (White space) รอบขอบกระดาษและระหว่างหัวข้อไม่ให้เนื้อหาอัดแน่นจนเกินไป',
      'ตรวจสอบสัดส่วนตารางและรูปภาพไม่ให้ล้นระยะขอบ Margin เมื่อเปลี่ยนแนวกระดาษ',
    ],
  },
  {
    code: '5.3',
    title: 'หัวกระดาษ ท้ายกระดาษ และเลขหน้า (Header, Footer & Page numbers)',
    items: [
      'ดับเบิลคลิกบริเวณขอบบนสุดของหน้ากระดาษเพื่อเปิด Header (ใส่ชื่อเอกสาร/ชื่อวิชา) หรือขอบล่างสุดเพื่อเปิด Footer',
      'ไปที่ Insert > Page numbers เพื่อใส่เลขหน้าอัตโนมัติ (เช่น มุมขวาบน หรือมุมขวาล่าง) ให้รันเลขต่อเนื่องทุกหน้า',
    ],
  },
];

export default function Unit5View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoNextUnit,
  onNotify,
}) {
  // Applied Page Setup State
  const [orientation, setOrientation] = useState('portrait'); // 'portrait' | 'landscape'
  const [paperSize, setPaperSize] = useState('A4');
  const [margins, setMargins] = useState({
    top: 2.5,
    bottom: 2.5,
    left: 2.5,
    right: 2.5,
  });

  // Page Setup Modal Draft State
  const [isPageSetupOpen, setIsPageSetupOpen] = useState(false);
  const [draftOrientation, setDraftOrientation] = useState('portrait');
  const [draftPaperSize, setDraftPaperSize] = useState('A4');
  const [draftMargins, setDraftMargins] = useState({
    top: 2.5,
    bottom: 2.5,
    left: 2.5,
    right: 2.5,
  });

  // Header, Footer & Page Numbers State
  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [headerText, setHeaderText] = useState('');
  const [isEditingFooter, setIsEditingFooter] = useState(false);
  const [footerText, setFooterText] = useState('');
  const [hasPageNumber, setHasPageNumber] = useState(false);
  const [pageNumberPosition, setPageNumberPosition] = useState('footer-right'); // 'footer-right' | 'footer-center' | 'header-right'

  const openPageSetup = () => {
    setDraftOrientation(orientation);
    setDraftPaperSize(paperSize);
    setDraftMargins({ ...margins });
    setIsPageSetupOpen(true);
  };

  const handleApplyPageSetup = (e) => {
    e.preventDefault();
    const sanitized = {
      top: Math.min(4.5, Math.max(0.8, Number(draftMargins.top) || 2.5)),
      bottom: Math.min(4.5, Math.max(0.8, Number(draftMargins.bottom) || 2.5)),
      left: Math.min(4.5, Math.max(0.8, Number(draftMargins.left) || 2.5)),
      right: Math.min(4.5, Math.max(0.8, Number(draftMargins.right) || 2.5)),
    };
    setOrientation(draftOrientation);
    setPaperSize(draftPaperSize);
    setMargins(sanitized);
    setIsPageSetupOpen(false);

    const marginsChanged =
      sanitized.top !== 2.5 ||
      sanitized.bottom !== 2.5 ||
      sanitized.left !== 2.5 ||
      sanitized.right !== 2.5;

    if ((draftOrientation === 'landscape' || marginsChanged) && !missions.pageSetup) {
      onCompleteMission('unit-5', 'pageSetup');
      onNotify?.(
        'ภารกิจที่ 1 สำเร็จ! ตั้งค่าหน้ากระดาษ (Page setup) และอัปเดตสัดส่วนหน้ากระดาษเรียบร้อย',
        'success'
      );
    } else {
      onNotify?.('บันทึกการตั้งค่า Page setup เรียบร้อยแล้ว', 'info');
    }
  };

  const handleSaveHeader = (val) => {
    setHeaderText(val);
    if (val.trim().length > 0 && !missions.headerText) {
      onCompleteMission('unit-5', 'headerText');
      onNotify?.('ภารกิจที่ 2 สำเร็จ! เพิ่มข้อความในหัวกระดาษ (Header) เรียบร้อยแล้ว', 'success');
    }
  };

  const handleInsertPageNumber = (position = pageNumberPosition) => {
    setHasPageNumber(true);
    setPageNumberPosition(position);
    if (!missions.pageNumber) {
      onCompleteMission('unit-5', 'pageNumber');
      onNotify?.('ภารกิจที่ 3 สำเร็จ! แทรกเลขหน้าอัตโนมัติ (Page numbers) เรียบร้อยแล้ว', 'success');
    } else {
      onNotify?.('อัปเดตตำแหน่งเลขหน้าเรียบร้อยแล้ว', 'info');
    }
  };

  const handleResetSandbox = () => {
    setOrientation('portrait');
    setPaperSize('A4');
    setMargins({ top: 2.5, bottom: 2.5, left: 2.5, right: 2.5 });
    setIsEditingHeader(false);
    setHeaderText('');
    setIsEditingFooter(false);
    setFooterText('');
    setHasPageNumber(false);
    setPageNumberPosition('footer-right');
    onResetUnit?.('unit-5');
    onNotify?.('รีเซ็ตแบบฝึกหัดหน่วยที่ 5 เรียบร้อยแล้ว', 'info');
  };

  // Visual mapping of margins (cm -> px) for clear live feedback
  const padX = Math.round(margins.left * 14);
  const padR = Math.round(margins.right * 14);
  const padY = Math.round(margins.top * 10);
  const padB = Math.round(margins.bottom * 10);

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  return (
    <div className="space-y-6" data-testid="unit5-view">
      {/* Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 5 • Format Document
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              จัดรูปแบบเอกสาร (Format Document)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              ฝึกตั้งค่าหน้ากระดาษ (Page setup: แนวตั้ง/แนวนอน, A4, ระยะขอบ Margins) พร้อมดับเบิลคลิกใส่หัวกระดาษ (Header) และเลขหน้า (Page numbers)
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 5</div>
            <div
              data-testid="unit5-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Content 5.1 - 5.3 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 5.1 – 5.3)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {UNIT5_TOPICS.map((topic) => (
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
        data-testid="unit5-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Interactive Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              ทำครบทั้ง 3 ภารกิจเพื่อปลดล็อกเครื่องหมายถูกประจำหน่วยที่ 5
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit5-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit5-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.pageSetup
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.pageSetup ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: Page setup</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เปิดหน้าต่าง <strong className="text-[#1A73E8]">File &gt; Page setup</strong> เปลี่ยนเป็น{' '}
                  <strong>แนวนอน (Landscape)</strong> หรือปรับ <strong>ระยะขอบ (Margins)</strong> แล้วกดตกลง
                </p>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit5-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.headerText
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.headerText ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: พิมพ์ Header</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  <strong>ดับเบิลคลิก</strong>ที่พื้นที่ส่วนบนสุดของหน้ากระดาษจำลอง (Header) แล้วพิมพ์ชื่อเอกสารหรือหัวกระดาษ
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit5-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.pageNumber
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.pageNumber ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: แทรกเลขหน้า</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong className="text-[#1A73E8]">Insert &gt; Page numbers</strong> เพื่อแสดงเลขหน้าอัตโนมัติในเอกสาร
                </p>
              </div>
            </div>
          </div>
        </div>

        {allDone && (
          <div
            data-testid="unit5-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="text-sm font-bold">
                  เยี่ยมมาก! ผ่านภารกิจหน่วยที่ 5 ครบทั้งหมดแล้ว
                </div>
                <div className="text-xs text-emerald-700">
                  คุณจัดหน้าเอกสาร ใส่หัวกระดาษ และแทรกเลขหน้าได้สมบูรณ์ พร้อมไปต่อหน่วยที่ 6: การพิมพ์เอกสาร!
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoNextUnit}
              data-testid="unit5-next-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ไปเรียนหน่วยที่ 6 ต่อ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Interactive Sandbox */}
      <section
        data-testid="unit5-sandbox"
        className="overflow-hidden rounded-2xl border border-[#DADCE0] bg-[#F9FBFD] shadow-paper"
      >
        {/* Top Doc Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DADCE0] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A73E8] text-white">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#202124]">
                รายงานฉบับสมบูรณ์_ตั้งค่าหน้ากระดาษ
              </div>
              <div className="text-[11px] text-[#5F6368]">
                {orientation === 'landscape' ? 'แนวนอน (Landscape)' : 'แนวตั้ง (Portrait)'} • ขนาด {paperSize} • ขอบ {margins.top}/{margins.bottom}/{margins.left}/{margins.right} ซม.
              </div>
            </div>
          </div>
          <span
            data-testid="u5-orientation-badge"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-semibold text-[#1A73E8]"
          >
            {orientation === 'landscape' ? (
              <RectangleHorizontal className="h-3.5 w-3.5" />
            ) : (
              <RectangleVertical className="h-3.5 w-3.5" />
            )}
            {orientation === 'landscape' ? 'Landscape (แนวนอน)' : 'Portrait (แนวตั้ง)'}
          </span>
        </div>

        {/* Toolbar */}
        <div className="border-b border-[#DADCE0] bg-[#EDF2FA] px-3 py-2.5">
          <div className="toolbar-scroll flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={openPageSetup}
              data-testid="u5-btn-page-setup"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-[#1A73E8] px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1557B0]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              File &gt; Page setup
            </button>

            <button
              type="button"
              onClick={() => setIsEditingHeader(true)}
              data-testid="u5-btn-edit-header"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 text-xs font-semibold text-[#202124] hover:bg-[#E8F0FE]"
            >
              <PanelTop className="h-4 w-4 text-[#1A73E8]" />
              Insert &gt; Header
            </button>

            <button
              type="button"
              onClick={() => setIsEditingFooter(true)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 text-xs font-semibold text-[#202124] hover:bg-[#E8F0FE]"
            >
              <PanelBottom className="h-4 w-4 text-[#1A73E8]" />
              Insert &gt; Footer
            </button>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            <button
              type="button"
              onClick={() => handleInsertPageNumber('footer-right')}
              data-testid="u5-btn-page-number"
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold shadow-sm transition ${
                hasPageNumber
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
              }`}
            >
              <Hash className="h-4 w-4" />
              {hasPageNumber ? '✓ แทรกเลขหน้าแล้ว (Page numbers)' : 'Insert > Page numbers'}
            </button>

            {hasPageNumber && (
              <select
                aria-label="ตำแหน่งเลขหน้า"
                value={pageNumberPosition}
                onChange={(e) => handleInsertPageNumber(e.target.value)}
                className="min-h-[40px] shrink-0 rounded-lg border border-[#DADCE0] bg-white px-2.5 text-xs font-semibold text-[#202124] outline-none"
              >
                <option value="footer-right">ตำแหน่ง: มุมขวาล่าง</option>
                <option value="footer-center">ตำแหน่ง: กึ่งกลางล่าง</option>
                <option value="header-right">ตำแหน่ง: มุมขวาบน</option>
              </select>
            )}
          </div>
        </div>

        {/* Dynamic Aspect-Ratio Simulated Paper Sheet */}
        <div className="p-4 sm:p-8 overflow-x-auto">
          <div
            data-testid="u5-paper-sheet"
            data-orientation={orientation}
            className={`mx-auto flex flex-col justify-between rounded border border-[#DADCE0] bg-white shadow-paper transition-all duration-300 ${
              orientation === 'landscape'
                ? 'w-full max-w-[880px] min-h-[430px]'
                : 'w-full max-w-[580px] min-h-[600px]'
            }`}
          >
            {/* TOP HEADER ZONE (Double-click to edit) */}
            <div
              onDoubleClick={() => setIsEditingHeader(true)}
              data-testid="u5-header-zone"
              title="ดับเบิลคลิกเพื่อพิมพ์ข้อความใน Header"
              style={{
                paddingLeft: `${padX}px`,
                paddingRight: `${padR}px`,
                paddingTop: `${Math.max(12, Math.round(padY * 0.65))}px`,
                paddingBottom: '10px',
              }}
              className={`cursor-pointer border-b border-dashed transition ${
                isEditingHeader
                  ? 'border-[#1A73E8] bg-[#E8F0FE]/40'
                  : 'border-[#DADCE0] hover:bg-[#F8F9FA]'
              }`}
            >
              <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wide text-[#80868B]">
                <span>Header (ดับเบิลคลิกที่นี่เพื่อพิมพ์หัวกระดาษ)</span>
                {hasPageNumber && pageNumberPosition === 'header-right' && (
                  <span
                    data-testid="u5-page-number-display"
                    className="rounded bg-[#E8F0FE] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1A73E8]"
                  >
                    หน้า 1
                  </span>
                )}
              </div>

              {isEditingHeader ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    autoFocus
                    value={headerText}
                    onChange={(e) => handleSaveHeader(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setIsEditingHeader(false);
                    }}
                    placeholder="พิมพ์หัวกระดาษ เช่น รายงานฝึกงาน แผนกช่าง ปวช."
                    data-testid="u5-header-input"
                    className="w-full rounded border border-[#1A73E8] bg-white px-2.5 py-1.5 text-sm text-[#202124] outline-none ring-2 ring-[#1A73E8]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setIsEditingHeader(false)}
                    data-testid="u5-header-done-btn"
                    className="shrink-0 rounded-md bg-[#1A73E8] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    เสร็จสิ้น
                  </button>
                </div>
              ) : (
                <div
                  data-testid="u5-header-display"
                  className={`min-h-[22px] text-xs ${
                    headerText ? 'font-semibold text-[#5F6368]' : 'italic text-[#9AA0A6]'
                  }`}
                >
                  {headerText || 'ดับเบิลคลิกที่แถบนี้ (หรือกด Insert > Header) เพื่อเพิ่มข้อความหัวกระดาษ...'}
                </div>
              )}
            </div>

            {/* PAPER MAIN BODY (reflects live margins!) */}
            <div
              style={{
                paddingLeft: `${padX}px`,
                paddingRight: `${padR}px`,
                paddingTop: `${padY}px`,
                paddingBottom: `${padB}px`,
              }}
              className="flex-1 transition-all duration-300"
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-[#F8F9FA] border border-[#DADCE0] px-2.5 py-1 text-[11px] text-[#5F6368]">
                <span>กระดาษ {paperSize}</span>
                <span>•</span>
                <span>{orientation === 'landscape' ? 'แนวนอน (กว้างขึ้น)' : 'แนวตั้ง (มาตรฐาน)'}</span>
                <span>•</span>
                <span>
                  ขอบซ้าย {margins.left} ซม. / ขอบบน {margins.top} ซม.
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#202124]">
                ตารางสรุปแผนปฏิบัติงานประจำภาคเรียน (ระดับ ปวช.)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
                เอกสารที่มีตารางข้อมูลหลายคอลัมน์หรือแผนผังกว้าง นิยมตั้งค่าหน้ากระดาษเป็น{' '}
                <strong>แนวนอน (Landscape)</strong> เพื่อให้แสดงข้อมูลได้ครบถ้วนโดยไม่ตัดคำจนอ่านยาก ส่วนรายงานเล่มมาตรฐานนิยมใช้{' '}
                <strong>แนวตั้ง (Portrait)</strong> ขนาด <strong>A4</strong> และเว้นขอบซ้ายกว้างขึ้นเล็กน้อยสำหรับเข้าเล่ม
              </p>

              {/* Sample visual grid showing how Landscape gives more breathing room */}
              <div
                className={`mt-4 grid gap-2.5 ${
                  orientation === 'landscape' ? 'grid-cols-4' : 'grid-cols-2'
                }`}
              >
                {[
                  'สัปดาห์ที่ 1–4: พื้นฐานเอกสาร',
                  'สัปดาห์ที่ 5–8: จัดรูปแบบข้อความ',
                  'สัปดาห์ที่ 9–12: ตารางและรูปภาพ',
                  'สัปดาห์ที่ 13–16: ส่งออกและนำเสนอ',
                ].map((box, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#1A73E8]/20 bg-[#E8F0FE]/35 p-3 text-xs font-medium text-[#1557B0]"
                  >
                    {box}
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM FOOTER ZONE (Double-click to edit + Page Numbers) */}
            <div
              onDoubleClick={() => setIsEditingFooter(true)}
              data-testid="u5-footer-zone"
              title="ดับเบิลคลิกเพื่อพิมพ์ข้อความใน Footer"
              style={{
                paddingLeft: `${padX}px`,
                paddingRight: `${padR}px`,
                paddingTop: '10px',
                paddingBottom: `${Math.max(12, Math.round(padB * 0.65))}px`,
              }}
              className={`cursor-pointer border-t border-dashed transition ${
                isEditingFooter
                  ? 'border-[#1A73E8] bg-[#E8F0FE]/40'
                  : 'border-[#DADCE0] hover:bg-[#F8F9FA]'
              }`}
            >
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[#80868B]">
                Footer (ดับเบิลคลิกเพื่อแก้ไขท้ายกระดาษ / แสดงเลขหน้าอัตโนมัติ)
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                {isEditingFooter ? (
                  <div className="flex flex-1 items-center gap-2">
                    <input
                      type="text"
                      autoFocus
                      value={footerText}
                      onChange={(e) => setFooterText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setIsEditingFooter(false);
                      }}
                      placeholder="พิมพ์ข้อความท้ายกระดาษ (ไม่บังคับ)..."
                      className="w-full rounded border border-[#1A73E8] bg-white px-2.5 py-1 text-xs outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setIsEditingFooter(false)}
                      className="rounded bg-[#1A73E8] px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      ตกลง
                    </button>
                  </div>
                ) : (
                  <span
                    className={`text-xs ${
                      footerText ? 'text-[#5F6368]' : 'italic text-[#9AA0A6]'
                    } ${
                      hasPageNumber && pageNumberPosition === 'footer-center'
                        ? 'hidden sm:inline'
                        : ''
                    }`}
                  >
                    {footerText || 'วิทยาลัยเทคนิค • รายวิชา Google Docs (ดับเบิลคลิกเพื่อแก้)'}
                  </span>
                )}

                {hasPageNumber && pageNumberPosition !== 'header-right' && (
                  <span
                    data-testid="u5-page-number-display"
                    className={`rounded-md bg-[#E8F0FE] px-2.5 py-0.5 font-mono text-xs font-bold text-[#1A73E8] ${
                      pageNumberPosition === 'footer-center' ? 'mx-auto' : 'ml-auto'
                    }`}
                  >
                    หน้า 1 / 1
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Page Setup Modal */}
        {isPageSetupOpen && (
          <div
            data-testid="u5-page-setup-modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsPageSetupOpen(false);
            }}
          >
            <form
              onSubmit={handleApplyPageSetup}
              className="w-full max-w-[460px] rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#202124]">
                    Page setup (การตั้งค่าหน้ากระดาษ)
                  </h3>
                  <p className="text-xs text-[#5F6368]">File &gt; Page setup</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPageSetupOpen(false)}
                  aria-label="ปิดหน้าต่าง Page setup"
                  className="rounded-lg p-1.5 text-[#5F6368] hover:bg-[#F1F3F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {/* Orientation */}
                <div>
                  <div className="mb-1.5 text-xs font-bold text-[#202124]">
                    Orientation (การวางแนวกระดาษ)
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDraftOrientation('portrait')}
                      data-testid="u5-orient-portrait"
                      className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-2.5 text-xs font-semibold transition ${
                        draftOrientation === 'portrait'
                          ? 'border-[#1A73E8] bg-[#E8F0FE] text-[#1A73E8]'
                          : 'border-[#DADCE0] bg-white text-[#5F6368] hover:bg-[#F8F9FA]'
                      }`}
                    >
                      <RectangleVertical className="h-4 w-4" />
                      Portrait (แนวตั้ง)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftOrientation('landscape')}
                      data-testid="u5-orient-landscape"
                      className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-2.5 text-xs font-semibold transition ${
                        draftOrientation === 'landscape'
                          ? 'border-[#1A73E8] bg-[#E8F0FE] text-[#1A73E8]'
                          : 'border-[#DADCE0] bg-white text-[#5F6368] hover:bg-[#F8F9FA]'
                      }`}
                    >
                      <RectangleHorizontal className="h-4 w-4" />
                      Landscape (แนวนอน)
                    </button>
                  </div>
                </div>

                {/* Paper Size */}
                <div>
                  <label htmlFor="selectPaperSize" className="mb-1.5 block text-xs font-bold text-[#202124]">
                    Paper size (ขนาดกระดาษ)
                  </label>
                  <select
                    id="selectPaperSize"
                    value={draftPaperSize}
                    onChange={(e) => setDraftPaperSize(e.target.value)}
                    className="w-full rounded-lg border border-[#DADCE0] px-3 py-2 text-sm outline-none focus:border-[#1A73E8]"
                  >
                    <option value="A4">A4 (21.0 ซม. × 29.7 ซม.)</option>
                    <option value="Letter">Letter (21.6 ซม. × 27.9 ซม.)</option>
                    <option value="Legal">Legal (21.6 ซม. × 35.6 ซม.)</option>
                  </select>
                </div>

                {/* Margins */}
                <div>
                  <div className="mb-1.5 text-xs font-bold text-[#202124]">
                    Margins — ระยะขอบกระดาษ (เซนติเมตร)
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[
                      { key: 'top', label: 'บน (Top)' },
                      { key: 'bottom', label: 'ล่าง (Bottom)' },
                      { key: 'left', label: 'ซ้าย (Left)' },
                      { key: 'right', label: 'ขวา (Right)' },
                    ].map((m) => (
                      <div key={m.key}>
                        <label
                          htmlFor={`u5-margin-${m.key}`}
                          className="mb-1 block text-[11px] font-medium text-[#5F6368]"
                        >
                          {m.label}
                        </label>
                        <input
                          id={`u5-margin-${m.key}`}
                          type="number"
                          step="0.1"
                          min="0.5"
                          max="4.5"
                          value={draftMargins[m.key]}
                          onChange={(e) =>
                            setDraftMargins((prev) => ({
                              ...prev,
                              [m.key]: e.target.value,
                            }))
                          }
                          data-testid={`u5-margin-${m.key}`}
                          className="w-full rounded-lg border border-[#DADCE0] px-2.5 py-1.5 text-sm outline-none focus:border-[#1A73E8]"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 border-t border-[#DADCE0] pt-4">
                  <button
                    type="button"
                    onClick={() => setIsPageSetupOpen(false)}
                    className="rounded-lg border border-[#DADCE0] px-4 py-2 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    data-testid="u5-btn-apply-page-setup"
                    className="rounded-lg bg-[#1A73E8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1557B0]"
                  >
                    ตกลง (OK)
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
