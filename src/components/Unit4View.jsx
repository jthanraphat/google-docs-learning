import React, { useState } from 'react';
import {
  FileText,
  ImagePlus,
  Table2,
  Plus,
  Minus,
  Combine,
  CheckCircle2,
  Circle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  PaintBucket,
  PenTool,
} from 'lucide-react';

const UNIT4_TOPICS = [
  {
    code: '4.1',
    title: 'การแทรกรูปภาพและรูปวาด (Insert > Image / Drawing)',
    items: [
      'Insert > Image: แทรกภาพจากเครื่อง (Upload from computer), Google Drive หรือค้นหาจากเว็บ',
      'Insert > Drawing > New: วาดแผนผัง ไดอะแกรม หรือลูกศรชี้จุดประกอบภาพชิ้นงานได้โดยตรงใน Google Docs',
    ],
  },
  {
    code: '4.2',
    title: 'การปรับขนาดและ Text wrapping (การตัดข้อความ)',
    items: [
      'In line (ในบรรทัด): ภาพจะเรียงต่อกับตัวอักษรเหมือนเป็นอักษรขนาดใหญ่ 1 ตัว',
      'Wrap text (ตัดข้อความล้อมรอบ): ข้อความจะไหลโอบล้อมด้านข้างของภาพ เหมาะกับรายงานและคู่มือปฏิบัติงาน',
      'Break text (แบ่งข้อความ): แยกข้อความไว้ด้านบนและด้านล่างของภาพ โดยไม่ให้มีข้อความข้างๆ ภาพ',
    ],
  },
  {
    code: '4.3',
    title: 'การแทรกตาราง (Insert > Table)',
    items: [
      'ไปที่ Insert > Table แล้วลากเมาส์เลือกจำนวนคอลัมน์ × แถว เช่น 3 × 3 เพื่อทำตารางรายการวัสดุหรือตารางเวร',
      'กดปุ่ม Tab ในช่องสุดท้ายของตารางเพื่อเพิ่มแถวใหม่ได้อย่างรวดเร็ว',
    ],
  },
  {
    code: '4.4',
    title: 'การปรับแต่งตาราง (Table Properties & Merge cells)',
    items: [
      'คลิกขวาที่ตารางเพื่อ Insert row / Delete row / Insert column และเลือก Merge cells เพื่อผสานหลายช่องเป็นหัวตารางใหญ่',
      'ตกแต่งหัวตารางให้เด่นด้วยสีพื้นหลัง (Background color) และปรับความหนา/สีของเส้นขอบตาราง (Table border)',
    ],
  },
];

const HEADER_COLORS = [
  { label: 'สีขาว (เดิม)', value: '#FFFFFF', text: '#202124' },
  { label: 'ฟ้าอ่อน (Google Blue Light)', value: '#E8F0FE', text: '#1A73E8' },
  { label: 'น้ำเงิน Google', value: '#1A73E8', text: '#FFFFFF' },
  { label: 'เขียวอ่อน', value: '#E6F4EA', text: '#137333' },
  { label: 'เหลืองอ่อน', value: '#FEF7E0', text: '#B06000' },
];

function createDefaultTable(rows = 3, cols = 3) {
  const presets = [
    ['รายการอุปกรณ์ / เครื่องมือ', 'จำนวน', 'สถานะตรวจเช็ก'],
    ['แว่นตานิรภัย (Safety Glasses)', '20 ชุด', 'พร้อมใช้งาน'],
    ['ถุงมือกันบาด / ถุงมือช่าง', '20 คู่', 'พร้อมใช้งาน'],
  ];
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      if (presets[r] && presets[r][c]) return presets[r][c];
      return r === 0 ? `หัวข้อ ${c + 1}` : `ข้อมูล ${r}-${c + 1}`;
    })
  );
}

export default function Unit4View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoNextUnit,
  onNotify,
}) {
  // Image state
  const [hasImage, setHasImage] = useState(false);
  const [imageSize, setImageSize] = useState('medium'); // 'small' | 'medium' | 'large'
  const [textWrap, setTextWrap] = useState('inline'); // 'inline' | 'wrap' | 'break'
  const [hasDrawingBadge, setHasDrawingBadge] = useState(false);

  // Table state
  const [tableData, setTableData] = useState(null); // 2D array of strings
  const [headerBg, setHeaderBg] = useState('#FFFFFF');
  const [isHeaderMerged, setIsHeaderMerged] = useState(false);
  const [thickBorder, setThickBorder] = useState(false);

  const handleInsertImage = () => {
    setHasImage(true);
    onNotify?.('แทรกรูปภาพตัวอย่างลงในเอกสารแล้ว ลองปรับ Text wrapping เป็น Wrap text!', 'info');
  };

  const handleTextWrapChange = (mode) => {
    setTextWrap(mode);
    if (hasImage && mode === 'wrap' && !missions.imageWrap) {
      onCompleteMission('unit-4', 'imageWrap');
      onNotify?.('ภารกิจที่ 1 สำเร็จ! แทรกรูปภาพและตั้งค่า Wrap text เรียบร้อยแล้ว', 'success');
    }
  };

  const handleInsertTable = (rows, cols) => {
    setTableData(createDefaultTable(rows, cols));
    setIsHeaderMerged(false);
    setHeaderBg('#FFFFFF');
    if (rows === 3 && cols === 3 && !missions.insertTable3x3) {
      onCompleteMission('unit-4', 'insertTable3x3');
      onNotify?.('ภารกิจที่ 2 สำเร็จ! แทรกตารางขนาด 3×3 ลงในเอกสารเรียบร้อยแล้ว', 'success');
    } else {
      onNotify?.(`แทรกตารางขนาด ${rows}×${cols} แล้ว`, 'info');
    }
  };

  const handleHeaderBgChange = (colorHex) => {
    setHeaderBg(colorHex);
    if (tableData && colorHex !== '#FFFFFF' && !missions.tableHeaderColor) {
      onCompleteMission('unit-4', 'tableHeaderColor');
      onNotify?.('ภารกิจที่ 3 สำเร็จ! เปลี่ยนสีพื้นหลังหัวตารางเรียบร้อยแล้ว', 'success');
    }
  };

  const handleAddRow = () => {
    if (!tableData) return;
    const cols = tableData[0].length;
    const nextRowIndex = tableData.length;
    setTableData([
      ...tableData,
      Array.from({ length: cols }, (_, c) => `รายการใหม่ ${nextRowIndex}-${c + 1}`),
    ]);
  };

  const handleRemoveRow = () => {
    if (!tableData || tableData.length <= 2) return;
    setTableData(tableData.slice(0, -1));
  };

  const handleAddCol = () => {
    if (!tableData || tableData[0].length >= 5) return;
    const colNum = tableData[0].length + 1;
    setTableData(
      tableData.map((row, rIdx) => [...row, rIdx === 0 ? `คอลัมน์ ${colNum}` : '-'])
    );
  };

  const handleCellEdit = (rIdx, cIdx, val) => {
    setTableData((prev) =>
      prev.map((row, r) =>
        r === rIdx ? row.map((cell, c) => (c === cIdx ? val : cell)) : row
      )
    );
  };

  const handleResetSandbox = () => {
    setHasImage(false);
    setImageSize('medium');
    setTextWrap('inline');
    setHasDrawingBadge(false);
    setTableData(null);
    setHeaderBg('#FFFFFF');
    setIsHeaderMerged(false);
    setThickBorder(false);
    onResetUnit?.('unit-4');
    onNotify?.('รีเซ็ตแบบฝึกหัดหน่วยที่ 4 เรียบร้อยแล้ว', 'info');
  };

  const headerColorObj =
    HEADER_COLORS.find((c) => c.value === headerBg) || HEADER_COLORS[0];

  const imageWidthClass =
    imageSize === 'small'
      ? 'w-[140px]'
      : imageSize === 'large'
      ? 'w-[280px]'
      : 'w-[205px]';

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  return (
    <div className="space-y-6" data-testid="unit4-view">
      {/* Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 4 • Insert Object to Document
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              แทรกวัตถุลงบนงานเอกสาร (Insert Object to Document)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              เรียนรู้การแทรกรูปภาพ ปรับการตัดข้อความ (Text wrapping) และสร้างตารางพร้อมตกแต่งสีหัวตารางและผสานเซลล์
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 4</div>
            <div
              data-testid="unit4-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Content 4.1 - 4.4 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 4.1 – 4.4)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {UNIT4_TOPICS.map((topic) => (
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
        data-testid="unit4-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Interactive Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              ทำภารกิจแทรกรูปภาพ ตั้งค่า Wrap text สร้างตาราง 3×3 และใส่สีหัวตารางให้ครบ 3 ข้อ
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit4-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit4-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.imageWrap
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.imageWrap ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: รูปภาพ + Wrap text</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong>Insert &gt; Image</strong> แทรกรูปภาพ แล้วเลือกการตัดข้อความเป็น{' '}
                  <strong className="text-[#1A73E8]">Wrap text</strong>
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      hasImage || missions.imageWrap
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {hasImage || missions.imageWrap ? '✓' : '○'} แทรกรูปภาพ
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      textWrap === 'wrap' || missions.imageWrap
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {textWrap === 'wrap' || missions.imageWrap ? '✓' : '○'} Wrap text
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit4-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.insertTable3x3
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.insertTable3x3 ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: แทรกตาราง 3×3</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong className="text-[#1A73E8]">Insert &gt; Table (3×3)</strong> เพื่อสร้างตารางรายการอุปกรณ์ขนาด 3 แถว 3 คอลัมน์
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit4-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.tableHeaderColor
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.tableHeaderColor ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: สีพื้นหลังหัวตาราง</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เปลี่ยน <strong className="text-[#1A73E8]">สีพื้นหลังหัวตาราง (แถวบนสุด)</strong> จากแถบเครื่องมือตารางให้โดดเด่นอ่านง่าย
                </p>
              </div>
            </div>
          </div>
        </div>

        {allDone && (
          <div
            data-testid="unit4-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="text-sm font-bold">
                  สุดยอดมาก! ผ่านภารกิจหน่วยที่ 4 ครบทั้งหมดแล้ว
                </div>
                <div className="text-xs text-emerald-700">
                  คุณสามารถแทรกรูปภาพและจัดการตารางใน Google Docs ได้อย่างคล่องแคล่ว พร้อมไปต่อหน่วยที่ 5!
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoNextUnit}
              data-testid="unit4-next-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ไปเรียนหน่วยที่ 5 ต่อ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Interactive Sandbox */}
      <section
        data-testid="unit4-sandbox"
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
                ใบงานปฏิบัติ_แทรกรูปภาพและตาราง
              </div>
              <div className="text-[11px] text-[#5F6368]">
                ใช้ปุ่ม Insert ด้านล่างเพื่อแทรกวัตถุและปรับแต่งคุณสมบัติได้ทันที
              </div>
            </div>
          </div>
        </div>

        {/* Main Insert Toolbar */}
        <div className="border-b border-[#DADCE0] bg-[#EDF2FA] px-3 py-2.5">
          <div className="toolbar-scroll flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={handleInsertImage}
              data-testid="u4-btn-insert-image"
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold shadow-sm transition ${
                hasImage
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
              }`}
            >
              <ImagePlus className="h-4 w-4" />
              {hasImage ? '✓ แทรกรูปภาพแล้ว' : 'Insert > Image'}
            </button>

            <button
              type="button"
              onClick={() => {
                setHasDrawingBadge((v) => !v);
                onNotify?.('Insert > Drawing: แทรกป้ายสัญลักษณ์ความปลอดภัยจำลองแล้ว', 'info');
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 text-xs font-semibold text-[#202124] hover:bg-[#E8F0FE]"
            >
              <PenTool className="h-3.5 w-3.5 text-[#1A73E8]" />
              Insert &gt; Drawing
            </button>

            <div className="mx-1 h-6 w-px shrink-0 bg-[#DADCE0]" />

            <button
              type="button"
              onClick={() => handleInsertTable(3, 3)}
              data-testid="u4-btn-insert-table-3x3"
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold shadow-sm transition ${
                tableData
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
              }`}
            >
              <Table2 className="h-4 w-4" />
              Insert &gt; Table (3×3)
            </button>

            <button
              type="button"
              onClick={() => handleInsertTable(2, 2)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 text-xs font-semibold text-[#3C4043] hover:bg-[#E8F0FE]"
            >
              Table 2×2
            </button>
          </div>
        </div>

        {/* Contextual Controls Bar for Image & Table */}
        {(hasImage || tableData) && (
          <div className="flex flex-wrap items-center gap-3 border-b border-[#DADCE0] bg-white px-4 py-2.5 text-xs">
            {hasImage && (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#1A73E8]/25 bg-[#E8F0FE]/40 px-3 py-1.5">
                <span className="font-bold text-[#1A73E8]">ตั้งค่ารูปภาพ:</span>
                <div className="flex items-center gap-1">
                  {[
                    { id: 'inline', label: 'In line' },
                    { id: 'wrap', label: 'Wrap text' },
                    { id: 'break', label: 'Break text' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => handleTextWrapChange(w.id)}
                      data-testid={`u4-wrap-${w.id}`}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                        textWrap === w.id
                          ? 'bg-[#1A73E8] text-white shadow-sm'
                          : 'bg-white text-[#3C4043] border border-[#DADCE0] hover:bg-[#E8F0FE]'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
                <span className="text-[#DADCE0]">|</span>
                <div className="flex items-center gap-1">
                  {[
                    { id: 'small', label: 'เล็ก' },
                    { id: 'medium', label: 'กลาง' },
                    { id: 'large', label: 'ใหญ่' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setImageSize(s.id)}
                      className={`rounded px-2 py-1 text-[11px] font-semibold ${
                        imageSize === s.id
                          ? 'bg-[#202124] text-white'
                          : 'bg-white text-[#5F6368] border border-[#DADCE0]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tableData && (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-1.5">
                <span className="font-bold text-emerald-800">ตั้งค่าตาราง:</span>
                <div className="flex items-center gap-1.5">
                  <PaintBucket className="h-3.5 w-3.5 text-emerald-700" />
                  <span className="text-[11px] font-semibold text-[#5F6368]">สีหัวตาราง:</span>
                  {HEADER_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      title={c.label}
                      aria-label={`เปลี่ยนสีพื้นหลังหัวตารางเป็น${c.label}`}
                      data-testid={`u4-table-bg-${c.value.replace('#', '')}`}
                      onClick={() => handleHeaderBgChange(c.value)}
                      className={`h-6 w-6 rounded-full border-2 transition ${
                        headerBg === c.value
                          ? 'scale-110 border-[#1A73E8] ring-2 ring-[#1A73E8]/30'
                          : 'border-[#DADCE0] hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
                <span className="text-[#DADCE0]">|</span>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="inline-flex items-center gap-1 rounded border border-[#DADCE0] bg-white px-2 py-1 font-semibold text-[#3C4043] hover:bg-[#F1F3F4]"
                >
                  <Plus className="h-3 w-3" /> แถว
                </button>
                <button
                  type="button"
                  onClick={handleRemoveRow}
                  className="inline-flex items-center gap-1 rounded border border-[#DADCE0] bg-white px-2 py-1 font-semibold text-[#3C4043] hover:bg-[#F1F3F4]"
                >
                  <Minus className="h-3 w-3" /> แถว
                </button>
                <button
                  type="button"
                  onClick={handleAddCol}
                  className="inline-flex items-center gap-1 rounded border border-[#DADCE0] bg-white px-2 py-1 font-semibold text-[#3C4043] hover:bg-[#F1F3F4]"
                >
                  <Plus className="h-3 w-3" /> คอลัมน์
                </button>
                <button
                  type="button"
                  onClick={() => setIsHeaderMerged((m) => !m)}
                  data-testid="u4-btn-merge-cells"
                  className={`inline-flex items-center gap-1 rounded border px-2 py-1 font-semibold ${
                    isHeaderMerged
                      ? 'border-[#1A73E8] bg-[#E8F0FE] text-[#1A73E8]'
                      : 'border-[#DADCE0] bg-white text-[#3C4043]'
                  }`}
                >
                  <Combine className="h-3 w-3" /> Merge cells
                </button>
                <button
                  type="button"
                  onClick={() => setThickBorder((b) => !b)}
                  className="rounded border border-[#DADCE0] bg-white px-2 py-1 font-semibold text-[#3C4043] hover:bg-[#F1F3F4]"
                >
                  ขอบ: {thickBorder ? 'หนา' : 'บาง'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Simulated Document Paper Sheet */}
        <div className="p-4 sm:p-8">
          <div className="mx-auto max-w-[740px] space-y-6 rounded border border-[#DADCE0] bg-white p-6 shadow-paper sm:p-10">
            <div>
              <h3 className="text-xl font-bold text-[#202124]">
                คู่มือตรวจเช็กอุปกรณ์ความปลอดภัยประจำโรงฝึกงาน
              </h3>
              {hasDrawingBadge && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                  ⚠ Safety First — วาดด้วย Insert &gt; Drawing
                </div>
              )}
            </div>

            {/* Image + Text Wrapping Demonstration Area */}
            <div className="clearfix text-[15px] leading-relaxed text-[#3C4043]">
              {hasImage && (
                <figure
                  data-testid="u4-inserted-image"
                  className={`rounded-xl border-2 border-[#1A73E8]/40 bg-gradient-to-br from-[#E8F0FE] to-white p-3 shadow-sm transition-all ${imageWidthClass} ${
                    textWrap === 'wrap'
                      ? 'mb-3 mr-5 float-left'
                      : textWrap === 'break'
                      ? 'mx-auto my-4 block clear-both'
                      : 'mb-2 mr-2 inline-block align-bottom'
                  }`}
                >
                  {/* Crisp SVG illustration of workshop safety gear */}
                  <svg
                    viewBox="0 0 220 120"
                    className="h-auto w-full rounded-lg bg-white"
                    aria-label="ภาพประกอบความปลอดภัยในโรงฝึกงาน"
                  >
                    <rect width="220" height="120" fill="#E8F0FE" rx="8" />
                    <circle cx="110" cy="54" r="32" fill="#1A73E8" opacity="0.15" />
                    <path
                      d="M84 58 C84 40, 136 40, 136 58 L142 64 L78 64 Z"
                      fill="#1A73E8"
                    />
                    <rect x="74" y="64" width="72" height="7" rx="3.5" fill="#1557B0" />
                    <rect x="86" y="79" width="48" height="12" rx="6" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
                    <circle cx="99" cy="85" r="3" fill="#1A73E8" />
                    <circle cx="121" cy="85" r="3" fill="#1A73E8" />
                    <text x="110" y="110" textAnchor="middle" fontSize="11" fill="#1557B0" fontWeight="700">
                      Safety Helmet & PPE
                    </text>
                  </svg>
                  <figcaption className="mt-2 text-center text-[11px] font-semibold text-[#1A73E8]">
                    โหมด: {textWrap === 'wrap' ? 'Wrap text (ล้อมรอบ)' : textWrap === 'break' ? 'Break text (แบ่งบรรทัด)' : 'In line (ในบรรทัด)'}
                  </figcaption>
                </figure>
              )}

              <p className={textWrap === 'inline' && hasImage ? 'inline' : 'block'}>
                ก่อนเข้าปฏิบัติงานในแผนกช่างทุกครั้ง นักศึกษาทุกคนจะต้องตรวจสอบความพร้อมของอุปกรณ์ป้องกันภัยส่วนบุคคล (PPE) ได้แก่ หมวกนิรภัย แว่นตานิรภัย และรองเท้าหัวเหล็กให้อยู่ในสภาพสมบูรณ์ เมื่อแทรกภาพประกอบลงในรายงานแล้ว การเลือกคำสั่ง{' '}
                <strong>Wrap text</strong> จะช่วยให้ข้อความจัดเรียงโอบล้อมด้านข้างของรูปภาพอย่างสวยงาม ประหยัดพื้นที่หน้ากระดาษ และทำให้เอกสารดูเป็นมืออาชีพเหมือนหนังสือคู่มือมาตรฐาน
              </p>
              <p className="mt-3">
                หากพบอุปกรณ์ชำรุดหรือมีจำนวนไม่เพียงพอ ให้บันทึกรายการลงในตารางตรวจเช็กด้านล่างและแจ้งครูผู้ควบคุมโรงฝึกงานทันทีเพื่อดำเนินการเบิกจ่ายทดแทนก่อนเริ่มชั่วโมงปฏิบัติ
              </p>
            </div>

            {/* Table Area */}
            <div className="clear-both border-t border-dashed border-[#DADCE0] pt-5">
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#202124]">
                  ตารางรายการตรวจเช็กอุปกรณ์ (Table Area)
                </h4>
                {tableData && (
                  <span className="text-xs font-semibold text-[#5F6368]">
                    ขนาดปัจจุบัน: {tableData.length} แถว × {tableData[0].length} คอลัมน์
                  </span>
                )}
              </div>

              {!tableData ? (
                <div className="rounded-xl border-2 border-dashed border-[#DADCE0] bg-[#F8F9FA] p-6 text-center text-sm text-[#5F6368]">
                  ยังไม่มีตารางในเอกสาร — กดปุ่ม{' '}
                  <strong className="text-[#1A73E8]">Insert &gt; Table (3×3)</strong> ด้านบนเพื่อสร้างตาราง
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table
                    data-testid="u4-inserted-table"
                    className={`w-full border-collapse text-sm ${
                      thickBorder ? 'border-2 border-[#202124]' : 'border border-[#DADCE0]'
                    }`}
                  >
                    <tbody>
                      {tableData.map((row, rIdx) => {
                        if (rIdx === 0 && isHeaderMerged) {
                          return (
                            <tr key={rIdx}>
                              <th
                                colSpan={row.length}
                                style={{
                                  backgroundColor: headerColorObj.value,
                                  color: headerColorObj.text,
                                }}
                                className={`p-2.5 text-center font-bold ${
                                  thickBorder
                                    ? 'border-2 border-[#202124]'
                                    : 'border border-[#DADCE0]'
                                }`}
                              >
                                ตารางสรุปรายการอุปกรณ์ความปลอดภัย (ผสานเซลล์แล้ว)
                              </th>
                            </tr>
                          );
                        }

                        return (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => {
                              const isHeader = rIdx === 0;
                              const Tag = isHeader ? 'th' : 'td';
                              return (
                                <Tag
                                  key={cIdx}
                                  style={
                                    isHeader
                                      ? {
                                          backgroundColor: headerColorObj.value,
                                          color: headerColorObj.text,
                                        }
                                      : undefined
                                  }
                                  className={`p-1.5 text-left ${
                                    thickBorder
                                      ? 'border-2 border-[#202124]'
                                      : 'border border-[#DADCE0]'
                                  }`}
                                >
                                  <input
                                    type="text"
                                    value={cell}
                                    onChange={(e) =>
                                      handleCellEdit(rIdx, cIdx, e.target.value)
                                    }
                                    aria-label={`แถว ${rIdx + 1} คอลัมน์ ${cIdx + 1}`}
                                    className={`w-full bg-transparent px-1.5 py-1 outline-none focus:rounded focus:ring-2 focus:ring-[#1A73E8]/40 ${
                                      isHeader ? 'font-bold' : 'text-[#202124]'
                                    }`}
                                    style={
                                      isHeader ? { color: headerColorObj.text } : undefined
                                    }
                                  />
                                </Tag>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
