import React, { useState } from 'react';
import {
  FileText,
  Cloud,
  History,
  Users,
  CheckCircle2,
  ArrowRight,
  Lock,
  HardDrive,
  FilePlus2,
  LayoutTemplate,
  Sparkles,
  MousePointerClick,
  Share2,
  Ruler,
  ListTree,
  SlidersHorizontal,
  Menu,
  File,
} from 'lucide-react';
import { CURRICULUM_UNITS, ACTIVE_UNIT_IDS } from '../data/curriculum.js';

const UI_HOTSPOTS = [
  {
    id: 'menubar',
    label: 'Menu Bar (แถบเมนู)',
    english: 'File • Edit • View • Insert • Format • Tools',
    icon: Menu,
    desc: 'ศูนย์รวมคำสั่งทั้งหมดของ Google Docs เช่น เปลี่ยนชื่อไฟล์ (File > Rename), ค้นหาและแทนที่ (Edit > Find and replace) และแทรกตาราง/รูปภาพ (Insert)',
    tip: 'ถ้าหาปุ่มในแถบเครื่องมือไม่เจอ ให้ลองค้นหาในแถบเมนูนี้หรือกด Help > Search the menus',
  },
  {
    id: 'toolbar',
    label: 'Toolbar (แถบเครื่องมือลัด)',
    english: 'Undo • Zoom • Styles • Font • B I U • Lists',
    icon: SlidersHorizontal,
    desc: 'ปุ่มลัดสำหรับคำสั่งที่ใช้บ่อยที่สุด เช่น ย้อนกลับ (Undo), ซูมกระดาษ (Zoom), เปลี่ยนฟอนต์, ทำตัวหนา (B), เปลี่ยนสีตัวอักษร และสร้างรายการหัวข้อย่อย',
    tip: 'เอาเมาส์ชี้ค้างไว้ที่ไอคอนใดก็ได้บน Toolbar เพื่อดูชื่อคำสั่งและคีย์ลัด (Shortcut)',
  },
  {
    id: 'outline',
    label: 'Document Outline (โครงร่างเอกสาร)',
    english: 'Document tabs & Outline (ด้านซ้าย)',
    icon: ListTree,
    desc: 'แถบสารบัญนำทางด้านซ้ายมือ จะแสดงหัวข้อทั้งหมดที่คุณจัดสไตล์เป็น Heading 1, Heading 2 อัตโนมัติ ช่วยให้กระโดดข้ามไปยังส่วนต่างๆ ของรายงานได้ทันที',
    tip: 'เหมาะมากสำหรับรายงานโครงการ ปวช. ที่มีหลายสิบหน้า ไม่ต้องเลื่อนเมาส์หาเอง',
  },
  {
    id: 'ruler',
    label: 'Ruler (ไม้บรรทัด)',
    english: 'View > Show ruler',
    icon: Ruler,
    desc: 'แถบไม้บรรทัดด้านบนกระดาษ ใช้ดูระยะขอบซ้าย-ขวา (Margins) ตั้งค่าย่อหน้า (First line indent) และจัดตำแหน่งแท็บข้อความให้ตรงกันอย่างสวยงาม',
    tip: 'หากมองไม่เห็นไม้บรรทัด สามารถเปิดได้ที่เมนู View > Show ruler',
  },
  {
    id: 'paper',
    label: 'พื้นที่กระดาษ (Document Canvas)',
    english: 'Print layout page area',
    icon: File,
    desc: 'หน้ากระดาษสีขาวจำลองขนาด A4 จริง เป็นพื้นที่สำหรับพิมพ์เนื้อหา แทรกรูปภาพชิ้นงาน และวางตารางสรุปข้อมูล สิ่งที่เห็นบนหน้ากระดาษนี้จะตรงกับตอนสั่งพิมพ์หรือส่งออก PDF',
    tip: 'ดับเบิลคลิกที่ขอบบนหรือขอบล่างสุดของกระดาษเพื่อใส่หัวกระดาษ (Header) และเลขหน้า (Footer)',
  },
  {
    id: 'share',
    label: 'ปุ่ม Share (แชร์เอกสาร)',
    english: 'Share button (มุมขวาบนสีฟ้า)',
    icon: Share2,
    desc: 'ปุ่มสำคัญสำหรับส่งงานให้ครูหรือชวนเพื่อนเข้ามาร่วมพิมพ์รายงานพร้อมกัน สามารถกำหนดสิทธิ์ได้ 3 ระดับคือ Viewer (อ่านอย่างเดียว), Commenter (แสดงความเห็น) และ Editor (แก้ไขร่วมกัน)',
    tip: 'ก่อนส่งลิงก์งานให้ครู เช็กทุกครั้งว่าเปลี่ยนสิทธิ์จาก Restricted เป็น Anyone with the link แล้วหรือยัง',
  },
];

export default function HomeView({
  progress,
  onSelectView,
  onUpcomingClick,
}) {
  const [activeHotspotId, setActiveHotspotId] = useState('menubar');

  const completedActiveUnits = ACTIVE_UNIT_IDS.filter((id) =>
    progress.completedUnits.includes(id)
  ).length;
  const totalActiveUnits = ACTIVE_UNIT_IDS.length;
  const phase1Percent = Math.round((completedActiveUnits / totalActiveUnits) * 100);

  const unit1DoneMissions = Object.values(progress.unit1Missions).filter(Boolean).length;
  const unit2DoneMissions = Object.values(progress.unit2Missions).filter(Boolean).length;
  const unit3DoneMissions = Object.values(progress.unit3Missions).filter(Boolean).length;
  const unit4DoneMissions = Object.values(progress.unit4Missions).filter(Boolean).length;
  const unit5DoneMissions = Object.values(progress.unit5Missions).filter(Boolean).length;
  const unit6DoneMissions = Object.values(progress.unit6Missions).filter(Boolean).length;
  const unit7DoneMissions = Object.values(progress.unit7Missions).filter(Boolean).length;

  const missionCountByUnit = {
    'unit-1': unit1DoneMissions,
    'unit-2': unit2DoneMissions,
    'unit-3': unit3DoneMissions,
    'unit-4': unit4DoneMissions,
    'unit-5': unit5DoneMissions,
    'unit-6': unit6DoneMissions,
    'unit-7': unit7DoneMissions,
  };

  const activeHotspot =
    UI_HOTSPOTS.find((h) => h.id === activeHotspotId) || UI_HOTSPOTS[0];
  const ActiveHotspotIcon = activeHotspot.icon;

  return (
    <div className="space-y-8" data-testid="home-view">
      {/* Hero Banner & Progress Overview */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1A73E8]/20 bg-white p-6 shadow-paper sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#E8F0FE]/70 blur-2xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-semibold text-[#1A73E8]">
              <Sparkles className="h-3.5 w-3.5" />
              สื่อการสอนแบบลงมือปฏิบัติจริง • ระดับประกาศนียบัตรวิชาชีพ (ปวช.)
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              การใช้งาน Google Docs สำหรับผู้เริ่มต้น
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#5F6368]">
              เรียนรู้ตั้งแต่การเปิดใช้งานบนคลาวด์ รู้จักส่วนประกอบหน้าจอ ไปจนถึงฝึกปฏิบัติบน{' '}
              <strong className="text-[#1A73E8]">หน้ากระดาษจำลอง (Interactive Sandbox)</strong>{' '}
              พร้อมภารกิจเก็บคะแนนที่บันทึกความคืบหน้าให้อัตโนมัติ
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectView('unit-1')}
                data-testid="home-cta-unit1"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1557B0]"
              >
                เริ่มเรียนหน่วยที่ 1
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectView('unit-2')}
                data-testid="home-cta-unit2"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1A73E8]/30 bg-[#E8F0FE]/60 px-5 py-2.5 text-sm font-semibold text-[#1A73E8] transition hover:bg-[#E8F0FE]"
              >
                ฝึกจัดรูปแบบหน่วยที่ 2
              </button>
            </div>
          </div>

          {/* Live Home Progress Card */}
          <div
            data-testid="home-progress-card"
            className="w-full shrink-0 rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-5 lg:w-[290px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#5F6368]">ความคืบหน้ารวม (ครบ 7 หน่วย)</span>
              <span
                data-testid="home-progress-percent"
                className="font-heading text-lg font-bold text-[#1A73E8]"
              >
                {phase1Percent}%
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#DADCE0]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1A73E8] to-emerald-500 transition-all duration-500"
                style={{ width: `${phase1Percent}%` }}
              />
            </div>
            <div className="mt-3 space-y-1 text-xs text-[#3C4043]">
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 1: จัดการงานเอกสาร</span>
                <span className="font-semibold text-[#1A73E8]">{unit1DoneMissions}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 2: จัดรูปแบบข้อความ</span>
                <span className="font-semibold text-[#1A73E8]">{unit2DoneMissions}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 3: จัดการย่อหน้า</span>
                <span className="font-semibold text-[#1A73E8]">{unit3DoneMissions}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 4: แทรกวัตถุและตาราง</span>
                <span className="font-semibold text-[#1A73E8]">{unit4DoneMissions}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 5: จัดรูปแบบเอกสาร</span>
                <span className="font-semibold text-[#1A73E8]">{unit5DoneMissions}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 6: พิมพ์เอกสาร</span>
                <span className="font-semibold text-[#1A73E8]">{unit6DoneMissions}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>หน่วยที่ 7: ตรวจทานเอกสาร</span>
                <span className="font-semibold text-[#1A73E8]">{unit7DoneMissions}/3</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Getting Started via Google Drive & Templates */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card sm:p-7">
        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
            เริ่มต้นใช้งาน (Getting Started)
          </span>
          <h2 className="mt-1 text-xl font-bold text-[#202124]">
            ขั้นตอนการเข้าใช้งาน Google Docs และสร้างเอกสารใหม่
          </h2>
          <p className="mt-1 text-sm text-[#5F6368]">
            ไม่ต้องติดตั้งโปรแกรมลงเครื่อง เพียงมีบัญชี Google (Gmail) ก็เริ่มพิมพ์รายงานได้ทันทีผ่านเบราว์เซอร์
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
              <HardDrive className="h-5 w-5" />
            </div>
            <div className="text-xs font-bold text-[#1A73E8]">ขั้นตอนที่ 1</div>
            <h3 className="mt-0.5 text-base font-bold text-[#202124]">
              เข้าผ่าน Google Drive
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
              ไปที่ <span className="font-semibold text-[#202124]">drive.google.com</span> (หรือกดไอคอน 9 จุดมุมขวาบนแล้วเลือก{' '}
              <span className="rounded bg-white px-1.5 py-0.5 font-mono text-xs border border-[#DADCE0]">Drive</span>)
              แล้วคลิกปุ่ม{' '}
              <span className="rounded bg-[#E8F0FE] px-1.5 py-0.5 font-semibold text-[#1A73E8]">
                + New (ใหม่)
              </span>{' '}
              → <span className="font-semibold text-[#202124]">Google Docs</span>
            </p>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
              <FilePlus2 className="h-5 w-5" />
            </div>
            <div className="text-xs font-bold text-[#1A73E8]">ขั้นตอนที่ 2 (แบบหน้าว่าง)</div>
            <h3 className="mt-0.5 text-base font-bold text-[#202124]">
              สร้างจากหน้าว่าง (Blank document)
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
              เลือก <span className="font-semibold text-[#202124]">Blank document</span>{' '}
              เพื่อเปิดหน้ากระดาษสีขาวเปล่า เหมาะสำหรับเริ่มพิมพ์รายงาน ใบงาน หรือบันทึกการปฏิบัติงานที่ต้องการจัดรูปแบบเองทั้งหมด
            </p>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
              <LayoutTemplate className="h-5 w-5" />
            </div>
            <div className="text-xs font-bold text-[#1A73E8]">ขั้นตอนที่ 2 (แบบแม่แบบ)</div>
            <h3 className="mt-0.5 text-base font-bold text-[#202124]">
              สร้างจากแม่แบบ (Template Gallery)
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
              ไปที่ <span className="font-semibold text-[#202124]">docs.google.com</span> แล้วกด{' '}
              <span className="rounded bg-white px-1.5 py-0.5 font-mono text-xs border border-[#DADCE0]">
                Template gallery
              </span>{' '}
              เพื่อเลือกโครงสร้างสำเร็จรูป เช่น เรซูเม่สมัครฝึกงาน (Resume), รายงาน (Report) หรือจดหมายธุรกิจ
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Google Docs Anatomy Diagram */}
      <section
        data-testid="ui-anatomy-section"
        className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card sm:p-7"
      >
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
              Interactive UI Map
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#202124]">
              ส่วนประกอบหน้าจอ Google Docs
            </h2>
            <p className="mt-1 text-sm text-[#5F6368]">
              ลอง<strong className="text-[#1A73E8]">คลิกหรือเอาเมาส์ชี้</strong>ที่แต่ละส่วนของหน้าจอจำลองด้านล่างเพื่อดูคำอธิบายการใช้งานจริง
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-semibold text-[#1A73E8]">
            <MousePointerClick className="h-3.5 w-3.5" />
            แตะหรือชี้เพื่อสำรวจ 6 ส่วนสำคัญ
          </span>
        </div>

        {/* Quick Hotspot Pills (Great for mobile accessibility too) */}
        <div className="mb-4 flex flex-wrap gap-2">
          {UI_HOTSPOTS.map((spot, idx) => {
            const isSelected = activeHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveHotspotId(spot.id)}
                onMouseEnter={() => setActiveHotspotId(spot.id)}
                data-testid={`hotspot-pill-${spot.id}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-[#1A73E8] bg-[#1A73E8] text-white shadow-sm'
                    : 'border-[#DADCE0] bg-[#F8F9FA] text-[#3C4043] hover:border-[#1A73E8]/50 hover:bg-[#E8F0FE]/60'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                    isSelected ? 'bg-white text-[#1A73E8]' : 'bg-[#DADCE0] text-[#202124]'
                  }`}
                >
                  {idx + 1}
                </span>
                {spot.label.split(' (')[0]}
              </button>
            );
          })}
        </div>

        {/* Visual Interactive Google Docs Mockup */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-xl border border-[#DADCE0] bg-[#F9FBFD] shadow-inner">
            {/* Top Bar: Logo + Title + Menu Bar + Share Button */}
            <div className="flex items-center justify-between gap-2 border-b border-[#DADCE0] bg-white px-3 py-2.5">
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#1A73E8] text-white">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[#202124]">
                    รายงานโครงงาน_ปวช.docx
                  </div>
                  {/* Hotspot 1: Menu Bar */}
                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('menubar')}
                    onMouseEnter={() => setActiveHotspotId('menubar')}
                    data-testid="diagram-menubar"
                    className={`mt-0.5 flex flex-wrap items-center gap-2 rounded px-1.5 py-0.5 text-[11px] transition ${
                      activeHotspotId === 'menubar'
                        ? 'bg-[#E8F0FE] font-bold text-[#1A73E8] ring-2 ring-[#1A73E8]'
                        : 'text-[#5F6368] hover:bg-[#F1F3F4]'
                    }`}
                  >
                    <span>File</span>
                    <span>Edit</span>
                    <span>View</span>
                    <span>Insert</span>
                    <span>Format</span>
                    <span>Tools</span>
                    <span className="rounded-full bg-[#1A73E8] px-1.5 text-[10px] font-bold text-white">
                      1
                    </span>
                  </button>
                </div>
              </div>

              {/* Hotspot 6: Share Button */}
              <button
                type="button"
                onClick={() => setActiveHotspotId('share')}
                onMouseEnter={() => setActiveHotspotId('share')}
                data-testid="diagram-share"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeHotspotId === 'share'
                    ? 'bg-[#1A73E8] text-white ring-4 ring-[#1A73E8]/30'
                    : 'bg-[#C2E7FF] text-[#001D35] hover:bg-[#A8D8FF]'
                }`}
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
                <span className="rounded-full bg-white/90 px-1.5 text-[10px] font-bold text-[#1A73E8]">
                  6
                </span>
              </button>
            </div>

            {/* Hotspot 2: Toolbar */}
            <div className="px-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveHotspotId('toolbar')}
                onMouseEnter={() => setActiveHotspotId('toolbar')}
                data-testid="diagram-toolbar"
                className={`flex w-full items-center justify-between gap-2 overflow-x-auto rounded-full border px-3 py-1.5 text-[11px] transition ${
                  activeHotspotId === 'toolbar'
                    ? 'border-[#1A73E8] bg-[#E8F0FE] font-semibold text-[#1A73E8] ring-2 ring-[#1A73E8]'
                    : 'border-transparent bg-[#EDF2FA] text-[#444746] hover:border-[#1A73E8]/40'
                }`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span>↶ ↷</span>
                  <span>100% ▾</span>
                  <span>Normal text ▾</span>
                  <span>Google Sans ▾</span>
                  <span className="font-bold">B</span>
                  <span className="italic">I</span>
                  <span className="underline">U</span>
                  <span>A</span>
                  <span>• ≡ 1.</span>
                </span>
                <span className="shrink-0 rounded-full bg-[#1A73E8] px-1.5 text-[10px] font-bold text-white">
                  2
                </span>
              </button>
            </div>

            {/* Hotspot 4: Ruler */}
            <div className="px-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveHotspotId('ruler')}
                onMouseEnter={() => setActiveHotspotId('ruler')}
                data-testid="diagram-ruler"
                className={`flex w-full items-center justify-between rounded border px-3 py-1 font-mono text-[10px] transition ${
                  activeHotspotId === 'ruler'
                    ? 'border-[#1A73E8] bg-[#E8F0FE] font-bold text-[#1A73E8] ring-2 ring-[#1A73E8]'
                    : 'border-[#DADCE0] bg-white text-[#80868B] hover:border-[#1A73E8]/40'
                }`}
              >
                <span className="tracking-widest">1 · · · 2 · · · 3 · · · 4 · · · 5 · · · 6</span>
                <span className="rounded-full bg-[#1A73E8] px-1.5 font-sans text-[10px] font-bold text-white">
                  4
                </span>
              </button>
            </div>

            {/* Workspace Body: Outline + Paper */}
            <div className="grid grid-cols-[115px_1fr] gap-3 p-3 sm:grid-cols-[145px_1fr]">
              {/* Hotspot 3: Document Outline */}
              <button
                type="button"
                onClick={() => setActiveHotspotId('outline')}
                onMouseEnter={() => setActiveHotspotId('outline')}
                data-testid="diagram-outline"
                className={`flex flex-col items-start rounded-lg border p-2.5 text-left transition ${
                  activeHotspotId === 'outline'
                    ? 'border-[#1A73E8] bg-[#E8F0FE] ring-2 ring-[#1A73E8]'
                    : 'border-[#DADCE0] bg-white hover:border-[#1A73E8]/40'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[11px] font-bold text-[#202124]">Outline</span>
                  <span className="rounded-full bg-[#1A73E8] px-1.5 text-[10px] font-bold text-white">
                    3
                  </span>
                </div>
                <div className="mt-2 space-y-1.5 text-[10px] text-[#5F6368]">
                  <div className="font-semibold text-[#1A73E8]">บทที่ 1 บทนำ</div>
                  <div className="pl-2">1.1 วัตถุประสงค์</div>
                  <div className="pl-2">1.2 ขอบเขตงาน</div>
                  <div>บทที่ 2 วิธีทำ</div>
                </div>
              </button>

              {/* Hotspot 5: Paper Canvas */}
              <button
                type="button"
                onClick={() => setActiveHotspotId('paper')}
                onMouseEnter={() => setActiveHotspotId('paper')}
                data-testid="diagram-paper"
                className={`min-h-[160px] rounded border bg-white p-4 text-left shadow-paper transition ${
                  activeHotspotId === 'paper'
                    ? 'border-[#1A73E8] ring-2 ring-[#1A73E8]'
                    : 'border-[#DADCE0] hover:border-[#1A73E8]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-heading text-sm font-bold text-[#202124]">
                    บทที่ 1 บทนำ
                  </div>
                  <span className="rounded-full bg-[#1A73E8] px-1.5 text-[10px] font-bold text-white">
                    5
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-2 w-full rounded bg-[#E8EAED]" />
                  <div className="h-2 w-11/12 rounded bg-[#E8EAED]" />
                  <div className="h-2 w-4/5 rounded bg-[#E8EAED]" />
                </div>
                <div className="mt-4 text-[11px] text-[#5F6368]">
                  พื้นที่กระดาษสีขาวจำลอง A4 สำหรับพิมพ์และจัดหน้าเอกสาร
                </div>
              </button>
            </div>
          </div>

          {/* Active Hotspot Explanation Card */}
          <div
            data-testid="hotspot-detail-card"
            className="flex flex-col justify-between rounded-xl border border-[#1A73E8]/30 bg-gradient-to-b from-[#E8F0FE]/70 to-white p-5"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A73E8] text-white">
                  <ActiveHotspotIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#202124]">{activeHotspot.label}</h3>
                  <p className="text-xs font-medium text-[#1A73E8]">{activeHotspot.english}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#3C4043]">{activeHotspot.desc}</p>
            </div>

            <div className="mt-4 rounded-lg border border-[#1A73E8]/20 bg-white p-3 text-xs leading-relaxed text-[#1557B0]">
              <strong>💡 เคล็ดลับสำหรับมือใหม่:</strong> {activeHotspot.tip}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Comparison Google Docs vs Traditional Word Processor */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card sm:p-7">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
          ทำไมต้องใช้ Google Docs?
        </span>
        <h2 className="mt-1 text-xl font-bold text-[#202124]">
          เปรียบเทียบ Google Docs กับโปรแกรมพิมพ์เอกสารแบบเดิม (ออฟไลน์)
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#DADCE0] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
              <Cloud className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-[#202124]">บันทึกอัตโนมัติบนคลาวด์</h3>
            <p className="mt-1 text-xs font-semibold text-[#1A73E8]">Auto-save to Google Drive</p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-900">
                <strong>Google Docs:</strong> บันทึกทุกตัวอักษรอัตโนมัติ ไฟดับหรือคอมค้างงานก็ไม่หาย เปิดทำต่อจากมือถือได้ทันที
              </div>
              <div className="rounded-lg bg-[#F8F9FA] p-2.5 text-[#5F6368]">
                <strong>แบบเดิม:</strong> ต้องคอยกด Ctrl+S เอง และต้องพกแฟลชไดรฟ์ไปเปิดเครื่องอื่น
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
              <History className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-[#202124]">ย้อนดูประวัติเวอร์ชันได้</h3>
            <p className="mt-1 text-xs font-semibold text-[#1A73E8]">File &gt; Version history</p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-900">
                <strong>Google Docs:</strong> เก็บประวัติการแก้ย้อนหลังพร้อมระบุชื่อคนแก้และเวลา กู้คืนเวอร์ชันเก่าได้ตลอด
              </div>
              <div className="rounded-lg bg-[#F8F9FA] p-2.5 text-[#5F6368]">
                <strong>แบบเดิม:</strong> ต้องเซฟแยกหลายไฟล์ เช่น รายงาน_v1, รายงาน_แก้แล้ว_final_จริง
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-[#202124]">ทำงานร่วมกันแบบเรียลไทม์</h3>
            <p className="mt-1 text-xs font-semibold text-[#1A73E8]">Real-time Collaboration</p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-900">
                <strong>Google Docs:</strong> เพื่อนทั้งกลุ่มพิมพ์ช่วยกันในไฟล์เดียวพร้อมกัน เห็นเคอร์เซอร์กันสดๆ และครูคอมเมนต์ตรวจได้ทันที
              </div>
              <div className="rounded-lg bg-[#F8F9FA] p-2.5 text-[#5F6368]">
                <strong>แบบเดิม:</strong> ต้องส่งไฟล์ไปมาทีละคน แล้วมานั่งรวมไฟล์ใหม่จนหน้าเพี้ยน
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 7-Unit Curriculum Map */}
      <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card sm:p-7">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
              Course Roadmap
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#202124]">
              แผนผังบทเรียนทั้งหมด 7 หน่วย
            </h2>
          </div>
          <span className="text-xs font-semibold text-emerald-700">
            เปิดเรียนครบทั้ง 7 หน่วย + แบบทดสอบหลังเรียน (15 ข้อ) แล้ว!
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CURRICULUM_UNITS.map((unit) => {
            const isAvailable = unit.status === 'available';
            const isDone = progress.completedUnits.includes(unit.id);
            const missionDoneCount = missionCountByUnit[unit.id] || 0;

            return (
              <div
                key={unit.id}
                data-testid={`roadmap-card-${unit.id}`}
                className={`flex flex-col justify-between rounded-xl border p-5 transition ${
                  isAvailable
                    ? isDone
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-[#1A73E8]/30 bg-white hover:border-[#1A73E8] hover:shadow-md'
                    : 'border-dashed border-[#DADCE0] bg-[#F8F9FA]/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isAvailable
                          ? isDone
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-[#E8F0FE] text-[#1A73E8]'
                          : 'bg-[#E8EAED] text-[#5F6368]'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="h-3.5 w-3.5" />}
                      หน่วยที่ {unit.number}
                    </span>
                    {isAvailable ? (
                      <span className="text-xs font-semibold text-[#5F6368]">
                        ภารกิจ {missionDoneCount}/{unit.missionCount}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                        <Lock className="h-3 w-3" />
                        เฟสถัดไป
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#202124]">
                    {unit.title}{' '}
                    <span className="text-xs font-medium text-[#5F6368]">
                      ({unit.englishTitle})
                    </span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
                    {unit.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DADCE0]/60">
                  {isAvailable ? (
                    <button
                      type="button"
                      onClick={() => onSelectView(unit.id)}
                      data-testid={`roadmap-btn-${unit.id}`}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                        isDone
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
                      }`}
                    >
                      {isDone ? 'ทบทวนบทเรียน (ผ่านแล้ว ✓)' : `เข้าเรียนหน่วยที่ ${unit.number}`}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onUpcomingClick?.(unit)}
                      data-testid={`roadmap-btn-${unit.id}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DADCE0] bg-white px-4 py-2 text-xs font-semibold text-[#80868B] hover:bg-[#F1F3F4]"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      กำลังพัฒนาในเฟสถัดไป
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
