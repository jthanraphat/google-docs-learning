/**
 * การตั้งค่าระบบส่งผลการเรียนเข้า Google Sheets
 *
 * วิธีตั้งค่าสำหรับครูผู้สอน:
 * 1. Deploy ไฟล์ google-apps-script/Code.gs เป็น Web App ตามคู่มือ SETUP_GOOGLE_DOCS_TRACKER.md
 * 2. นำ Web App URL ที่ได้ (ลงท้ายด้วย /exec) มาวางแทนค่าว่างด้านล่าง
 *    ตัวอย่าง: 'https://script.google.com/macros/s/AKfycbx.../exec'
 * 3. หากปล่อยเป็นค่าว่าง ('') ระบบจะทำงานใน "โหมดทดสอบ (Demo Mode)" อัตโนมัติ
 */

export const GOOGLE_SHEETS_WEB_APP_URL = '';

export const SHEET_NAME = 'ผลการเรียน_GoogleDocs';

export const COURSE_TITLE = 'การใช้งาน Google Docs สำหรับผู้เริ่มต้น (ระดับ ปวช.)';
