# ของขวัญคริสต์มาสถึงโอปอ (จาก ฟิกซ์)

## วิธีเล่น
ลากปลั๊กไปเสียบ (หรือแตะเต้ารับ) → ดูรูปให้ครบ 5 รูป → แตะถุงเท้า → อ่านจดหมาย → อ่านซ้ำได้
ของลับ: แตะต้นไม้เล็ก พระจันทร์ และกองของขวัญ

## แก้ข้อความ
เปิด `js/config.js` แก้เฉพาะข้อความใน "..." แล้วรีเฟรช

## ใส่รูป
1. วาง `photo-01.jpg` ถึง `photo-05.jpg` ใน `assets/images/`
2. ใน `js/config.js` แก้บรรทัด `photos` เป็น
```js
photos: ["assets/images/photo-01.jpg", "assets/images/photo-02.jpg", "assets/images/photo-03.jpg", "assets/images/photo-04.jpg", "assets/images/photo-05.jpg"],
```
ใช้ .jpg หรือ .png (.heic ต้องแปลงก่อน) ชื่อไฟล์ต้องตรงตัวพิมพ์ รูปจะถูกตัดเป็นจัตุรัส

## นำขึ้นออนไลน์ (GitHub + Vercel)
1. สร้าง repo ใหม่ใน GitHub แล้วอัปโหลดไฟล์และโฟลเดอร์ทั้งหมด (index.html ต้องอยู่ชั้นนอกสุด)
2. ใน Vercel กด Add New > Project แล้วเลือก repo นี้
3. Framework Preset เลือก Other แล้วกด Deploy

หมายเหตุ: ไม่มีเสียงเพลง
