/**
 * Google Apps Script Backend สำหรับบันทึกผลการเรียนและคะแนน Post-Test
 * รายวิชา: การใช้งาน Google Docs สำหรับผู้เริ่มต้น (ระดับ ปวช.)
 *
 * ชื่อชีตปลายทาง: "ผลการเรียน_GoogleDocs" (สร้างให้อัตโนมัติพร้อมหัวตาราง)
 * คู่มือการติดตั้ง: อ่านรายละเอียดเพิ่มเติมในไฟล์ SETUP_GOOGLE_DOCS_TRACKER.md
 */

var SHEET_NAME = 'ผลการเรียน_GoogleDocs';

var HEADERS = [
  'วัน-เวลาที่ส่ง (Timestamp)',
  'รหัสนักศึกษา (Student ID)',
  'ชื่อ-นามสกุล (Full Name)',
  'ระดับชั้น / กลุ่มเรียน (Class Level)',
  'สาขาวิชา (Major)',
  'หน่วยที่เรียนจบ (Completed Units)',
  'คะแนน Post-Test (เต็ม 15)',
  'ร้อยละ (%)',
  'เวลาเริ่มลงทะเบียน (Registered At)',
];

/**
 * รับข้อมูลแบบ POST (JSON) จากเว็บแอปสื่อการสอน
 */
function doPost(e) {
  try {
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // สร้างชีตใหม่พร้อมหัวตารางอัตโนมัติ หากยังไม่มีชีตชื่อ "ผลการเรียน_GoogleDocs"
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#1A73E8');
      headerRange.setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
    }

    var completedUnitsText = Array.isArray(data.completedUnits)
      ? data.completedUnits.join(', ')
      : String(data.completedUnits || '-');

    var row = [
      data.timestamp || new Date().toISOString(),
      "'" + String(data.studentId || ''), // ใส่ ' นำหน้าเพื่อป้องกันเลข 0 ด้านหน้าหาย
      data.fullName || data.displayName || '',
      data.classLevel || '',
      data.major || '',
      completedUnitsText,
      Number(data.postTestScore || 0),
      Number(data.percentage || 0),
      data.registeredAt || '',
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'success',
        message: 'บันทึกผลการเรียนลงชีต "' + SHEET_NAME + '" เรียบร้อยแล้ว',
        rowNumber: sheet.getLastRow(),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'error',
        message: err && err.message ? err.message : String(err),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * ตรวจสอบสถานะการเชื่อมต่อผ่านการเปิดลิงก์ Web App โดยตรง (GET)
 */
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: 'ready',
      sheetName: SHEET_NAME,
      message: 'Google Docs Learning Tracker API พร้อมรับข้อมูลแล้ว',
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
