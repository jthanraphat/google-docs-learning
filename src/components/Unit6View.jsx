import React, { useState } from 'react';
import {
  Printer,
  FileDown,
  CheckCircle2,
  Circle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  FileText,
} from 'lucide-react';

const UNIT6_TOPICS = [
  {
    code: '6.1',
    title: 'การตั้งค่าการพิมพ์ (Print Settings)',
    items: [
      'Destination (เครื่องพิมพ์ปลายทาง): เลือกเครื่องพิมพ์ที่เชื่อมต่ออยู่ หรือเลือก Save as PDF เพื่อเก็บเป็นไฟล์ PDF',
      'Pages (หน้าที่ต้องการพิมพ์): เลือก All (พิมพ์ทั้งหมด) หรือ Custom (กำหนดเอง เช่น 1-2 หรือ 1,3) เพื่อประหยัดกระดาษ',
      'Copies & Color: กำหนดจำนวนสำเนาและเลือกพิมพ์สี (Color) หรือขาว-ดำ (Black and white)',
    ],
  },
  {
    code: '6.2',
    title: 'การแสดงตัวอย่างก่อนพิมพ์ (Print Preview)',
    items: [
      'ตรวจสอบหน้ากระดาษทุกหน้าในช่อง Preview ก่อนสั่งพิมพ์จริง ป้องกันตารางขาดครึ่งหน้าหรือหน้าสุดท้ายมีข้อความหลุดไป 1 บรรทัด',
      'เปิด/ปิด Headers and footers (หัวและท้ายกระดาษของเบราว์เซอร์) ในส่วน More settings ได้ตามต้องการ',
    ],
  },
  {
    code: '6.3',
    title: 'การสั่งพิมพ์และบันทึกเป็น PDF (Print / Download as PDF)',
    items: [
      'กด File > Print (คีย์ลัด Ctrl + P) เพื่อเข้าสู่หน้าต่าง Print Preview และสั่งพิมพ์ทันที',
      'หากต้องการส่งงานให้ครูทางออนไลน์โดยไม่ให้ฟอนต์เพี้ยน ให้ใช้ File > Download > PDF Document (.pdf)',
    ],
  },
];

const SAMPLE_PAGES = [
  {
    page: 1,
    title: 'หน้าปกและบทที่ 1: บทนำโครงการ',
    summary:
      'รายงานผลการฝึกประสบการณ์วิชาชีพ ระดับ ปวช. แผนกช่างอุตสาหกรรม — วัตถุประสงค์และขอบเขตการปฏิบัติงานในสถานประกอบการ',
  },
  {
    page: 2,
    title: 'บทที่ 2: ขั้นตอนการปฏิบัติงานและตารางสรุป',
    summary:
      'รายละเอียดการตรวจสอบอุปกรณ์ความปลอดภัย ขั้นตอนการใช้งานเครื่องจักร และตารางบันทึกชั่วโมงปฏิบัติงานประจำสัปดาห์',
  },
  {
    page: 3,
    title: 'ภาคผนวก: ภาพถ่ายประกอบและเอกสารอ้างอิง',
    summary:
      'หน้าภาคผนวกแนบภาพถ่ายชิ้นงานเพิ่มเติม (ไม่จำเป็นต้องพิมพ์ในรอบตรวจร่างแรกเพื่อประหยัดกระดาษ)',
  },
];

function parseCustomPages(input, maxPage = 3) {
  const cleaned = input.replace(/\s+/g, '');
  if (!cleaned) return [];
  const result = new Set();
  const parts = cleaned.split(',');
  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-');
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (Number.isFinite(start) && Number.isFinite(end) && start <= end) {
        for (let p = Math.max(1, start); p <= Math.min(maxPage, end); p++) {
          result.add(p);
        }
      }
    } else {
      const num = parseInt(part, 10);
      if (Number.isFinite(num) && num >= 1 && num <= maxPage) {
        result.add(num);
      }
    }
  }
  return Array.from(result).sort((a, b) => a - b);
}

export default function Unit6View({
  missions,
  onCompleteMission,
  onResetUnit,
  onGoNextUnit,
  onNotify,
}) {
  const [destination, setDestination] = useState('Save as PDF');
  const [pagesMode, setPagesMode] = useState('all'); // 'all' | 'custom'
  const [customPages, setCustomPages] = useState('');
  const [copies, setCopies] = useState(1);
  const [colorMode, setColorMode] = useState('color'); // 'color' | 'bw'
  const [showHeaderFooter, setShowHeaderFooter] = useState(true);
  const [printStatusMessage, setPrintStatusMessage] = useState('');

  const activePageNumbers =
    pagesMode === 'all'
      ? [1, 2, 3]
      : parseCustomPages(customPages, 3);

  const visiblePages = SAMPLE_PAGES.filter((p) =>
    activePageNumbers.includes(p.page)
  );

  const handleCustomPagesChange = (val) => {
    setCustomPages(val);
    const parsed = parseCustomPages(val, 3);
    if (
      pagesMode === 'custom' &&
      parsed.length === 2 &&
      parsed[0] === 1 &&
      parsed[1] === 2 &&
      !missions.customPages
    ) {
      onCompleteMission('unit-6', 'customPages');
      onNotify?.(
        'ภารกิจที่ 1 สำเร็จ! ตั้งค่าพิมพ์เฉพาะหน้าที่ 1–2 เรียบร้อยแล้ว',
        'success'
      );
    }
  };

  const handlePagesModeChange = (mode) => {
    setPagesMode(mode);
    if (mode === 'custom') {
      const parsed = parseCustomPages(customPages, 3);
      if (
        parsed.length === 2 &&
        parsed[0] === 1 &&
        parsed[1] === 2 &&
        !missions.customPages
      ) {
        onCompleteMission('unit-6', 'customPages');
        onNotify?.(
          'ภารกิจที่ 1 สำเร็จ! ตั้งค่าพิมพ์เฉพาะหน้าที่ 1–2 เรียบร้อยแล้ว',
          'success'
        );
      }
    }
  };

  const handleToggleHeaderFooter = (checked) => {
    setShowHeaderFooter(checked);
    if (!missions.toggleHeaderFooter) {
      onCompleteMission('unit-6', 'toggleHeaderFooter');
      onNotify?.(
        `ภารกิจที่ 2 สำเร็จ! ปรับการแสดงผล Headers and footers เป็น "${
          checked ? 'เปิดแสดง' : 'ปิดซ่อน'
        }" แล้ว`,
        'success'
      );
    }
  };

  const handleExecutePrint = () => {
    if (visiblePages.length === 0) {
      onNotify?.('กรุณาระบุเลขหน้าที่ต้องการพิมพ์ให้ถูกต้อง เช่น 1-2', 'info');
      return;
    }
    const actionLabel =
      destination === 'Save as PDF'
        ? `บันทึกไฟล์ PDF สำเร็จ (${visiblePages.length} หน้า: หน้า ${activePageNumbers.join(', ')})`
        : `ส่งคำสั่งพิมพ์ไปยัง ${destination} สำเร็จ (${visiblePages.length} หน้า × ${copies} ชุด)`;

    setPrintStatusMessage(actionLabel);

    if (!missions.printOrPdf) {
      onCompleteMission('unit-6', 'printOrPdf');
      onNotify?.(`ภารกิจที่ 3 สำเร็จ! ${actionLabel}`, 'success');
    } else {
      onNotify?.(actionLabel, 'info');
    }
  };

  const handleResetSandbox = () => {
    setDestination('Save as PDF');
    setPagesMode('all');
    setCustomPages('');
    setCopies(1);
    setColorMode('color');
    setShowHeaderFooter(true);
    setPrintStatusMessage('');
    onResetUnit?.('unit-6');
    onNotify?.('รีเซ็ตแบบฝึกหัดหน่วยที่ 6 เรียบร้อยแล้ว', 'info');
  };

  const completedCount = Object.values(missions).filter(Boolean).length;
  const allDone = completedCount === 3;

  return (
    <div className="space-y-6" data-testid="unit6-view">
      {/* Header */}
      <section className="rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
              หน่วยที่ 6 • Printing Document
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#202124]">
              พิมพ์เอกสาร (Printing Document)
            </h1>
            <p className="mt-1 text-sm text-[#5F6368]">
              เรียนรู้การตั้งค่าก่อนพิมพ์ เลือกพิมพ์เฉพาะหน้าที่ต้องการ ตรวจสอบหน้าตัวอย่างใน Print Preview และบันทึกเป็นไฟล์ PDF
            </p>
          </div>
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-right">
            <div className="text-xs text-[#5F6368]">สถานะภารกิจหน่วยที่ 6</div>
            <div
              data-testid="unit6-mission-counter"
              className={`font-heading text-lg font-bold ${
                allDone ? 'text-emerald-600' : 'text-[#1A73E8]'
              }`}
            >
              {completedCount} / 3 สำเร็จ
            </div>
          </div>
        </div>
      </section>

      {/* Content 6.1 - 6.3 */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-[#202124]">สรุปเนื้อหาสำคัญ (หัวข้อ 6.1 – 6.3)</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {UNIT6_TOPICS.map((topic) => (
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
        data-testid="unit6-missions-panel"
        className="rounded-2xl border-2 border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/50 to-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202124]">
              <Sparkles className="h-5 w-5 text-[#1A73E8]" />
              ภารกิจลงมือปฏิบัติจริง (Print Preview Sandbox)
            </h2>
            <p className="text-xs text-[#5F6368]">
              ทดลองตั้งค่าการพิมพ์บนหน้าต่าง Print Preview จำลองด้านล่างให้ครบ 3 ข้อ
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetSandbox}
            data-testid="unit6-reset-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6368] hover:bg-[#F1F3F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มฝึกใหม่
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Mission 1 */}
          <div
            data-testid="unit6-mission-1"
            className={`rounded-xl border p-3.5 transition ${
              missions.customPages
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.customPages ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 1: เลือกพิมพ์หน้า 1–2</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  เปลี่ยน Pages เป็น <strong className="text-[#1A73E8]">Custom</strong> แล้วพิมพ์ช่วงหน้า{' '}
                  <strong className="text-[#1A73E8]">1-2</strong> เพื่อพิมพ์เฉพาะ 2 หน้าแรก
                </p>
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div
            data-testid="unit6-mission-2"
            className={`rounded-xl border p-3.5 transition ${
              missions.toggleHeaderFooter
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.toggleHeaderFooter ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 2: ปรับ Header/Footer</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  ทดลองติ๊กเปิด/ปิดตัวเลือก <strong className="text-[#1A73E8]">Headers and footers</strong> แล้วสังเกตการเปลี่ยนแปลงบนหน้า Preview
                </p>
              </div>
            </div>
          </div>

          {/* Mission 3 */}
          <div
            data-testid="unit6-mission-3"
            className={`rounded-xl border p-3.5 transition ${
              missions.printOrPdf
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-[#DADCE0] bg-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {missions.printOrPdf ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#BDC1C6]" />
              )}
              <div className="text-sm">
                <div className="font-bold text-[#202124]">ภารกิจที่ 3: สั่งพิมพ์ / บันทึก PDF</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  กดปุ่ม <strong className="text-[#1A73E8]">สั่งพิมพ์ (Print)</strong> หรือ{' '}
                  <strong className="text-[#1A73E8]">บันทึก PDF</strong> เพื่อยืนยันการส่งออกเอกสาร
                </p>
              </div>
            </div>
          </div>
        </div>

        {allDone && (
          <div
            data-testid="unit6-complete-banner"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <div className="text-sm font-bold">
                  เก่งมาก! ผ่านภารกิจหน่วยที่ 6 ครบทั้งหมดแล้ว
                </div>
                <div className="text-xs text-emerald-700">
                  คุณตั้งค่าการพิมพ์และบันทึก PDF ได้อย่างถูกต้อง พร้อมไปหน่วยสุดท้าย (หน่วยที่ 7)!
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoNextUnit}
              data-testid="unit6-next-btn"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              ไปเรียนหน่วยที่ 7 ต่อ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Realistic Print Preview Simulator */}
      <section
        data-testid="unit6-sandbox"
        className="overflow-hidden rounded-2xl border border-[#DADCE0] bg-white shadow-paper"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
          {/* Left: Dark Chrome-style Print Preview Viewport */}
          <div className="bg-[#525659] p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <FileText className="h-4 w-4" />
                Print Preview — รายงานฝึกงาน_ปวช.pdf
              </span>
              <span
                data-testid="u6-preview-count"
                className="rounded-full bg-black/30 px-3 py-1 font-semibold"
              >
                กำลังแสดง {visiblePages.length} จาก 3 แผ่น
              </span>
            </div>

            {visiblePages.length === 0 ? (
              <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-dashed border-slate-400 bg-slate-700/40 p-6 text-center text-sm text-slate-200">
                กรุณาระบุช่วงหน้าให้ถูกต้อง เช่น 1-2 (เอกสารมีทั้งหมด 3 หน้า)
              </div>
            ) : (
              <div className="space-y-4">
                {visiblePages.map((pg) => (
                  <div
                    key={pg.page}
                    data-testid={`u6-preview-page-${pg.page}`}
                    className={`mx-auto flex min-h-[210px] max-w-[540px] flex-col justify-between rounded bg-white p-5 shadow-lg transition ${
                      colorMode === 'bw' ? 'grayscale' : ''
                    }`}
                  >
                    {/* Header strip */}
                    <div
                      className={`flex items-center justify-between border-b pb-1.5 text-[10px] text-[#80868B] ${
                        showHeaderFooter ? 'border-[#E8EAED] opacity-100' : 'border-transparent opacity-0'
                      }`}
                    >
                      <span>รายงานฝึกประสบการณ์วิชาชีพ (ปวช.)</span>
                      <span>Google Docs Print</span>
                    </div>

                    {/* Page Body */}
                    <div className="my-4">
                      <span className="inline-block rounded bg-[#E8F0FE] px-2 py-0.5 text-[10px] font-bold text-[#1A73E8]">
                        หน้าที่ {pg.page}
                      </span>
                      <h4 className="mt-1.5 text-base font-bold text-[#202124]">{pg.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5F6368]">{pg.summary}</p>
                    </div>

                    {/* Footer strip */}
                    <div
                      className={`flex items-center justify-between border-t pt-1.5 text-[10px] text-[#80868B] ${
                        showHeaderFooter ? 'border-[#E8EAED] opacity-100' : 'border-transparent opacity-0'
                      }`}
                    >
                      <span>docs.google.com/document/d/vocational-report</span>
                      <span>
                        {pg.page}/{SAMPLE_PAGES.length}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Print Settings Control Panel */}
          <div className="flex flex-col justify-between border-t border-[#DADCE0] bg-white p-5 lg:border-l lg:border-t-0">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#DADCE0] pb-3">
                <h3 className="text-base font-bold text-[#202124]">Print (ตั้งค่าการพิมพ์)</h3>
                <span className="text-xs font-semibold text-[#5F6368]">
                  รวม {visiblePages.length * copies} แผ่น
                </span>
              </div>

              {/* Destination */}
              <div>
                <label htmlFor="u6Destination" className="mb-1 block text-xs font-bold text-[#202124]">
                  Destination (ปลายทาง)
                </label>
                <select
                  id="u6Destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  data-testid="u6-destination"
                  className="w-full rounded-lg border border-[#DADCE0] px-3 py-2 text-sm outline-none focus:border-[#1A73E8]"
                >
                  <option value="Save as PDF">Save as PDF (บันทึกเป็น PDF)</option>
                  <option value="Classroom LaserJet Pro">Classroom LaserJet Pro (เครื่องพิมพ์ห้องเรียน)</option>
                  <option value="Department Color Printer">Department Color Printer (เครื่องพิมพ์สีแผนก)</option>
                </select>
              </div>

              {/* Pages */}
              <div>
                <label htmlFor="u6PagesMode" className="mb-1 block text-xs font-bold text-[#202124]">
                  Pages (หน้าที่ต้องการพิมพ์)
                </label>
                <select
                  id="u6PagesMode"
                  value={pagesMode}
                  onChange={(e) => handlePagesModeChange(e.target.value)}
                  data-testid="u6-pages-mode"
                  className="w-full rounded-lg border border-[#DADCE0] px-3 py-2 text-sm outline-none focus:border-[#1A73E8]"
                >
                  <option value="all">All (ทั้งหมด 3 หน้า)</option>
                  <option value="custom">Custom (กำหนดช่วงหน้าเอง)</option>
                </select>

                {pagesMode === 'custom' && (
                  <div className="mt-2">
                    <input
                      type="text"
                      placeholder="พิมพ์ช่วงหน้า เช่น 1-2"
                      value={customPages}
                      onChange={(e) => handleCustomPagesChange(e.target.value)}
                      data-testid="u6-custom-pages"
                      className="w-full rounded-lg border border-[#1A73E8] bg-[#E8F0FE]/20 px-3 py-2 text-sm outline-none ring-2 ring-[#1A73E8]/15"
                    />
                    <p className="mt-1 text-[11px] text-[#5F6368]">
                      ตัวอย่าง: พิมพ์ <strong>1-2</strong> เพื่อเลือกเฉพาะหน้าที่ 1 ถึง 2
                    </p>
                  </div>
                )}
              </div>

              {/* Copies & Color */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="u6Copies" className="mb-1 block text-xs font-bold text-[#202124]">
                    Copies (จำนวนชุด)
                  </label>
                  <input
                    id="u6Copies"
                    type="number"
                    min="1"
                    max="10"
                    value={copies}
                    onChange={(e) =>
                      setCopies(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
                    }
                    className="w-full rounded-lg border border-[#DADCE0] px-3 py-2 text-sm outline-none focus:border-[#1A73E8]"
                  />
                </div>
                <div>
                  <label htmlFor="u6Color" className="mb-1 block text-xs font-bold text-[#202124]">
                    Color (โหมดสี)
                  </label>
                  <select
                    id="u6Color"
                    value={colorMode}
                    onChange={(e) => setColorMode(e.target.value)}
                    className="w-full rounded-lg border border-[#DADCE0] px-2.5 py-2 text-sm outline-none focus:border-[#1A73E8]"
                  >
                    <option value="color">สี (Color)</option>
                    <option value="bw">ขาว-ดำ (B&W)</option>
                  </select>
                </div>
              </div>

              {/* More Settings: Headers & Footers */}
              <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-3">
                <div className="mb-2 text-xs font-bold text-[#202124]">
                  More settings (ตัวเลือกเพิ่มเติม)
                </div>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3C4043]">
                  <input
                    type="checkbox"
                    checked={showHeaderFooter}
                    onChange={(e) => handleToggleHeaderFooter(e.target.checked)}
                    data-testid="u6-toggle-header-footer"
                    className="h-4 w-4 accent-[#1A73E8]"
                  />
                  <span>Headers and footers (แสดงหัว/ท้ายกระดาษ)</span>
                </label>
              </div>

              {printStatusMessage && (
                <div
                  data-testid="u6-print-status"
                  className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800"
                >
                  ✓ {printStatusMessage}
                </div>
              )}
            </div>

            {/* Primary Print / Save PDF Button */}
            <div className="mt-6 flex gap-2 border-t border-[#DADCE0] pt-4">
              <button
                type="button"
                onClick={handleExecutePrint}
                data-testid="u6-btn-print"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A73E8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1557B0]"
              >
                {destination === 'Save as PDF' ? (
                  <>
                    <FileDown className="h-4 w-4" />
                    Save PDF (ดาวน์โหลด PDF)
                  </>
                ) : (
                  <>
                    <Printer className="h-4 w-4" />
                    Print (สั่งพิมพ์เอกสาร)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
