import React, { useState } from 'react';
import {
  BadgeCheck,
  Send,
  Copy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Pencil,
  BookOpenCheck,
} from 'lucide-react';
import {
  formatDisplayName,
  formatThaiDateTime,
  savePostTestResult,
  clearPostTestResult,
} from '../utils/storage.js';
import { GOOGLE_SHEETS_WEB_APP_URL, SHEET_NAME } from '../config.js';

export const POST_TEST_QUESTIONS = [
  // Unit 1 (2 questions)
  {
    id: 'q1',
    unit: 'หน่วยที่ 1',
    question:
      '1. หากพิมพ์คำผิดซ้ำกันหลายตำแหน่งในรายงาน Google Docs ควรใช้คำสั่งและคีย์ลัดใดเพื่อแก้ไขทั้งหมดในครั้งเดียว?',
    options: [
      'View > Zoom (Ctrl + P)',
      'Edit > Find and replace (Ctrl + H) แล้วกด Replace all',
      'Insert > Break > Page break (Ctrl + Enter)',
      'Tools > Word count (Ctrl + Shift + C)',
    ],
    answerIndex: 1,
    explanation:
      'คำสั่ง Find and replace (Ctrl + H) ช่วยค้นหาคำที่พิมพ์ผิดทั้งเอกสารและกด Replace all เพื่อแทนที่ทุกจุดพร้อมกันอย่างแม่นยำ',
  },
  {
    id: 'q2',
    unit: 'หน่วยที่ 1',
    question:
      '2. เมื่อเผลอลบย่อหน้าสำคัญโดยไม่ได้ตั้งใจ ข้อใดคือคำสั่งย้อนกลับการแก้ไขล่าสุดทันที?',
    options: [
      'Cut (Ctrl + X)',
      'Copy (Ctrl + C)',
      'Undo (Ctrl + Z)',
      'Paste (Ctrl + V)',
    ],
    answerIndex: 2,
    explanation:
      'ปุ่ม Undo (หรือคีย์ลัด Ctrl + Z) ใช้ยกเลิกการกระทำล่าสุดและย้อนกลับเนื้อหาเดิมได้ทันที',
  },
  // Unit 2 (2 questions)
  {
    id: 'q3',
    unit: 'หน่วยที่ 2',
    question:
      '3. หากต้องการให้หัวข้อบทในรายงานปรากฏในแถบโครงร่างเอกสาร (Document Outline) ด้านซ้ายอัตโนมัติ ควรจัดรูปแบบอย่างไร?',
    options: [
      'กำหนด Styles เป็น Heading 1 หรือ Heading 2',
      'เปลี่ยนสีข้อความเป็นสีแดงอย่างเดียว',
      'ขีดเส้นใต้ข้อความทุกบรรทัด',
      'ปรับ Zoom เป็น 150%',
    ],
    answerIndex: 0,
    explanation:
      'การใช้ Styles (Heading 1, Heading 2) ทำให้ Google Docs รู้จักโครงสร้างหัวข้อ สามารถสร้าง Document Outline และสารบัญอัตโนมัติได้',
  },
  {
    id: 'q4',
    unit: 'หน่วยที่ 2',
    question:
      '4. รายการขั้นตอนความปลอดภัยในการเปิดเครื่องจักรที่ต้องทำเรียงตามลำดับ 1, 2, 3 เหมาะกับการใช้เครื่องมือใด?',
    options: [
      'Highlight color',
      'Bulleted list (รายการแบบจุด)',
      'Numbered list (รายการแบบตัวเลข)',
      'Italic (ตัวเอียง)',
    ],
    answerIndex: 2,
    explanation:
      'Numbered list (รายการแบบตัวเลข) เหมาะกับขั้นตอนการปฏิบัติงานที่ต้องทำตามลำดับก่อน-หลังอย่างเคร่งครัด',
  },
  // Unit 3 (2 questions)
  {
    id: 'q5',
    unit: 'หน่วยที่ 3',
    question:
      '5. การจัดตำแหน่งย่อหน้าแบบใดที่ช่วยให้ขอบซ้ายและขอบขวาของข้อความรายงานเสมอกันเรียบร้อยทั้งสองด้าน?',
    options: [
      'Align Left (ชิดซ้าย)',
      'Align Center (กึ่งกลาง)',
      'Align Right (ชิดขวา)',
      'Justify (เต็มแนว)',
    ],
    answerIndex: 3,
    explanation:
      'การจัดแนวแบบ Justify (เต็มแนว) จะกระจายช่องไฟให้ขอบซ้ายและขอบขวาตรงเสมอกัน เหมาะกับเนื้อหารายงานทางการ',
  },
  {
    id: 'q6',
    unit: 'หน่วยที่ 3',
    question:
      '6. หากต้องการยกหัวข้อ "บทที่ 2" ขึ้นไปเริ่มที่บรรทัดแรกของหน้ากระดาษใหม่อย่างถูกวิธีโดยไม่เลื่อนเพี้ยน ควรทำอย่างไร?',
    options: [
      'กดปุ่ม Enter รัวๆ จนกว่าจะตกไปหน้าใหม่',
      'ใช้คำสั่ง Insert > Break > Page break (Ctrl + Enter)',
      'เพิ่มขนาดฟอนต์ให้ใหญ่จนล้นหน้ากระดาษ',
      'เว้นวรรคด้วย Spacebar หลายๆ ครั้ง',
    ],
    answerIndex: 1,
    explanation:
      'Page break (Ctrl + Enter) จะตัดขึ้นหน้าใหม่อย่างถาวร แม้จะเพิ่มหรือลบข้อความในหน้าแรก หัวข้อบทที่ 2 ก็จะยังคงอยู่ต้นหน้าใหม่เสมอ',
  },
  // Unit 4 (2 questions)
  {
    id: 'q7',
    unit: 'หน่วยที่ 4',
    question:
      '7. เมื่อแทรกรูปภาพประกอบลงในรายงานแล้วต้องการให้ข้อความไหลโอบล้อมด้านข้างของภาพอย่างสวยงาม ควรเลือก Text wrapping แบบใด?',
    options: ['In line', 'Wrap text', 'Break text', 'Zoom 125%'],
    answerIndex: 1,
    explanation:
      'Wrap text (ตัดข้อความล้อมรอบ) ช่วยให้ตัวอักษรจัดเรียงโอบล้อมรอบรูปภาพ ประหยัดพื้นที่และจัดหน้าได้สมดุล',
  },
  {
    id: 'q8',
    unit: 'หน่วยที่ 4',
    question:
      '8. หากต้องการรวมช่องเซลล์หลายช่องในแถวบนสุดของตารางให้กลายเป็นหัวตารางใหญ่ช่องเดียว ต้องใช้คำสั่งใด?',
    options: [
      'Delete row',
      'Merge cells (ผสานเซลล์)',
      'Line spacing',
      'Print layout',
    ],
    answerIndex: 1,
    explanation:
      'คำสั่ง Merge cells ใช้ผสานหลายเซลล์ที่เลือกไว้ให้รวมเป็นเซลล์เดียว เหมาะสำหรับทำหัวตารางหลัก',
  },
  // Unit 5 (2 questions)
  {
    id: 'q9',
    unit: 'หน่วยที่ 5',
    question:
      '9. หากต้องการเปลี่ยนแนวกระดาษจากแนวตั้ง (Portrait) เป็นแนวนอน (Landscape) หรือปรับระยะขอบ (Margins) ต้องเข้าไปที่เมนูใด?',
    options: [
      'File > Page setup',
      'Tools > Spelling and grammar',
      'Edit > Find and replace',
      'Insert > Image',
    ],
    answerIndex: 0,
    explanation:
      'เมนู File > Page setup เป็นจุดตั้งค่าการวางแนวกระดาษ (Portrait/Landscape), ขนาดกระดาษ (A4) และระยะขอบ (Margins)',
  },
  {
    id: 'q10',
    unit: 'หน่วยที่ 5',
    question:
      '10. วิธีที่รวดเร็วที่สุดในการเปิดพื้นที่พิมพ์หัวกระดาษ (Header) หรือท้ายกระดาษ (Footer) บนหน้าจอ Google Docs คือข้อใด?',
    options: [
      'กดปุ่ม Share มุมขวาบน',
      'ดับเบิลคลิกบริเวณขอบบนสุดหรือขอบล่างสุดของหน้ากระดาษ',
      'กดคีย์ลัด Ctrl + H',
      'เปลี่ยนฟอนต์เป็นตัวหนา',
    ],
    answerIndex: 1,
    explanation:
      'สามารถดับเบิลคลิกที่ขอบบนสุดของหน้ากระดาษเพื่อแก้ไข Header หรือขอบล่างสุดเพื่อแก้ไข Footer และแทรกเลขหน้า (Page numbers) ได้ทันที',
  },
  // Unit 6 (2 questions)
  {
    id: 'q11',
    unit: 'หน่วยที่ 6',
    question:
      '11. เอกสารมีทั้งหมด 5 หน้า แต่ต้องการสั่งพิมพ์เฉพาะหน้าที่ 1 ถึง 2 เพื่อประหยัดกระดาษ ในหน้าต่าง Print ต้องตั้งค่า Pages อย่างไร?',
    options: [
      'เลือก All แล้วตั้ง Copies เป็น 2',
      'เลือก Custom แล้วพิมพ์ 1-2',
      'ปิดเครื่องพิมพ์แล้วเปิดใหม่',
      'เลือกโหมดสีเป็น Black and white',
    ],
    answerIndex: 1,
    explanation:
      'ในช่อง Pages ให้เปลี่ยนจาก All เป็น Custom แล้วพิมพ์ช่วงหน้า "1-2" จะพิมพ์เฉพาะหน้าที่ 1 และ 2 ตามต้องการ',
  },
  {
    id: 'q12',
    unit: 'หน่วยที่ 6',
    question:
      '12. หากต้องการส่งไฟล์รายงานให้ครูเปิดอ่านบนคอมพิวเตอร์เครื่องอื่นโดยไม่ให้ฟอนต์และการจัดหน้าเพี้ยน ควรส่งออกเป็นไฟล์ชนิดใด?',
    options: [
      'Plain Text (.txt)',
      'PDF Document (.pdf)',
      'Web Page (.html)',
      'Rich Text (.rtf)',
    ],
    answerIndex: 1,
    explanation:
      'การดาวน์โหลดหรือ Save as PDF จะล็อกฟอนต์ ระยะขอบ และการจัดหน้าให้เหมือนต้นฉบับ 100% ทุกอุปกรณ์',
  },
  // Unit 7 (3 questions)
  {
    id: 'q13',
    unit: 'หน่วยที่ 7',
    question:
      '13. เส้นหยักสีแดงที่ปรากฏใต้คำในเอกสาร Google Docs หมายความว่าอย่างไร?',
    options: [
      'ข้อความนั้นถูกตั้งเป็นหัวเรื่อง Heading 1',
      'คำนั้นอาจสะกดผิด สามารถคลิกเพื่อดูคำแนะนำและแก้ไขได้',
      'เอกสารยังไม่ได้บันทึก',
      'ข้อความนั้นถูกล็อกไม่ให้ลบ',
    ],
    answerIndex: 1,
    explanation:
      'เส้นหยักสีแดงคือการแจ้งเตือนจากระบบ Spelling and grammar check ว่าคำนั้นอาจสะกดผิด สามารถคลิกเลือกคำที่ถูกต้องเพื่อแก้ได้ทันที',
  },
  {
    id: 'q14',
    unit: 'หน่วยที่ 7',
    question:
      '14. คีย์ลัดใดใช้เปิดหน้าต่าง Word count เพื่อตรวจสอบจำนวนหน้า จำนวนคำ และจำนวนตัวอักษรในเอกสาร?',
    options: [
      'Ctrl + Shift + C',
      'Ctrl + Z',
      'Ctrl + B',
      'Ctrl + P',
    ],
    answerIndex: 0,
    explanation:
      'เมนู Tools > Word count หรือคีย์ลัด Ctrl + Shift + C ใช้ตรวจสอบสถิติจำนวนหน้า คำ และตัวอักษรในเอกสารได้อย่างรวดเร็ว',
  },
  {
    id: 'q15',
    unit: 'หน่วยที่ 7',
    question:
      '15. เมื่อต้องการแชร์ลิงก์รายงานฉบับสมบูรณ์ให้ผู้อื่นเปิดอ่านได้อย่างเดียว โดยป้องกันไม่ให้เข้ามาแก้ไขหรือลบเนื้อหา ต้องตั้งค่าสิทธิ์เป็นระดับใด?',
    options: [
      'Editor (เอดิเตอร์)',
      'Viewer (ผู้มีสิทธิ์อ่านเท่านั้น)',
      'Owner (เจ้าของ)',
      'Print layout',
    ],
    answerIndex: 1,
    explanation:
      'สิทธิ์ Viewer อนุญาตให้ผู้รับลิงก์เปิดอ่านและดาวน์โหลดได้เท่านั้น ไม่สามารถแก้ไขเนื้อหาในไฟล์ต้นฉบับของคุณได้',
  },
];

function buildSubmissionPayload({
  profile,
  completedUnits,
  score,
  totalQuestions,
  submittedAt,
}) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const fullClass = profile
    ? `${profile.classLevel} ${profile.studyGroup}`.trim()
    : '';

  return {
    timestamp: submittedAt,
    studentId: profile?.studentId || '',
    prefix: profile?.prefix || '',
    fullName: formatDisplayName(profile),
    classLevel: fullClass,
    major: profile?.major || '',
    completedUnits: completedUnits || [],
    postTestScore: score,
    totalQuestions,
    percentage,
    registeredAt: profile?.registeredAt || '',
    submittedAt,
  };
}

export default function PostTestView({
  profile,
  completedUnits = [],
  existingResult,
  onSubmitted,
  onResetResult,
  onEditProfile,
  onNotify,
}) {
  const [answers, setAnswers] = useState(() => existingResult?.answers || {});
  const [showUnansweredAlert, setShowUnansweredAlert] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendReceipt, setSendReceipt] = useState(null);

  const answeredCount = Object.keys(answers).length;

  const handleSubmitQuiz = (e) => {
    e.preventDefault();
    const allAnswered = POST_TEST_QUESTIONS.every(
      (q) => answers[q.id] !== undefined
    );
    if (!allAnswered) {
      setShowUnansweredAlert(true);
      onNotify?.(
        `กรุณาตอบคำถามให้ครบทั้ง ${POST_TEST_QUESTIONS.length} ข้อ (ตอบแล้ว ${answeredCount}/${POST_TEST_QUESTIONS.length})`,
        'info'
      );
      return;
    }
    setShowUnansweredAlert(false);

    let score = 0;
    for (const q of POST_TEST_QUESTIONS) {
      if (answers[q.id] === q.answerIndex) score += 1;
    }

    const submittedAt = new Date().toISOString();
    const record = {
      answers,
      score,
      totalQuestions: POST_TEST_QUESTIONS.length,
      submittedAt,
    };

    savePostTestResult(record);
    setSendReceipt(null);
    onSubmitted?.(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const latestPayload = existingResult
    ? buildSubmissionPayload({
        profile,
        completedUnits,
        score: existingResult.score,
        totalQuestions: existingResult.totalQuestions,
        submittedAt: existingResult.submittedAt,
      })
    : null;

  const handleSubmitToTeacher = async () => {
    if (!latestPayload) return;
    setIsSending(true);
    const targetUrl = (GOOGLE_SHEETS_WEB_APP_URL || '').trim();

    if (!targetUrl) {
      // Demo / Test Mode when teacher hasn't set Web App URL in src/config.js yet
      setTimeout(() => {
        setIsSending(false);
        setSendReceipt({
          mode: 'demo',
          time: formatThaiDateTime(new Date().toISOString()),
          message: `โหมดทดสอบ (Demo Mode): จัดเตรียมข้อมูลส่งเข้าชีต "${SHEET_NAME}" สำเร็จแล้ว! (หากต้องการส่งเข้า Google Sheets จริง กรุณานำ Web App URL ไปใส่ในไฟล์ src/config.js ตามคู่มือ SETUP_GOOGLE_DOCS_TRACKER.md)`,
        });
        onNotify?.('บันทึกและจำลองการส่งผลการเรียนสำเร็จ (โหมดทดสอบ)', 'success');
      }, 350);
      return;
    }

    try {
      await fetch(targetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(latestPayload),
      });
      setIsSending(false);
      setSendReceipt({
        mode: 'live',
        time: formatThaiDateTime(new Date().toISOString()),
        message: `ส่งผลการเรียนของ ${latestPayload.fullName} เข้า Google Sheets ("${SHEET_NAME}") ให้ครูผู้สอนเรียบร้อยแล้ว!`,
      });
      onNotify?.('ส่งผลการเรียนเข้า Google Sheets ให้ครูผู้สอนเรียบร้อยแล้ว', 'success');
    } catch (err) {
      setIsSending(false);
      setSendReceipt({
        mode: 'error',
        time: formatThaiDateTime(new Date().toISOString()),
        message: `ไม่สามารถเชื่อมต่อ Google Sheets ได้: ${err.message}`,
      });
    }
  };

  return (
    <div className="space-y-6" data-testid="posttest-view">
      {/* 1. Student Identity Verification Card */}
      <section
        data-testid="posttest-identity-card"
        className="rounded-2xl border border-[#1A73E8]/30 bg-gradient-to-br from-[#E8F0FE]/70 via-white to-white p-6 shadow-card"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#1A73E8]">
            <BadgeCheck className="h-5 w-5" />
            ยืนยันตัวตนผู้เข้าสอบ (ดึงข้อมูลอัตโนมัติจากระบบลงทะเบียน)
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onEditProfile}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A73E8]/30 bg-white px-3 py-1 text-xs font-semibold text-[#1A73E8] hover:bg-[#E8F0FE]"
            >
              <Pencil className="h-3.5 w-3.5" />
              แก้ไขข้อมูลผู้เรียน
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              ● ชีตปลายทาง: {SHEET_NAME}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
            <div className="text-[11px] text-[#5F6368]">ชื่อ-นามสกุลผู้เรียน</div>
            <div data-testid="posttest-student-name" className="mt-0.5 text-sm font-bold text-[#202124]">
              {formatDisplayName(profile)}
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
            <div className="text-[11px] text-[#5F6368]">รหัสนักศึกษา</div>
            <div data-testid="posttest-student-id" className="mt-0.5 text-sm font-bold tabular-nums text-[#202124]">
              {profile?.studentId || '-'}
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
            <div className="text-[11px] text-[#5F6368]">ระดับชั้นและกลุ่มเรียน</div>
            <div data-testid="posttest-class-group" className="mt-0.5 text-sm font-bold text-[#202124]">
              {profile ? `${profile.classLevel} • ${profile.studyGroup}` : '-'}
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
            <div className="text-[11px] text-[#5F6368]">สาขาวิชา</div>
            <div data-testid="posttest-major" className="mt-0.5 text-sm font-bold text-[#202124]">
              {profile?.major || '-'}
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
            <div className="text-[11px] text-[#5F6368]">ความคืบหน้าบทเรียน</div>
            <div className="mt-0.5 text-sm font-bold text-[#1A73E8]">
              ผ่านแล้ว {completedUnits.length} / 7 หน่วย
            </div>
          </div>

          <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
            <div className="text-[11px] text-[#5F6368]">เวลาเริ่มเรียน / ส่งข้อสอบ</div>
            <div data-testid="posttest-submitted-at" className="mt-0.5 text-xs font-semibold text-[#202124]">
              เริ่ม: {formatThaiDateTime(profile?.registeredAt)}
              <br />
              ส่ง:{' '}
              {existingResult?.submittedAt
                ? formatThaiDateTime(existingResult.submittedAt)
                : 'รอการส่งข้อสอบ'}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Graded Result + Submit to Teacher + Full Answer Explanations */}
      {existingResult && latestPayload ? (
        <div className="space-y-6">
          {/* Score & Submit to Google Sheets Card */}
          <section
            data-testid="posttest-result-banner"
            className="space-y-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50/70 p-6 shadow-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-emerald-600" />
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    {latestPayload.percentage >= 80
                      ? 'ระดับดีเยี่ยม (ผ่านเกณฑ์)'
                      : latestPayload.percentage >= 60
                      ? 'ผ่านเกณฑ์การประเมิน'
                      : 'แนะนำให้ทบทวนบทเรียนเพิ่มเติม'}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-emerald-950">
                    ตรวจคะแนนแบบทดสอบหลังเรียนเรียบร้อยแล้ว!
                  </h3>
                  <p className="text-sm text-emerald-800">
                    กดปุ่มด้านล่างเพื่อส่งผลการเรียนและคะแนนเข้า Google Sheets ของครูผู้สอน
                  </p>
                </div>
              </div>
              <div
                data-testid="posttest-score"
                className="rounded-2xl bg-white px-5 py-3 text-center shadow-sm border border-emerald-200"
              >
                <div className="text-xs font-semibold text-[#5F6368]">คะแนนที่ได้</div>
                <div className="font-heading text-3xl font-bold text-emerald-700">
                  {latestPayload.postTestScore} / {latestPayload.totalQuestions}
                </div>
                <div className="text-xs font-bold text-emerald-600">
                  คิดเป็นร้อยละ {latestPayload.percentage}%
                </div>
              </div>
            </div>

            {/* Primary Submit to Teacher Button */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                disabled={isSending}
                onClick={handleSubmitToTeacher}
                data-testid="btn-submit-to-teacher"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1A73E8] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#1557B0] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {isSending
                  ? 'กำลังบันทึกและส่งข้อมูล...'
                  : 'บันทึกและส่งผลการเรียนให้ครูผู้สอน'}
              </button>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      JSON.stringify(latestPayload, null, 2)
                    );
                    onNotify?.('คัดลอกข้อมูล JSON เรียบร้อยแล้ว', 'success');
                  } catch {
                    onNotify?.('กรุณาคัดลอกจากกล่อง JSON ด้านล่าง', 'info');
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DADCE0] bg-white px-4 py-3 text-xs font-semibold text-[#3C4043] hover:bg-[#F1F3F4]"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอก JSON
              </button>

              <button
                type="button"
                onClick={() => {
                  clearPostTestResult();
                  setAnswers({});
                  setSendReceipt(null);
                  onResetResult?.();
                }}
                data-testid="btn-retake-posttest"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1A73E8]/30 bg-white px-4 py-3 text-xs font-semibold text-[#1A73E8] hover:bg-[#E8F0FE]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ทำแบบทดสอบใหม่
              </button>
            </div>

            {sendReceipt && (
              <div
                data-testid="teacher-send-receipt"
                className={`rounded-xl border p-4 text-sm font-medium ${
                  sendReceipt.mode === 'error'
                    ? 'border-red-200 bg-red-50 text-red-800'
                    : 'border-emerald-300 bg-white text-emerald-900'
                }`}
              >
                <div className="font-bold">
                  {sendReceipt.mode === 'live'
                    ? '✓ ส่งข้อมูลเข้า Google Sheets สำเร็จ'
                    : sendReceipt.mode === 'demo'
                    ? '✓ บันทึกผลการเรียนสำเร็จ (โหมดทดสอบ)'
                    : '✕ เกิดข้อผิดพลาดในการส่งข้อมูล'}
                </div>
                <p className="mt-1 text-xs leading-relaxed">{sendReceipt.message}</p>
                <p className="mt-1 text-[11px] text-[#5F6368]">เวลาที่บันทึก: {sendReceipt.time}</p>
              </div>
            )}

            {/* JSON Payload Preview */}
            <div>
              <div className="mb-1.5 text-xs font-bold text-emerald-900">
                ข้อมูล JSON ที่ส่งเข้า Google Sheets (ตั้งค่า URL ใน src/config.js):
              </div>
              <pre
                data-testid="sheets-payload-preview"
                className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100"
              >
                {JSON.stringify(latestPayload, null, 2)}
              </pre>
            </div>
          </section>

          {/* Complete 15-Question Answer Key & Explanations */}
          <section
            data-testid="posttest-explanations"
            className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card"
          >
            <div className="mb-5 flex items-center gap-2">
              <BookOpenCheck className="h-5 w-5 text-[#1A73E8]" />
              <h3 className="text-lg font-bold text-[#202124]">
                เฉลยและคำอธิบายเหตุผลประกอบครบทั้ง 15 ข้อ
              </h3>
            </div>

            <div className="space-y-4">
              {POST_TEST_QUESTIONS.map((q) => {
                const userChoice = existingResult.answers?.[q.id];
                const isCorrect = userChoice === q.answerIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/30'
                        : 'border-red-200 bg-red-50/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded bg-[#E8F0FE] px-2 py-0.5 text-[11px] font-bold text-[#1A73E8]">
                          {q.unit}
                        </span>
                        <h4 className="mt-1 text-sm font-bold text-[#202124]">{q.question}</h4>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> ตอบถูก
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> ตอบผิด
                          </>
                        )}
                      </span>
                    </div>

                    <div className="mt-2.5 space-y-1 text-xs">
                      <div className="text-[#3C4043]">
                        <strong>คำตอบของคุณ:</strong>{' '}
                        <span className={isCorrect ? 'font-bold text-emerald-700' : 'font-bold text-red-600'}>
                          {userChoice !== undefined ? q.options[userChoice] : 'ไม่ได้เลือก'}
                        </span>
                      </div>
                      {!isCorrect && (
                        <div className="text-emerald-800">
                          <strong>เฉลยที่ถูกต้อง:</strong>{' '}
                          <span className="font-bold">{q.options[q.answerIndex]}</span>
                        </div>
                      )}
                      <div className="mt-2 rounded-lg bg-white/90 border border-[#DADCE0] p-2.5 text-[#3C4043]">
                        <strong className="text-[#1A73E8]">คำอธิบาย:</strong> {q.explanation}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* 3. Quiz Form (15 Questions across Units 1-7) */
        <section className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-card">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-bold text-[#1A73E8]">
                แบบทดสอบวัดผลสัมฤทธิ์ทางการเรียน • ครอบคลุมทั้ง 7 หน่วย
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#202124]">
                แบบทดสอบหลังเรียน (Post-Test จำนวน 15 ข้อ)
              </h2>
              <p className="mt-1 text-sm text-[#5F6368]">
                เลือกคำตอบที่ถูกต้องที่สุดให้ครบทั้ง 15 ข้อ เมื่อกดส่งระบบจะตรวจคะแนนทันทีพร้อมเฉลยและปุ่มส่งผลการเรียนเข้า Google Sheets
              </p>
            </div>
            <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2 text-right">
              <div className="text-[11px] text-[#5F6368]">ตอบไปแล้ว</div>
              <div className="text-base font-bold text-[#1A73E8]">
                {answeredCount} / {POST_TEST_QUESTIONS.length} ข้อ
              </div>
            </div>
          </div>

          {showUnansweredAlert && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              กรุณาตอบคำถามให้ครบทั้ง {POST_TEST_QUESTIONS.length} ข้อก่อนกดส่งแบบทดสอบ
            </div>
          )}

          <form onSubmit={handleSubmitQuiz} className="mt-5 space-y-4" data-testid="posttest-form">
            {POST_TEST_QUESTIONS.map((q) => (
              <div
                key={q.id}
                data-testid={`posttest-question-${q.id}`}
                className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA]/50 p-4"
              >
                <div className="mb-1.5">
                  <span className="inline-block rounded bg-[#E8F0FE] px-2 py-0.5 text-[11px] font-bold text-[#1A73E8]">
                    {q.unit}
                  </span>
                </div>
                <div className="mb-3 font-heading text-sm font-bold text-[#202124]">
                  {q.question}
                </div>
                <div className="space-y-2">
                  {q.options.map((opt, idx) => {
                    const checked = answers[q.id] === idx;
                    return (
                      <label
                        key={idx}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition ${
                          checked
                            ? 'border-[#1A73E8] bg-[#E8F0FE]/70 font-semibold text-[#1A73E8]'
                            : 'border-[#DADCE0] bg-white text-[#3C4043] hover:border-[#1A73E8]/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={idx}
                          checked={checked}
                          onChange={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          data-testid={`posttest-${q.id}-opt-${idx}`}
                          className="h-4 w-4 accent-[#1A73E8]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DADCE0] pt-4">
              <span className="text-xs text-[#5F6368]">
                ตอบครบแล้ว {answeredCount} / {POST_TEST_QUESTIONS.length} ข้อ — ตรวจสอบข้อมูลผู้เรียนด้านบนก่อนส่ง
              </span>
              <button
                type="submit"
                data-testid="btn-submit-posttest"
                className="rounded-lg bg-[#1A73E8] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1557B0]"
              >
                ส่งคำตอบและตรวจคะแนน ({answeredCount}/{POST_TEST_QUESTIONS.length})
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
