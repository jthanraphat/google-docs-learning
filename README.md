# การใช้งาน Google Docs สำหรับผู้เริ่มต้น (ระดับ ปวช.)

เว็บแอปพลิเคชันสื่อการสอนแบบโต้ตอบ (Interactive EdTech Web App) สำหรับนักศึกษาระดับประกาศนียบัตรวิชาชีพ (ปวช.) พัฒนาด้วย **React (Vite)**, **Tailwind CSS** และ **Lucide Icons**

## คุณสมบัติหลัก
- **ระบบลงทะเบียนผู้เรียนก่อนเริ่มเรียน (Student Onboarding & Profile System):**
  - หน้าต่างลงทะเบียนบังคับพร้อม Validation 5 ส่วน (รหัสนักศึกษา 8–12 หลัก, คำนำหน้า, ชื่อ-นามสกุล, ระดับชั้น/กลุ่มเรียน, สาขาวิชาพร้อมตัวเลือก "อื่นๆ")
  - บัตรโปรไฟล์บน Sidebar พร้อมปุ่ม **แก้ไขข้อมูล** (ไม่ล้างความคืบหน้า) และ **เปลี่ยนผู้เรียน (ล้างข้อมูล)** พร้อม Confirm Dialog สำหรับคอมพิวเตอร์ห้องเรียนที่ใช้ร่วมกัน
- **เนื้อหาครบทั้ง 7 หน่วย พร้อม Interactive Sandbox ใช้งานได้จริง:**
  1. **หน้าแรก & ปูพื้นฐาน:** ขั้นตอนเข้าใช้งานผ่าน Google Drive, แผนภาพส่วนประกอบหน้าจอแบบโต้ตอบได้ 6 จุด และตารางเปรียบเทียบจุดเด่น Google Docs
  2. **หน่วยที่ 1:** จัดการงานเอกสาร (`Manage Document`) — ตั้งชื่อไฟล์, Find and replace (`Ctrl+H`), Zoom, Undo/Redo
  3. **หน่วยที่ 2:** จัดรูปแบบข้อความ (`Format Text`) — Font, Size, Bold/Italic/Underline, สีตัวอักษร, ไฮไลต์, Styles (`Heading 1`), Bulleted/Numbered list
  4. **หน่วยที่ 3:** จัดการกับย่อหน้า (`Format Paragraph`) — Alignment/Justify, Line spacing, ชุดสไตล์คุมโทน, Columns และ Page break
  5. **หน่วยที่ 4:** แทรกวัตถุลงบนเอกสาร (`Insert Object`) — แทรกรูปภาพ, Text wrapping (`Wrap text`), ตาราง `3×3`, Merge cells และสีพื้นหลังหัวตาราง
  6. **หน่วยที่ 5:** จัดรูปแบบเอกสาร (`Format Document`) — หน้าต่าง `Page setup` (Portrait/Landscape, A4, Margins), ดับเบิลคลิกแก้ไข Header/Footer และแทรกเลขหน้า
  7. **หน่วยที่ 6:** พิมพ์เอกสาร (`Printing Document`) — จำลอง `Print Preview`, เลือกพิมพ์ช่วงหน้า `1-2`, เปิด/ปิด Header & Footer และบันทึกเป็น PDF
  8. **หน่วยที่ 7:** ตรวจทานงานเอกสาร (`Review Document`) — แก้คำสะกดผิดขีดเส้นแดง, `Word count (Ctrl+Shift+C)`, ตั้งค่าสิทธิ์ `Share (Viewer)` และล็อกไฟล์
- **แบบทดสอบหลังเรียน (Post-Test 15 ข้อ) และส่งผลการเรียนเข้า Google Sheets:**
  - ข้อสอบปรนัย 4 ตัวเลือก 15 ข้อครอบคลุมทั้ง 7 หน่วย พร้อมตรวจคะแนน เฉลย และคำอธิบายเหตุผลทุกข้อ
  - ส่งผลการเรียนเข้า Google Sheets (`ผลการเรียน_GoogleDocs`) ผ่าน Google Apps Script (`google-apps-script/Code.gs`)

## การติดตั้งและรันในเครื่อง
```bash
npm install
npm run dev
```
เปิดเบราว์เซอร์ที่ `http://127.0.0.1:5173/`

## การตั้งค่า Google Sheets สำหรับครูผู้สอน
อ่านขั้นตอนการ Deploy ไฟล์ `google-apps-script/Code.gs` และนำ Web App URL มาตั้งค่าใน `src/config.js` ได้ที่ไฟล์ [`SETUP_GOOGLE_DOCS_TRACKER.md`](./SETUP_GOOGLE_DOCS_TRACKER.md)
