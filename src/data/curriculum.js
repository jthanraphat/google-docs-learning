/**
 * Complete 7-Unit Curriculum Plan for Google Docs (Vocational / ปวช. Beginners)
 * All 7 Units are now active with Interactive Sandboxes + 15-Question Post-Test.
 */

export const CURRICULUM_UNITS = [
  {
    id: 'unit-1',
    number: 1,
    title: 'จัดการงานเอกสาร',
    englishTitle: 'Manage Document',
    description:
      'ตั้งชื่อไฟล์ ย้ายโฟลเดอร์ ดาวน์โหลด ปรับมุมมอง Zoom ค้นหาและแทนที่ (Ctrl+H) คัดลอก-วาง และ Undo/Redo',
    topics: [
      '1.1 การบริหารจัดการเอกสาร',
      '1.2 การตั้งค่ามุมมอง',
      '1.3 ค้นหาและแทนที่',
      '1.4 ย้าย คัดลอก วาง',
      '1.5 Undo / Redo',
    ],
    status: 'available',
    missionCount: 3,
  },
  {
    id: 'unit-2',
    number: 2,
    title: 'จัดรูปแบบข้อความ',
    englishTitle: 'Format Text in Document',
    description:
      'ปรับฟอนต์ ขนาด ตัวหนา-เอียง-ขีดเส้นใต้ สีตัวอักษร สีไฮไลต์ การใช้ Styles และรายการแบบจุด/ตัวเลข',
    topics: [
      '2.1 ปรับแต่งตัวอักษร',
      '2.2 การใช้ Styles',
      '2.3 สัญลักษณ์แสดงหัวข้อย่อย',
    ],
    status: 'available',
    missionCount: 3,
  },
  {
    id: 'unit-3',
    number: 3,
    title: 'จัดการกับย่อหน้าในเอกสาร',
    englishTitle: 'Format Paragraph',
    description:
      'การจัดตำแหน่งย่อหน้า (Align/Justify) ระยะห่างบรรทัด การคุมโทนทั้งเอกสารด้วย Styles & Theme และการแบ่งหน้า/คอลัมน์',
    topics: [
      '3.1 Alignment & Line Spacing',
      '3.2 Styles & Default Formatting',
      '3.3 Page Break & Columns',
    ],
    status: 'available',
    missionCount: 3,
  },
  {
    id: 'unit-4',
    number: 4,
    title: 'แทรกวัตถุลงบนงานเอกสาร',
    englishTitle: 'Insert Object to Document',
    description:
      'แทรกรูปภาพ/รูปวาด ปรับขนาดและการตัดข้อความ (Text wrapping) แทรกตาราง ผสานเซลล์ และเติมสีพื้นหลังหัวตาราง',
    topics: [
      '4.1 Insert Image / Drawing',
      '4.2 Resize & Text Wrapping',
      '4.3 Insert Table',
      '4.4 Table Properties & Merge',
    ],
    status: 'available',
    missionCount: 3,
  },
  {
    id: 'unit-5',
    number: 5,
    title: 'จัดรูปแบบเอกสาร',
    englishTitle: 'Format Document',
    description:
      'ตั้งค่าหน้ากระดาษ Page setup (แนวตั้ง/แนวนอน, A4, Margins) การจัดสมดุลหน้า และหัว-ท้ายกระดาษพร้อมเลขหน้า',
    topics: [
      '5.1 Page Setup & Margins',
      '5.2 Page Balance & Layout',
      '5.3 Header, Footer & Page Numbers',
    ],
    status: 'available',
    missionCount: 3,
  },
  {
    id: 'unit-6',
    number: 6,
    title: 'พิมพ์เอกสาร',
    englishTitle: 'Printing Document',
    description:
      'ตั้งค่าการพิมพ์ เลือกเครื่องพิมพ์ เลือกช่วงหน้า (All/Custom) จำนวนสำเนา ตรวจสอบ Print Preview และบันทึกเป็น PDF',
    topics: [
      '6.1 Print Settings',
      '6.2 Print Preview',
      '6.3 Print & Download as PDF',
    ],
    status: 'available',
    missionCount: 3,
  },
  {
    id: 'unit-7',
    number: 7,
    title: 'ตรวจทานงานเอกสาร',
    englishTitle: 'Review Document',
    description:
      'ตรวจสอบคำสะกดและไวยากรณ์ (Spelling & grammar) ดูสถิติจำนวนคำ (Word count) และจำกัดสิทธิ์การแก้ไข (Viewer / Lock file)',
    topics: [
      '7.1 Spelling & Grammar Check',
      '7.2 Word Count (Ctrl+Shift+C)',
      '7.3 Share Permissions & Lock File',
    ],
    status: 'available',
    missionCount: 3,
  },
];

export const ACTIVE_UNIT_IDS = CURRICULUM_UNITS.filter(
  (u) => u.status === 'available'
).map((u) => u.id);
