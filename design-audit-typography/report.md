# Responsive headline audit

วันที่ตรวจ: 17 กันยายน 2026

## ผลลัพธ์

- ตรวจหน้า Home, MeVote และบ้านโปร่ง Walk Run Bike ครบที่ 1920, 1440 และ 390 px
- หัวข้อที่ผู้ใช้แจ้ง `ออกแบบไปพร้อมกับการทำให้โจทย์ชัดขึ้น` แสดงเป็น 1 บรรทัดที่ 1440 และ 1920 px
- ปลดข้อจำกัด `max-width` ของ Display Heading เฉพาะจอ `xl` ขึ้นไป
- ลดพื้นที่คอลัมน์ป้ายหมวดบน Desktop เพื่อคืนพื้นที่ให้หัวข้อ
- ทำให้สเกลตัวอักษร Desktop ตั้งแต่ 1280 px สม่ำเสมอ ไม่ขยายที่ 1440 px แล้วกลับไปเล็กลงที่ 1920 px
- ยังคงการตัดบรรทัดตามธรรมชาติบน Tablet และ Mobile
- ไม่พบ horizontal overflow, ข้อความถูกตัด, หรือส่วนประกอบซ้อนกัน

## หลักฐานภาพ

- `final-1440-home.png`
- `final-1440-mevote.png`
- `final-1440-ban-prong.png`
- `final-mobile-home.png`
- `final-mobile-mevote.png`
- `final-mobile-ban-prong.png`

## การตรวจระบบ

- Lint และ UI policy: ผ่าน
- Production build: ผ่าน
- Git diff whitespace check: ผ่าน

## การตรวจเพิ่มเติมทุกส่วน

1. **Home — ผ่านหลังแก้ไข**
   - ตรวจ Hero, MeVote, บ้านโปร่ง, วิธีทำงาน, เกี่ยวกับ, Contact และ Footer
   - เปลี่ยนคอลัมน์ป้ายหมวดบน Desktop เป็นความกว้างคงที่ 10rem เพื่อไม่ให้พื้นที่ว่างขยายตามจอ
   - แก้การ์ดภาพและภาพ Portrait ที่ใช้ `min-height` ร่วมกับ `aspect-ratio` จนดันคอนเทนต์บ้านโปร่งกว้างเกินมือถือและถูกตัดด้านขวา

2. **MeVote — ผ่าน**
   - ตรวจ Hero, ภาพรวมระบบ, Brief, รูปแบบโหวต, Key decision, Evidence, Process, Outcome, Contact และ Footer
   - หัวข้อในแถวป้ายหมวดใช้พื้นที่ Desktop ได้เต็มขึ้น
   - ภาพ Hero ย่อจากความกว้างจอมือถือได้โดยไม่ถูก `min-height` บังคับให้ล้น

3. **บ้านโปร่ง Walk Run Bike — ผ่าน**
   - ตรวจ Hero, Overview, Challenge, Process, User Flow, Reflection, Contact และ Footer
   - หัวข้อ Process และ User Flow ใช้พื้นที่ Desktop ได้เต็มขึ้น

4. **Responsive และโครงสร้าง — ผ่าน**
   - ตรวจที่ 1920, 1440, 768 และ 390 px
   - ไม่พบองค์ประกอบที่กว้างเกิน viewport หรือถูกตัดขอบหลังแก้ไข
   - ไม่พบภาพที่ขาด `alt`
   - ลำดับ H1 → H2 → H3 ถูกต้องในทุกหน้าหลัก

5. **Route สำรอง — ผ่าน**
   - `/hospital` → `/ban-prong`
   - `/others` และ `/singer-crm` → `/#work`

ข้อจำกัด: การตรวจจากภาพและ DOM ยืนยันการ reflow, การไม่ถูกตัด, โครงสร้างหัวข้อ และข้อความทดแทนได้ แต่ไม่ใช่การรับรอง WCAG เต็มรูปแบบด้วยโปรแกรมอ่านหน้าจอทุกชนิด
