import React, { useState } from 'react';
import {
  FileText,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Highlighter,
  CheckCircle2,
  Circle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Minus,
  Plus,
  Type,
} from 'lucide-react';

const UNIT2_TOPICS = [
  {
    code: '2.1',
    title: 'การปรับแต่งตัวอักษร (Text Formatting)',
    items: [
      'ฟอนต์และขนาด (Font & Font size): เอกสารราชการ/รายงาน ปวช. นิยมใช้ฟอนต์ TH Sarabun / Sarabun ขนาด 16 pt',
      'เน้นข้อความ: ตัวหนา Bold (B / Ctrl+B), ตัวเอียง Italic (I / Ctrl+I), ขีดเส้นใต้ Underline (U / Ctrl+U)',
      'สีตัวอักษร (Text color A) และสีไฮไลต์ (Highlight color): ใช้เน้นคำเตือนหรือใจความสำคัญให้สะดุดตา',
    ],
  },
  {
    code: '2.2',
    title: 'การใช้สไตล์หัวข้อ (Styles)',
    items: [
      'Normal text: ข้อความเนื้อหาปกติในย่อหน้า',
      'Title: ชื่อเอกสารหลักขนาดใหญ่สุดที่หน้าแรก',
      'Heading 1 / Heading 2: หัวข้อบทและหัวข้อย่อย ซึ่งจะไปปรากฏใน Document Outline และสร้างสารบัญอัตโนมัติได้ทันที',
    ],
  },
  {
    code: '2.3',
    title: 'สัญลักษณ์แสดงหัวข้อย่อย (Lists)',
    items: [
      'Bulleted list (Ctrl+Shift+8): รายการแบบจุด เหมาะกับรายการสิ่งของที่ไม่ต้องเรียงลำดับก่อนหลัง',
      'Numbered list (Ctrl+Shift+7): รายการแบบตัวเลข 1, 2, 3 เหมาะกับขั้นตอนการปฏิบัติงานที่ต้องทำตามลำดับ',
    ],
  },
];

const TEXT_COLORS = [
  { label: 'สีดำปกติ', value: '#202124' },
  { label: 'สีน้ำเงิน (Google Blue)', value: '#1A73E8' },
  { label: 'สีแดง (เน้นคำเตือน)', value: '#D93025' },
  { label: 'สีเขียว', value: '#188038' },
];

const HIGHLIGHT_COLORS = [
  { label: 'ไม่มีไฮไลต์', value: 'transparent' },
  { label: 'เหลือง', value: '#FEF08A' },
  { label: 'ฟ้าอ่อน', value: '#BAE6FD' },
  { label: 'เขียวอ่อน', value: '#BBF7D0' },
];

const INITIAL_BLOCKS = [
  {
    id: 'title',
    label: 'ชื่อเรื่องเอกสาร',
    text: 'คู่มือความปลอดภัยในโรงฝึกงาน',
    style: 'Normal text',
    font: 'Google Sans',
    fontSize: 16,
    bold: false,
    italic: false,
    underline: false,
    color: '#202124',
    highlight: 'transparent',
    listType: 'none',
  },
  {
    id: 'intro',
    label: 'ย่อหน้าบทนำ',
    text: 'เอกสารคู่มือนี้จัดทำขึ้นสำหรับนักศึกษา ปวช. เพื่อเตรียมความพร้อมก่อนเข้าปฏิบัติงานจริงในแผนกช่างอย่างถูกต้องและปลอดภัย',
    style: 'Normal text',
    font: 'Google Sans',
    fontSize: 16,
    bold: false,
    italic: false,
    underline: false,
    color: '#202124',
    highlight: 'transparent',
    listType: 'none',
  },
  {
    id: 'important',
    label: 'ข้อความสำคัญ (คำเตือน)',
    text: 'คำเตือนสำคัญ: ต้องสวมแว่นตานิรภัยและรองเท้าหัวเหล็กทุกครั้งก่อนเปิดเครื่องจักร',
    style: 'Normal text',
    font: 'Google Sans',
    fontSize: 16,
    bold: false,
    italic: false,
    underline: false,
    color: '#202124',
    highlight: 'transparent',
    listType: 'none',
  },
  {
    id: 'stepsHeading',
    label: 'หัวข้อย่อยขั้นตอนการทำงาน',
    text: 'ขั้นตอนการปฏิบัติงานก่อนและหลังเข้าฝึกงาน',
    style: 'Heading 2',
    font: 'Google Sans',
    fontSize: 18,
    bold: true,
    italic: false,
    underline: false,
    color: '#202124',
    highlight: 'transparent',
    listType: 'none',
  },
  {
    id: 'steps',
    label: 'รายการขั้นตอนการทำงาน (3 ข้อ)',
    items: [
      'ตรวจสอบอุปกรณ์ป้องกันส่วนบุคคล (PPE) ให้ครบถ้วนก่อนเริ่มงาน',
      'ตรวจเช็กสายไฟ สวิตช์ และความพร้อมของเครื่องจักรก่อนเปิดใช้งาน',
      'ทำความสะอาดพื้นที่ปฏิบัติงานและจัดเก็บเครื่องมือเข้าที่หลังเลิกงาน',
    ],
    style: 'Normal text',
    font: 'Google Sans',
    fontSize: 16,
    bold: false,
    italic: false,
    underline: false,
    color: '#202124',
    highlight: 'transparent',
    listType: 'none', // 'none' | 'bullet' | 'number'
  },
];

function getStyleClasses(style) {
  switch (style) {
    case 'Title':
      return 'font-heading text-3xl leading-tight';
    case 'Heading 1':
      return 'font-heading text-2xl leading-snug';
    case 'Heading 2':
      return 'font-heading text-xl leading-snug';
    default:
      return 'leading-relaxed';
  }
}

export default function Unit2View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoNextUnit,
  onNotify,
}) {
  const [blocks, setBlocks] = useState(() => structuredClone(INITIAL_BLOCKS));
  const [selectedId, setSelectedId] = useState('title');

  const selectedBlock = blocks.find((b) => b.id === selectedId) || blocks[0];

  const updateSelectedBlock = (patch) => {
    let updatedTarget = null;
    const nextBlocks = blocks.map((block) => {
      if (block.id !== selectedId) return block;
      updatedTarget = { ...block, ...patch };
      return updatedTarget;
    });

    setBlocks(nextBlocks);

    if (!updatedTarget) return;

    // Check Mission 1: Title block -> Heading 1 + Bold
    if (
      updatedTarget.id === 'title' &&
      updatedTarget.style === 'Heading 1' &&
      updatedTarget.bold &&
      !missions.headingBold
    ) {
      onCompleteMission('unit-2', 'headingBold');
      onNotify?.(
        'ภารกิจที่ 1 สำเร็จ! เปลี่ยนชื่อเรื่องเป็น Heading 1 และตัวหนา (B) เรียบร้อย',
        'success'
      );
    }

    // Check Mission 2: Important warning text -> Blue (#1A73E8) or Red (#D93025)
    if (
      updatedTarget.id === 'important' &&
      (updatedTarget.color === '#1A73E8' || updatedTarget.color === '#D93025') &&
      !missions.colorImportant
    ) {
      onCompleteMission('unit-2', 'colorImportant');
      onNotify?.(
        'ภารกิจที่ 2 สำเร็จ! เปลี่ยนสีข้อความสำคัญเรียบร้อยแล้ว',
        'success'
      );
    }

    // Check Mission 3: Steps block -> Numbered list
    if (
      updatedTarget.id === 'steps' &&
      updatedTarget.listType === 'number' &&
      !missions.numberedList
    ) {
      onCompleteMission('unit-2', 'numberedList');
      onNotify?.(
        'ภารกิจที่ 3 สำเร็จ! แปลงขั้นตอนการทำงานเป็น Numbered list เรียบร้อย',
        'success'
      );
    }
  };

  const handleStyleChange = (nextStyle) => {
    const defaultSizeMap = {
      Title: 28,
      'Heading 1': 24,
      'Heading 2': 20,
      'Normal text': 16,
    };
    updateSelectedBlock({
      style: nextStyle,
      fontSize: defaultSizeMap[nextStyle] || 16,
    });
  };

  const handleResetSandbox = () => {
    setBlocks(structuredClone(INITIAL_BLOCKS));
    setSelectedId('title');
    onResetUnit?.('unit-2');
    onNotify?.('รีเซ็ตแบบฝึกหัดหน่วยที่ 2 เรียบร้อยแล้ว', 'info');
  };

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  return (
    <div className="space-y-6" data-testid="unit2-view">
      {/* Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 2 • Format Text in Document
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              จัดรูปแบบข้อความ (Format Text in Document)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              ฝึกแต่งตัวอักษร ปรับฟอนต์ เลือกสี กำหนด Styles หัวเรื่อง และจัดรายการแบบจุด/ตัวเลขให้รายงานอ่านง่ายระดับมืออาชีพ
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 2</div>
            <div
              data-testid="unit2-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Content 2.1 - 2.3 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 2.1 – 2.3)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {UNIT2_TOPICS.map((topic) => (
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
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-[#3C4043]">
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
        data-testid="unit2-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Interactive Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              คลิกหรือแตะเลือกข้อความบนหน้ากระดาษจำลองด้านล่าง แล้วใช้ปุ่มบน Toolbar ทำภารกิจให้ครบ 3 ข้อ
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit2-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit2-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.headingBold
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.headingBold ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: Styles + ตัวหนา</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เลือกชื่อเรื่อง <strong>"คู่มือความปลอดภัยในโรงฝึกงาน"</strong> แล้วเปลี่ยนสไตล์เป็น{' '}
                  <strong className="text-[#1A73E8]">Heading 1</strong> และทำตัวหนา (<strong>B</strong>)
                </p>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit2-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.colorImportant
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.colorImportant ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: สีข้อความสำคัญ</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เลือกข้อความ <strong>"คำเตือนสำคัญ: ..."</strong> แล้วเปลี่ยนสีตัวอักษรเป็น{' '}
                  <strong className="text-[#1A73E8]">สีน้ำเงิน</strong> หรือ{' '}
                  <strong className="text-[#D93025]">สีแดง</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit2-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.numberedList
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.numberedList ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: Numbered list</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เลือกรายการ <strong>ขั้นตอนการทำงาน 3 ข้อ</strong> แล้วกดแปลงเป็นรายการแบบตัวเลข (
                  <strong className="text-[#1A73E8]">Numbered list</strong>)
                </p>
              </div>
            </div>
          </div>
        </div>

        {allDone && (
          <div
            data-testid="unit2-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="font-heading text-sm font-bold">
                  เก่งมาก! ผ่านภารกิจหน่วยที่ 2 ครบทั้งหมดแล้ว
                </div>
                <div className="text-xs text-emerald-700">
                  บันทึกความคืบหน้าลงในระบบแล้ว พร้อมไปต่อที่หน่วยที่ 3: จัดการกับย่อหน้าในเอกสาร
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoNextUnit}
              data-testid="unit2-next-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ไปเรียนหน่วยที่ 3 ต่อ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* Unit 2 Interactive Formatting Sandbox                     */}
      {/* ========================================================= */}
      <section
        data-testid="unit2-sandbox"
        className="overflow-hidden rounded-2xl border border-[#DADCE0] bg-[#F9FBFD] shadow-paper"
      >
        {/* Top Doc Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DADCE0] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A73E8] text-white">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="font-heading text-sm font-bold text-[#202124]">
                คู่มือความปลอดภัย_ฝึกจัดรูปแบบ
              </div>
              <div className="text-[11px] text-[#5F6368]">
                แตะ/คลิกที่ข้อความในกระดาษด้านล่าง เพื่อเลือกส่วนที่ต้องการจัดรูปแบบ
              </div>
            </div>
          </div>
          <span
            data-testid="unit2-selected-indicator"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1A73E8]/30 bg-[#E8F0FE] px-3 py-1 text-xs font-semibold text-[#1A73E8]"
          >
            <Type className="h-3.5 w-3.5" />
            กำลังเลือก: {selectedBlock.label}
          </span>
        </div>

        {/* Full Working Touch-Friendly Toolbar (overflow-x-auto) */}
        <div className="border-b border-[#DADCE0] bg-[#EDF2FA] px-3 py-2.5">
          <div className="toolbar-scroll flex items-center gap-1.5 overflow-x-auto pb-1">
            {/* Styles Select */}
            <select
              aria-label="Styles (สไตล์ข้อความ)"
              value={selectedBlock.style}
              onChange={(e) => handleStyleChange(e.target.value)}
              data-testid="toolbar-select-style"
              className="min-h-[40px] shrink-0 rounded-lg border border-[#DADCE0] bg-white px-2.5 text-xs font-semibold text-[#202124] outline-none focus:border-[#1A73E8]"
            >
              <option value="Normal text">Normal text</option>
              <option value="Title">Title</option>
              <option value="Heading 1">Heading 1</option>
              <option value="Heading 2">Heading 2</option>
            </select>

            {/* Font Select */}
            <select
              aria-label="Font (แบบอักษร)"
              value={selectedBlock.font}
              onChange={(e) => updateSelectedBlock({ font: e.target.value })}
              data-testid="toolbar-select-font"
              className="min-h-[40px] shrink-0 rounded-lg border border-[#DADCE0] bg-white px-2.5 text-xs font-semibold text-[#202124] outline-none focus:border-[#1A73E8]"
            >
              <option value="Google Sans">Google Sans</option>
              <option value="Sarabun">Sarabun</option>
              <option value="Arial">Arial</option>
              <option value="Georgia">Georgia</option>
            </select>

            {/* Font Size - / val / + */}
            <div className="flex min-h-[40px] shrink-0 items-center overflow-hidden rounded-lg border border-[#DADCE0] bg-white">
              <button
                type="button"
                aria-label="ลดขนาดอักษร"
                onClick={() =>
                  updateSelectedBlock({
                    fontSize: Math.max(12, selectedBlock.fontSize - 2),
                  })
                }
                className="flex h-full items-center px-2 text-[#5F6368] hover:bg-[#F1F3F4]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-xs font-bold tabular-nums text-[#202124]">
                {selectedBlock.fontSize}
              </span>
              <button
                type="button"
                aria-label="เพิ่มขนาดอักษร"
                onClick={() =>
                  updateSelectedBlock({
                    fontSize: Math.min(36, selectedBlock.fontSize + 2),
                  })
                }
                className="flex h-full items-center px-2 text-[#5F6368] hover:bg-[#F1F3F4]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            {/* Bold / Italic / Underline */}
            <button
              type="button"
              onClick={() => updateSelectedBlock({ bold: !selectedBlock.bold })}
              data-testid="toolbar-btn-bold"
              title="Bold ตัวหนา (Ctrl+B)"
              aria-pressed={selectedBlock.bold}
              className={`inline-flex h-[40px] min-w-[42px] shrink-0 items-center justify-center rounded-lg border transition ${
                selectedBlock.bold
                  ? 'border-[#1A73E8] bg-[#1A73E8] text-white shadow-sm ring-2 ring-[#1A73E8]/25'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:border-[#1A73E8]/50 hover:bg-[#E8F0FE]'
              }`}
            >
              <Bold className="h-[18px] w-[18px]" strokeWidth={3.25} />
            </button>

            <button
              type="button"
              onClick={() => updateSelectedBlock({ italic: !selectedBlock.italic })}
              data-testid="toolbar-btn-italic"
              title="Italic (Ctrl+I)"
              aria-pressed={selectedBlock.italic}
              className={`inline-flex h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border text-xs transition ${
                selectedBlock.italic
                  ? 'border-[#1A73E8] bg-[#D3E3FD] text-[#1A73E8]'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#E8F0FE]'
              }`}
            >
              <Italic className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => updateSelectedBlock({ underline: !selectedBlock.underline })}
              data-testid="toolbar-btn-underline"
              title="Underline (Ctrl+U)"
              aria-pressed={selectedBlock.underline}
              className={`inline-flex h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border text-xs transition ${
                selectedBlock.underline
                  ? 'border-[#1A73E8] bg-[#D3E3FD] text-[#1A73E8]'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#E8F0FE]'
              }`}
            >
              <Underline className="h-4 w-4" />
            </button>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            {/* Text Color Swatches */}
            <div className="flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-2.5">
              <span className="text-xs font-bold text-[#202124]">A</span>
              {TEXT_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={`สีตัวอักษร: ${c.label}`}
                  aria-label={`เปลี่ยนสีตัวอักษรเป็น${c.label}`}
                  data-testid={`toolbar-color-${c.value.replace('#', '')}`}
                  onClick={() => updateSelectedBlock({ color: c.value })}
                  className={`h-6 w-6 rounded-full border-2 transition ${
                    selectedBlock.color === c.value
                      ? 'scale-110 border-[#1A73E8] ring-2 ring-[#1A73E8]/30'
                      : 'border-white shadow-sm hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>

            {/* Highlight Color Swatches */}
            <div className="flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-2.5">
              <Highlighter className="h-3.5 w-3.5 text-[#5F6368]" />
              {HIGHLIGHT_COLORS.map((h) => (
                <button
                  key={h.value}
                  type="button"
                  title={`ไฮไลต์: ${h.label}`}
                  aria-label={`ไฮไลต์${h.label}`}
                  onClick={() => updateSelectedBlock({ highlight: h.value })}
                  className={`h-5 w-5 rounded border transition ${
                    selectedBlock.highlight === h.value
                      ? 'border-[#1A73E8] ring-2 ring-[#1A73E8]/30'
                      : 'border-[#DADCE0]'
                  }`}
                  style={{
                    backgroundColor: h.value === 'transparent' ? '#FFFFFF' : h.value,
                  }}
                >
                  {h.value === 'transparent' && (
                    <span className="block text-[9px] font-bold leading-none text-red-500">
                      ✕
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            {/* Bulleted List & Numbered List */}
            <button
              type="button"
              onClick={() =>
                updateSelectedBlock({
                  listType: selectedBlock.listType === 'bullet' ? 'none' : 'bullet',
                })
              }
              data-testid="toolbar-btn-bullet-list"
              title="Bulleted list (รายการแบบจุด)"
              aria-pressed={selectedBlock.listType === 'bullet'}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                selectedBlock.listType === 'bullet'
                  ? 'border-[#1A73E8] bg-[#D3E3FD] text-[#1A73E8]'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#E8F0FE]'
              }`}
            >
              <List className="h-4 w-4" />
              Bulleted
            </button>

            <button
              type="button"
              onClick={() =>
                updateSelectedBlock({
                  listType: selectedBlock.listType === 'number' ? 'none' : 'number',
                })
              }
              data-testid="toolbar-btn-numbered-list"
              title="Numbered list (รายการแบบตัวเลข)"
              aria-pressed={selectedBlock.listType === 'number'}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                selectedBlock.listType === 'number'
                  ? 'border-[#1A73E8] bg-[#D3E3FD] text-[#1A73E8]'
                  : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#E8F0FE]'
              }`}
            >
              <ListOrdered className="h-4 w-4" />
              Numbered
            </button>
          </div>
        </div>

        {/* Simulated Document Paper Sheet */}
        <div className="p-4 sm:p-8">
          <div className="mx-auto max-w-[740px] space-y-4 rounded border border-[#DADCE0] bg-white p-6 shadow-paper sm:p-10">
            {blocks.map((block) => {
              const isSelected = block.id === selectedId;
              const inlineStyle = {
                fontFamily: `"${block.font}", "Google Sans", "Noto Sans Thai", sans-serif`,
                fontSize: `${block.fontSize}px`,
                fontWeight: block.bold ? 800 : 400,
                WebkitTextStroke: block.bold ? '0.45px currentColor' : '0px transparent',
                letterSpacing: block.bold ? '0.01em' : 'normal',
                fontStyle: block.italic ? 'italic' : 'normal',
                textDecoration: block.underline ? 'underline' : 'none',
                color: block.color,
              };

              const highlightStyle =
                block.highlight && block.highlight !== 'transparent'
                  ? { backgroundColor: block.highlight, padding: '2px 4px', borderRadius: '4px' }
                  : {};

              return (
                <div
                  key={block.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedId(block.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(block.id);
                    }
                  }}
                  data-testid={`doc-block-${block.id}`}
                  className={`group relative cursor-pointer rounded-lg border-2 p-3 transition ${
                    isSelected
                      ? 'border-[#1A73E8] bg-[#E8F0FE]/25 ring-2 ring-[#1A73E8]/15'
                      : 'border-transparent hover:border-[#DADCE0] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {/* Floating micro-label */}
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span
                      className={`font-semibold ${
                        isSelected ? 'text-[#1A73E8]' : 'text-[#9AA0A6] group-hover:text-[#5F6368]'
                      }`}
                    >
                      {isSelected ? `✓ กำลังเลือก: ${block.label}` : `คลิกเพื่อเลือก: ${block.label}`}
                    </span>
                    <span className="rounded bg-[#F1F3F4] px-1.5 py-0.5 font-mono text-[10px] text-[#5F6368]">
                      {block.style} • {block.fontSize}px
                      {block.bold ? ' • B' : ''}
                      {block.listType === 'number'
                        ? ' • 1.2.3'
                        : block.listType === 'bullet'
                        ? ' • •••'
                        : ''}
                    </span>
                  </div>

                  {/* Block Content */}
                  {block.items ? (
                    block.listType === 'number' ? (
                      <ol
                        style={inlineStyle}
                        className={`list-decimal space-y-1.5 pl-6 ${getStyleClasses(block.style)}`}
                      >
                        {block.items.map((item, idx) => (
                          <li key={idx}>
                            <span style={highlightStyle}>{item}</span>
                          </li>
                        ))}
                      </ol>
                    ) : block.listType === 'bullet' ? (
                      <ul
                        style={inlineStyle}
                        className={`list-disc space-y-1.5 pl-6 ${getStyleClasses(block.style)}`}
                      >
                        {block.items.map((item, idx) => (
                          <li key={idx}>
                            <span style={highlightStyle}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div style={inlineStyle} className={`space-y-1.5 ${getStyleClasses(block.style)}`}>
                        {block.items.map((item, idx) => (
                          <p key={idx}>
                            <span style={highlightStyle}>{item}</span>
                          </p>
                        ))}
                      </div>
                    )
                  ) : block.listType === 'number' ? (
                    <ol style={inlineStyle} className={`list-decimal pl-6 ${getStyleClasses(block.style)}`}>
                      <li>
                        <span style={highlightStyle}>{block.text}</span>
                      </li>
                    </ol>
                  ) : block.listType === 'bullet' ? (
                    <ul style={inlineStyle} className={`list-disc pl-6 ${getStyleClasses(block.style)}`}>
                      <li>
                        <span style={highlightStyle}>{block.text}</span>
                      </li>
                    </ul>
                  ) : (
                    <div style={inlineStyle} className={getStyleClasses(block.style)}>
                      <span style={highlightStyle}>{block.text}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
