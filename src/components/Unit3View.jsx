import React, { useState } from 'react';
import {
  FileText,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Columns2,
  SeparatorHorizontal,
  Palette,
  CheckCircle2,
  Circle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ArrowUpDown,
} from 'lucide-react';

const UNIT3_TOPICS = [
  {
    code: '3.1',
    title: 'การจัดตำแหน่งย่อหน้าและระยะห่างบรรทัด (Alignment & Line spacing)',
    items: [
      'Align: ชิดซ้าย (Left / Ctrl+Shift+L), กึ่งกลาง (Center / Ctrl+Shift+E), ชิดขวา (Right / Ctrl+Shift+R), เต็มแนว (Justify / Ctrl+Shift+J)',
      'Line & paragraph spacing: ปรับระยะห่างระหว่างบรรทัด เช่น 1.15, 1.5 หรือ Double (2.0) เพื่อให้อ่านสบายตาและเป็นระเบียบตามมาตรฐานรายงาน',
    ],
  },
  {
    code: '3.2',
    title: 'Styles & Default formatting (คุมโทนเอกสารให้สม่ำเสมอ)',
    items: [
      'แนวคิดคล้าย Theme: กำหนดรูปแบบหัวข้อและเนื้อหาชุดเดียว แล้วสั่ง Format > Paragraph styles > Options > Save as my default styles',
      'ช่วยสลับบุคลิกเอกสารได้ทันที เช่น โทนรายงานทางการ (เรียบหรู เป็นระบบ) หรือโทนเอกสารประชาสัมพันธ์ (สีสันสดใส อ่านเร็ว)',
    ],
  },
  {
    code: '3.3',
    title: 'การแบ่งส่วนเอกสารและคอลัมน์ (Breaks & Columns)',
    items: [
      'Page break (Insert > Break > Page break หรือ Ctrl+Enter): ขึ้นหน้าใหม่ทันทีโดยไม่ต้องกด Enter รัวๆ ช่วยให้หัวข้อบทใหม่ไม่เลื่อนเพี้ยน',
      'Section break & Columns (Format > Columns): แบ่งคอลัมน์ 2–3 คอลัมน์คล้ายแผ่นพับหรือจดหมายข่าว',
    ],
  },
];

const STYLE_THEMES = {
  default: {
    id: 'default',
    label: 'ค่าเริ่มต้น (Default)',
    paperClass: 'border-[#DADCE0] bg-white',
    headingClass: 'text-[#202124] border-b border-transparent pb-0',
    subHeadingClass: 'text-[#202124]',
    bodyClass: 'text-[#3C4043]',
    accentPill: 'bg-[#F1F3F4] text-[#5F6368]',
  },
  formal: {
    id: 'formal',
    label: 'โทนรายงานทางการ (Formal Report)',
    paperClass: 'border-[#1A73E8]/40 bg-white',
    headingClass: 'text-[#0B3B8C] border-b-2 border-[#1A73E8] pb-2 tracking-tight',
    subHeadingClass: 'text-[#1557B0] border-l-4 border-[#1A73E8] pl-3',
    bodyClass: 'text-[#1F2937]',
    accentPill: 'bg-[#E8F0FE] text-[#1A73E8]',
  },
  newsletter: {
    id: 'newsletter',
    label: 'โทนเอกสารประชาสัมพันธ์ (Newsletter)',
    paperClass: 'border-teal-300 bg-gradient-to-b from-teal-50/30 to-white',
    headingClass:
      'text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5',
    subHeadingClass: 'text-teal-700',
    bodyClass: 'text-slate-700',
    accentPill: 'bg-teal-100 text-teal-800',
  },
};

export default function Unit3View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoNextUnit,
  onNotify,
}) {
  const [selectedSection, setSelectedSection] = useState('body'); // 'heading' | 'body'
  const [headingAlign, setHeadingAlign] = useState('left');
  const [bodyAlign, setBodyAlign] = useState('left');
  const [lineSpacing, setLineSpacing] = useState('1.15');
  const [themeId, setThemeId] = useState('default');
  const [columns, setColumns] = useState(1);
  const [hasPageBreak, setHasPageBreak] = useState(false);

  const currentAlign = selectedSection === 'heading' ? headingAlign : bodyAlign;
  const theme = STYLE_THEMES[themeId] || STYLE_THEMES.default;

  const checkAlignSpacingMission = (nextBodyAlign, nextLineSpacing) => {
    if (
      nextBodyAlign === 'justify' &&
      nextLineSpacing === '1.5' &&
      !missions.alignSpacing
    ) {
      onCompleteMission('unit-3', 'alignSpacing');
      onNotify?.(
        'ภารกิจที่ 1 สำเร็จ! จัดย่อหน้าเต็มแนว (Justify) และระยะห่างบรรทัด 1.5 เรียบร้อย',
        'success'
      );
    }
  };

  const handleAlignChange = (align) => {
    if (selectedSection === 'heading') {
      setHeadingAlign(align);
      onNotify?.(`จัดแนวหัวเรื่องเป็น ${align} แล้ว`, 'info');
    } else {
      setBodyAlign(align);
      checkAlignSpacingMission(align, lineSpacing);
    }
  };

  const handleLineSpacingChange = (spacing) => {
    setLineSpacing(spacing);
    checkAlignSpacingMission(bodyAlign, spacing);
  };

  const handleThemeChange = (nextTheme) => {
    setThemeId(nextTheme);
    if ((nextTheme === 'formal' || nextTheme === 'newsletter') && !missions.styleTheme) {
      onCompleteMission('unit-3', 'styleTheme');
      onNotify?.(
        `ภารกิจที่ 2 สำเร็จ! ประยุกต์ใช้ชุดสไตล์ "${STYLE_THEMES[nextTheme].label}" คุมโทนทั้งเอกสารแล้ว`,
        'success'
      );
    }
  };

  const handleTogglePageBreak = () => {
    const nextVal = !hasPageBreak;
    setHasPageBreak(nextVal);
    if (nextVal && !missions.pageBreak) {
      onCompleteMission('unit-3', 'pageBreak');
      onNotify?.(
        'ภารกิจที่ 3 สำเร็จ! แทรก Page break แยกบทที่ 2 ขึ้นหน้ากระดาษใหม่เรียบร้อย',
        'success'
      );
    }
  };

  const handleResetSandbox = () => {
    setSelectedSection('body');
    setHeadingAlign('left');
    setBodyAlign('left');
    setLineSpacing('1.15');
    setThemeId('default');
    setColumns(1);
    setHasPageBreak(false);
    onResetUnit?.('unit-3');
    onNotify?.('รีเซ็ตแบบฝึกหัดหน่วยที่ 3 เรียบร้อยแล้ว', 'info');
  };

  const alignClassMap = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify',
  };

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  return (
    <div className="space-y-6" data-testid="unit3-view">
      {/* Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 3 • Format Paragraph
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              จัดการกับย่อหน้าในเอกสาร (Format Paragraph)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              จัดระเบียบย่อหน้าให้สวยงามด้วย Alignment, Line spacing, ชุดสไตล์คุมโทนเอกสาร (Styles & Theme) และการแบ่งหน้าด้วย Page break
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 3</div>
            <div
              data-testid="unit3-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Content Cards 3.1 - 3.3 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 3.1 – 3.3)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {UNIT3_TOPICS.map((topic) => (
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
        data-testid="unit3-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Interactive Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              จัดหน้าเอกสารจำลองด้านล่างให้ครบทั้ง 3 ภารกิจเพื่อปลดล็อกเครื่องหมายถูกประจำหน่วยที่ 3
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit3-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit3-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.alignSpacing
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.alignSpacing ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: Alignment & Spacing</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เลือกย่อหน้าเนื้อหาหลัก แล้วจัดเป็น <strong className="text-[#1A73E8]">เต็มแนว (Justify)</strong> และปรับ{' '}
                  <strong className="text-[#1A73E8]">Line spacing = 1.5</strong>
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      bodyAlign === 'justify' || missions.alignSpacing
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {bodyAlign === 'justify' || missions.alignSpacing ? '✓' : '○'} Justify
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      lineSpacing === '1.5' || missions.alignSpacing
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {lineSpacing === '1.5' || missions.alignSpacing ? '✓' : '○'} ระยะห่าง 1.5
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit3-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.styleTheme
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.styleTheme ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: ชุดสไตล์คุมโทน</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เลือกชุดสไตล์เป็น <strong className="text-[#1A73E8]">โทนรายงานทางการ</strong> หรือ{' '}
                  <strong className="text-teal-700">โทนเอกสารประชาสัมพันธ์</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit3-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.pageBreak
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.pageBreak ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: Insert Page break</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong className="text-[#1A73E8]">Insert &gt; Page break</strong> เพื่อยกหัวข้อ "บทที่ 2" ขึ้นหน้ากระดาษใหม่
                </p>
              </div>
            </div>
          </div>
        </div>

        {allDone && (
          <div
            data-testid="unit3-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="text-sm font-bold">
                  ยอดเยี่ยม! ผ่านภารกิจหน่วยที่ 3 ครบทั้งหมดแล้ว
                </div>
                <div className="text-xs text-emerald-700">
                  บันทึกความคืบหน้าลงในระบบแล้ว พร้อมไปต่อที่หน่วยที่ 4: การแทรกรูปภาพและตาราง
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoNextUnit}
              data-testid="unit3-next-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ไปเรียนหน่วยที่ 4 ต่อ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Interactive Sandbox */}
      <section
        data-testid="unit3-sandbox"
        className="overflow-hidden rounded-2xl border border-[#DADCE0] bg-[#F9FBFD] shadow-paper"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DADCE0] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A73E8] text-white">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#202124]">
                รายงานโครงการ_ฝึกจัดย่อหน้า
              </div>
              <div className="text-[11px] text-[#5F6368]">
                คลิกเลือกหัวเรื่องหรือย่อหน้าเนื้อหา แล้วทดลองปรับ Toolbar ด้านล่าง
              </div>
            </div>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.accentPill}`}>
            ชุดสไตล์: {theme.label}
          </span>
        </div>

        {/* Touch-friendly Horizontal Toolbar */}
        <div className="border-b border-[#DADCE0] bg-[#EDF2FA] px-3 py-2.5">
          <div className="toolbar-scroll flex items-center gap-2 overflow-x-auto pb-1">
            {/* Alignment buttons */}
            <div className="flex shrink-0 items-center gap-1 rounded-lg border border-[#DADCE0] bg-white p-1">
              {[
                { id: 'left', icon: AlignLeft, label: 'ชิดซ้าย (Left)' },
                { id: 'center', icon: AlignCenter, label: 'กึ่งกลาง (Center)' },
                { id: 'right', icon: AlignRight, label: 'ชิดขวา (Right)' },
                { id: 'justify', icon: AlignJustify, label: 'เต็มแนว (Justify)' },
              ].map((btn) => {
                const Icon = btn.icon;
                const active = currentAlign === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    title={btn.label}
                    aria-label={btn.label}
                    data-testid={`u3-align-${btn.id}`}
                    onClick={() => handleAlignChange(btn.id)}
                    className={`inline-flex h-[34px] w-[36px] items-center justify-center rounded-md transition ${
                      active
                        ? 'bg-[#1A73E8] text-white shadow-sm'
                        : 'text-[#3C4043] hover:bg-[#E8F0FE]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>

            {/* Line Spacing */}
            <div className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-2.5">
              <ArrowUpDown className="h-3.5 w-3.5 text-[#1A73E8]" />
              <span className="text-xs font-semibold text-[#5F6368]">Line spacing:</span>
              <select
                aria-label="ระยะห่างบรรทัด (Line spacing)"
                value={lineSpacing}
                onChange={(e) => handleLineSpacingChange(e.target.value)}
                data-testid="u3-line-spacing"
                className="bg-transparent text-xs font-bold text-[#202124] outline-none"
              >
                <option value="1.0">Single (1.0)</option>
                <option value="1.15">1.15</option>
                <option value="1.5">1.5</option>
                <option value="2.0">Double (2.0)</option>
              </select>
            </div>

            {/* Style Theme Selector */}
            <div className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-2.5">
              <Palette className="h-3.5 w-3.5 text-[#1A73E8]" />
              <select
                aria-label="ชุดสไตล์เอกสาร (Styles & Theme)"
                value={themeId}
                onChange={(e) => handleThemeChange(e.target.value)}
                data-testid="u3-theme-select"
                className="bg-transparent text-xs font-semibold text-[#202124] outline-none"
              >
                <option value="default">สไตล์: ค่าเริ่มต้น (Default)</option>
                <option value="formal">สไตล์: โทนรายงานทางการ (Formal Report)</option>
                <option value="newsletter">สไตล์: โทนเอกสารประชาสัมพันธ์ (Newsletter)</option>
              </select>
            </div>

            {/* Columns Toggle */}
            <button
              type="button"
              onClick={() => setColumns((c) => (c === 1 ? 2 : 1))}
              data-testid="u3-btn-columns"
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                columns === 2
                  ? 'border-[#1A73E8] bg-[#D3E3FD] text-[#1A73E8]'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#E8F0FE]'
              }`}
            >
              <Columns2 className="h-4 w-4" />
              {columns === 2 ? '2 คอลัมน์' : 'Columns (1)'}
            </button>

            {/* Page Break Button */}
            <button
              type="button"
              onClick={handleTogglePageBreak}
              data-testid="u3-btn-page-break"
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold shadow-sm transition ${
                hasPageBreak
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
              }`}
            >
              <SeparatorHorizontal className="h-4 w-4" />
              {hasPageBreak ? '✓ แทรก Page break แล้ว' : 'Insert > Page break'}
            </button>
          </div>
        </div>

        {/* Simulated Document Canvas (1 Page or 2 Pages when Page Break is active) */}
        <div className="space-y-6 p-4 sm:p-8">
          {/* Page 1 */}
          <div
            data-testid="u3-page-1"
            className={`mx-auto max-w-[740px] rounded border p-6 shadow-paper transition sm:p-10 ${theme.paperClass}`}
          >
            <div className="mb-4 flex items-center justify-between text-[11px] text-[#80868B]">
              <span>หน้าที่ 1 • {columns === 2 ? 'รูปแบบ 2 คอลัมน์ (Format > Columns)' : 'รูปแบบ 1 คอลัมน์'}</span>
              <span>Line spacing: {lineSpacing}</span>
            </div>

            {/* Heading Block */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedSection('heading')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedSection('heading');
                }
              }}
              data-testid="u3-block-heading"
              className={`cursor-pointer rounded-lg border-2 p-2.5 transition ${
                selectedSection === 'heading'
                  ? 'border-[#1A73E8] bg-[#E8F0FE]/20'
                  : 'border-transparent hover:border-[#DADCE0]'
              }`}
            >
              <div className="mb-1 text-[10px] font-semibold text-[#1A73E8]">
                {selectedSection === 'heading' ? '✓ กำลังเลือก: หัวเรื่องเอกสาร' : 'คลิกเพื่อเลือกหัวเรื่อง'}
              </div>
              <h3 className={`text-xl font-bold ${alignClassMap[headingAlign]} ${theme.headingClass}`}>
                บทที่ 1: รายงานโครงการพัฒนาทักษะดิจิทัลสำหรับนักศึกษา ปวช.
              </h3>
            </div>

            {/* Body Paragraphs Block */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedSection('body')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedSection('body');
                }
              }}
              data-testid="u3-block-body"
              className={`mt-3 cursor-pointer rounded-lg border-2 p-2.5 transition ${
                selectedSection === 'body'
                  ? 'border-[#1A73E8] bg-[#E8F0FE]/20'
                  : 'border-transparent hover:border-[#DADCE0]'
              }`}
            >
              <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-[#1A73E8]">
                <span>
                  {selectedSection === 'body'
                    ? '✓ กำลังเลือก: ย่อหน้าเนื้อหาหลัก'
                    : 'คลิกเพื่อเลือกย่อหน้าเนื้อหาหลัก'}
                </span>
                <span className="font-mono text-[#5F6368]">
                  Align: {bodyAlign} • Spacing: {lineSpacing}
                </span>
              </div>
              <div
                style={{ lineHeight: Number(lineSpacing) * 1.15 }}
                className={`space-y-3 text-[15px] ${alignClassMap[bodyAlign]} ${theme.bodyClass} ${
                  columns === 2 ? 'sm:columns-2 sm:gap-6' : ''
                }`}
              >
                <p>
                  การจัดรูปแบบย่อหน้าใน Google Docs ให้เป็นระเบียบเรียบร้อยมีความสำคัญอย่างยิ่งต่อการจัดทำรายงานโครงการและใบงานช่าง การจัดข้อความแบบเต็มแนว (Justify) จะช่วยปรับช่องไฟของขอบซ้ายและขอบขวาให้เสมอกันทั้งหน้ากระดาษ ทำให้รายงานดูเป็นมาตรฐานและน่าเชื่อถือมากยิ่งขึ้น
                </p>
                <p>
                  นอกจากนี้ การกำหนดระยะห่างระหว่างบรรทัด (Line spacing) ที่เหมาะสม เช่น 1.5 เท่า จะช่วยลดความแออัดของสระและวรรณยุกต์ภาษาไทย ทำให้ครูผู้สอนและผู้อ่านสามารถตรวจทานเนื้อหาได้อย่างสบายตา และเมื่อใช้ร่วมกับ Styles จะช่วยคุมโทนสีและขนาดหัวข้อทั้งเล่มได้สม่ำเสมอ
                </p>
              </div>
            </div>

            {/* Chapter 2 stays on Page 1 if NO Page Break */}
            {!hasPageBreak && (
              <div className="mt-6 border-t border-dashed border-[#DADCE0] pt-5">
                <h4 className={`text-lg font-bold ${theme.subHeadingClass}`}>
                  บทที่ 2: แผนการดำเนินงานและสรุปผลการฝึกปฏิบัติ
                </h4>
                <p className={`mt-2 text-sm ${theme.bodyClass}`}>
                  (หัวข้อนี้ยังอยู่ต่อท้ายในหน้า 1 — ลองกดปุ่ม Insert &gt; Page break เพื่อยกขึ้นหน้ากระดาษใหม่อย่างเป็นระเบียบ)
                </p>
              </div>
            )}
          </div>

          {/* Page Break Divider & Page 2 */}
          {hasPageBreak && (
            <>
              <div className="mx-auto flex max-w-[740px] items-center gap-3 text-xs font-semibold text-[#1A73E8]">
                <div className="h-px flex-1 border-t-2 border-dashed border-[#1A73E8]/50" />
                <span className="rounded-full bg-[#E8F0FE] px-3 py-1">
                  ✂ Page break (ขึ้นหน้าใหม่ด้วย Insert &gt; Break &gt; Page break)
                </span>
                <div className="h-px flex-1 border-t-2 border-dashed border-[#1A73E8]/50" />
              </div>

              <div
                data-testid="u3-page-2"
                className={`mx-auto max-w-[740px] rounded border p-6 shadow-paper transition sm:p-10 ${theme.paperClass}`}
              >
                <div className="mb-4 text-[11px] text-[#80868B]">หน้าที่ 2</div>
                <h4 className={`text-lg font-bold ${theme.subHeadingClass}`}>
                  บทที่ 2: แผนการดำเนินงานและสรุปผลการฝึกปฏิบัติ
                </h4>
                <p
                  style={{ lineHeight: Number(lineSpacing) * 1.15 }}
                  className={`mt-3 text-[15px] ${alignClassMap[bodyAlign]} ${theme.bodyClass}`}
                >
                  หัวข้อบทที่ 2 ถูกยกมาเริ่มต้นที่บรรทัดแรกของหน้าที่ 2 เรียบร้อยแล้ว แม้คุณจะพิมพ์เนื้อหาเพิ่มในหน้าที่ 1 หัวข้อบทที่ 2 ก็จะไม่เลื่อนลงไปปนกับหน้าแรกอีกต่อไป
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
