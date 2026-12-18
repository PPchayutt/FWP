# บันทึกบทเรียนและบทสนทนาทั้งหมด — Lab 2: Moo Deng Web Page

> **วัตถุประสงค์ของไฟล์นี้:** ใช้สำหรับ **ย้ายงานไปทำต่อบนคอมอีกเครื่อง** (ให้ AI/Agent อ่านเพื่อรับบริบทเดิมทันที) และใช้เป็น **ชีทสรุปทบทวนบทเรียน HTML & CSS** จาก Lab 2 วิชา Fundamental Web Programming

---

## 1. คู่มือส่งต่องานให้ AI บนคอมอีกเครื่อง (Handoff Context)

หากย้ายโฟลเดอร์งานไปคอมเครื่องใหม่ ให้เปิดแชทใหม่ในโฟลเดอร์นี้แล้วส่งข้อความนี้ให้ Agent:

```text
ช่วยอ่านไฟล์ lab2-moodeng-chat-and-notes.md เพื่อรับบริบทงานและสไตล์การสอนเดิมด้วย
เราชอบเรียนแบบ Step-by-Step Interactive (อธิบายหลักการก่อน → ให้เราลองเขียนเอง → ช่วยตรวจโค้ดและอธิบายบั๊กทีละขั้น)
ตอนนี้ Lab 2 (หน้าเว็บ Moo Deng) เสร็จครบตามต้นแบบ moo-deng-web.pdf แล้ว เดี๋ยวจะทำส่วนถัดไปต่อ
```

### สถานะไฟล์งานล่าสุดในโฟลเดอร์ `Inclass/`
- [index.html](index.html) — เสร็จสมบูรณ์ 100% (โครงสร้างหัวข้อ, รูปหมูเด้ง, กล่อง Background, รายการค่าเข้าชม 2 ชุด, ตาราง Schedule ครบ 11 แถว ตรงตาม [moo-deng.txt](moo-deng.txt))
- [style.css](style.css) — เสร็จสมบูรณ์ 100% (`@font-face` ฟอนต์ `Mali`, จัดหน้า `body`, รูปภาพ `object-fit: cover`, กล่องสีเทา `#dcdcdc`, ตารางกรอบนอก + เส้นแนวนอน)
- [moo-deng.txt](moo-deng.txt) — ข้อมูลต้นฉบับ
- [Moo-Deng-hippo.jpg](Moo-Deng-hippo.jpg) — รูปภาพหมูเด้งต้นฉบับ (`1200 × 675`, อัตราส่วน 16:9)
- [moo-deng-web.pdf](moo-deng-web.pdf) — ต้นแบบผลลัพธ์เป้าหมาย
- `fonts/Mali-Regular.ttf` — ฟอนต์ที่ใช้จริงในหน้าเว็บต้นแบบ
- `fonts/ChakraPetch-Regular.ttf` — ฟอนต์อีกตัวที่มีในโฟลเดอร์ Lab

---

## 2. สรุปบทเรียนสำคัญทั้ง 5 บท (Study Cheat Sheet)

### บทที่ 1: โครงสร้าง HTML5 และ Semantic Headings (`<link>`, `<h1>`, `<h2>`)
- **`<head>`** คือส่วนตั้งค่าเบื้องหลัง (ชื่อแท็บบนเบราว์เซอร์ `<title>`, การเชื่อมไฟล์ CSS `<link>`) ส่วน **`<body>`** คือเนื้อหาที่แสดงบนหน้าเว็บ
- แท็ก `<link href="style.css" rel="stylesheet">` ชื่อไฟล์ใน `href` ต้องตรงกับไฟล์จริงเป๊ะทุกตัวอักษร
- **โครงสร้าง HTML Element:** `แท็กเปิด` + `เนื้อหา (Content)` + `แท็กปิด` เช่น `<h1>Moo Deng, the baby hippo</h1>`
- **Semantic Headings:** ใช้ `<h1>` เพียง 1 อันสำหรับชื่อเรื่องหลักของหน้า และใช้ `<h2>` สำหรับหัวข้อย่อยแต่ละหมวด (`Background`, `Online popularity`, `Moo Deng's Schedule`)
- **User-Agent Stylesheet:** เบราว์เซอร์มี CSS ค่าเริ่มต้นติดมาให้แท็กมาตรฐานอยู่แล้ว ทำให้ `<h1>` และ `<h2>` ตัวใหญ่และหนาตั้งแต่ยังไม่ได้เขียน CSS

### บทที่ 2: การโหลดฟอนต์ในเครื่องด้วย `@font-face` และ CSS Inheritance
- **`@font-face`** ใช้ลงทะเบียนไฟล์ฟอนต์ `.ttf` จากโฟลเดอร์ในโปรเจกต์ ให้แสดงผลได้แม้เครื่องผู้ใช้ไม่ได้ติดตั้งฟอนต์นั้น:
  ```css
  @font-face {
      font-family: 'Mali';
      src: url('fonts/Mali-Regular.ttf') format('truetype');
  }
  ```
- **ข้อควรจำสำคัญ:** ใน `@font-face` ตัว `font-family` คือการ **ตั้งชื่อเดียวให้ฟอนต์** ห้ามใส่ฟอนต์สำรอง (`, sans-serif`) แต่ตอน **เรียกใช้** ใน `body` ให้ใส่ฟอนต์สำรองได้ เช่น `font-family: 'Mali', sans-serif;`
- **CSS Inheritance (การสืบทอด):** กำหนด `font-family` ที่ `body` เพียงที่เดียว แท็กลูกหลานทั้งหมดข้างในจะสืบทอดฟอนต์ไปใช้โดยอัตโนมัติ
- **การจัดหน้ากระดาษบน `body`:**
  - `max-width: 960px;` จำกัดความกว้างสูงสุดไม่ให้ข้อความยืดสุดจอ
  - `margin: 0 auto;` จัดกล่องให้อยู่กึ่งกลางหน้าจออัตโนมัติ (บน-ล่าง `0`, ซ้าย-ขวา `auto`)
  - `padding: 20px 30px;` เว้นระยะด้านใน บน-ล่าง `20px`, ซ้าย-ขวา `30px`
  - `line-height: 1.5;` เพิ่มระยะห่างบรรทัดให้อ่านสบายตา

### บทที่ 3: รูปภาพ (`<img>`), Class Selector (`.`) และ `object-fit: cover`
- `<img>` เป็นแท็กเดี่ยว (Void Element) ไม่ต้องมี `</img>` แต่ **ต้องปิดด้วย `>`** เสมอ
- 3 attribute หลัก: `src` (ที่อยู่ไฟล์รูป), `alt` (คำอธิบายรูปสำหรับ SEO/Screen Reader/ตอนโหลดรูปพลาด), `class` (ตั้งชื่อกลุ่มเพื่ออ้างอิงใน CSS ด้วยจุด `.`)
- การจัดรูปให้เต็มกรอบและไม่บิดเบี้ยว:
  - `width: 100%;` ให้กว้างเต็มกรอบเท่ากับกล่องข้อความและตาราง
  - `aspect-ratio: 3 / 2;` ล็อกสัดส่วนกรอบรูปเป็น 3:2
  - **`object-fit: cover;`** ขยายรูปให้เต็มกรอบแล้วครอปส่วนเกินซ้าย-ขวาออกแทนการบีบ/ยืดภาพ
  - `border-radius: 15px;` ลบมุมโค้งมน
  - `display: block;` ตัดช่องว่างจิ๋วๆ ด้านล่างของ element แบบ `inline`

### บทที่ 4: CSS Box Model และรายการ (`<ul>`, `<li>`)
- **CSS Box Model 4 ชั้น (จากในออกนอก):**
  1. **Content** — ตัวเนื้อหาข้อความ
  2. **Padding** — ระยะห่าง **ด้านใน** ระหว่างข้อความกับขอบกล่อง (สีพื้นหลังระบายคลุม padding ด้วย)
  3. **Border** — เส้นขอบกล่อง
  4. **Margin** — ระยะห่าง **ด้านนอก** สำหรับดันห่างจากองค์ประกอบอื่น
- กล่อง `Background`: ใช้ `background-color: #dcdcdc;` (Hex Code สีเทาอ่อนที่ R=G=B เท่ากัน), `padding: 16px 20px;`, `border-radius: 10px;`
- รายการจุดไข่ปลา (`•`): ใช้ `<ul>` (Unordered List) ครอบ `<li>` (List Item) และตัดเครื่องหมาย `-` หน้าข้อความออกเพราะ `<ul>` สร้างจุดให้อัตโนมัติ *(ถ้าอยากได้ลำดับตัวเลข `1. 2. 3.` ใช้ `<ol>`)*

### บทที่ 5: ตาราง HTML (`<table>`) และเส้นขอบ CSS
- **6 แท็กโครงสร้างตาราง:** `<table>` (ครอบตาราง) → `<thead>` (หัวตาราง) / `<tbody>` (เนื้อหา) → `<tr>` (แถว) → `<th>` (ช่องหัวตาราง: ตัวหนา + จัดกึ่งกลางอัตโนมัติ) / `<td>` (ช่องข้อมูล: ตัวปกติ + ชิดซ้าย)
- **เทคนิคแต่งตารางให้มีเฉพาะกรอบนอก + เส้นคั่นแนวนอน (ไม่มีเส้นแนวตั้งคั่นคอลัมน์):**
  - `border-collapse: collapse;` บน `table` เพื่อยุบเส้นขอบซ้อนให้เป็นเส้นเดียวคมกริบ
  - `border: 1px solid #ccc;` บน `table` เพื่อวาดกรอบนอกรอบตาราง
  - `border-bottom: 1px solid #ccc;` บน `th, td` (ใช้ `,` เพื่อเลือกหลายแท็กพร้อมกัน) เพื่อวาดเฉพาะเส้นคั่นแนวนอนทุกแถว
  - `td:first-child` (Pseudo-class Selector) เลือกเฉพาะช่องแรกของทุกแถว (คอลัมน์ `Time`) แล้วใส่ `width: 20%; white-space: nowrap;` เพื่อไม่ให้ช่วงเวลาตัดขึ้นบรรทัดใหม่

---

## 3. รวม 4 บั๊กจริงที่เจอและแก้ผ่านมาด้วยกัน (จำไว้ใช้ตอนสอบ!)

1. **ไฟล์เชื่อมไม่ตรงชื่อ:** ในไฟล์เริ่มต้น `<link href="styles.css">` มีตัว `s` แต่ไฟล์จริงชื่อ `style.css` → แก้ให้ชื่อตรงกัน ไม่งั้น CSS ทั้งไฟล์จะไม่ทำงาน
2. **ใส่ `, sans-serif` ใน `@font-face`:** เขียน `font-family: 'Mali', sans-serif;` ข้างใน `@font-face` ทำให้เบราว์เซอร์เมินการโหลดฟอนต์ → ใน `@font-face` ต้องเขียนแค่ชื่อเดียว `font-family: 'Mali';`
3. **ลืมเครื่องหมายปิดแท็ก `>` ท้าย `<img>`:** ทำให้แท็ก `<h2>Background</h2>` บรรทัดถัดไปถูกกลืนเป็น attribute ของ `<img>` และข้อความ `Background` กลายเป็นตัวเล็กธรรมดา
4. **สะกดชื่อ Class ตก 1 ตัวอักษร & แถวตารางเลื่อน:** `class="backgroud-box"` (ตกตัว `n`) ทำให้ไม่ตรงกับ `.background-box` ใน CSS และท้ายตารางมีแถวก๊อปวางเกิน 1 แถวทำให้ข้อมูล 3 แถวสุดท้ายสลับคู่กัน

---

## 4. โค้ดฉบับสมบูรณ์ล่าสุด

### `index.html`
```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moo Deng, the baby hippo</title>
    <link href="style.css" rel="stylesheet">
</head>

<body>
    <h1>Moo Deng, the baby hippo</h1>
    <img class="moodeng-image" src="Moo-Deng-hippo.jpg" alt="Moo Deng, the baby hippo">
    <h2>Background</h2>
    <p class="background-box">Moo Deng is a pygmy hippopotamus living in Khao Kheow Open Zoo in Si Racha, Chonburi,
        Thailand. Moo Deng was born on 10 July 2024 to parents Tony and Jonah. She has two full siblings (Nadet and Moo
        Tun) and four half-siblings (Ko, Kanya, Phalo, and Moo Wan). The name Moo Deng was chosen through a public poll,
        with over 20,000 people voting for it. It translates to 'bouncy pork' or 'bouncy pig' in English. She became a
        popular internet meme at two months of age after images of her went viral online in September 2024.</p>
    <h2>Online popularity</h2>
    <p>The admission fees for the Khao Kheow Open Zoo as followings:</p>
    <ul>
        <li>Local resident: Adult -200 Baht / Kid - 40 Baht</li>
        <li>Nonresident: Adult - 350 Baht/ Kid - 120 Baht.</li>
    </ul>

    <p>Additional charges apply for vehicles:</p>
    <ul>
        <li>Motorcycles: 40 Baht</li>
        <li>Cars: 80 Baht</li>
        <li>Buses: 100 Baht</li>
    </ul>
    <h2>Moo Deng's Schedule</h2>
    <table>
        <thead>
            <tr>
                <th>Time</th>
                <th>Activities</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>08:00-09:00 AM</td>
                <td>Wakes up for a bath and waits for Mom to eat breakfast.</td>
            </tr>
            <tr>
                <td>09:00-10:00 AM</td>
                <td>Walks around, showing off before heading to the water for a nap.</td>
            </tr>
            <tr>
                <td>10:00-12:30 PM</td>
                <td>Takes a nap in the water.</td>
            </tr>
            <tr>
                <td>12:30-01:00 PM</td>
                <td>Might get up for a stroll or a nap on land.</td>
            </tr>
            <tr>
                <td>01:00-01:30 PM</td>
                <td>Naps on land.</td>
            </tr>
            <tr>
                <td>01:30-02:00 PM</td>
                <td>Naps in the water again.</td>
            </tr>
            <tr>
                <td>02:00-02:30 PM</td>
                <td>Mom gets out of the water for dinner while Moo Deng naps.</td>
            </tr>
            <tr>
                <td>02:30-05:30 PM</td>
                <td>Mom eats grass while Moo Deng waits, occasionally running a bit, followed by a long nap until evening.</td>
            </tr>
            <tr>
                <td>11:00 PM-12:00 AM</td>
                <td>Plays with Mom in the water.</td>
            </tr>
            <tr>
                <td>01:00-02:00 AM</td>
                <td>Drinks milk and playfully disturbs Mom.</td>
            </tr>
            <tr>
                <td>02:00-07:00 AM</td>
                <td>Sleeps soundly for hours.</td>
            </tr>
        </tbody>
    </table>
</body>

</html>
```

### `style.css`
```css
@font-face {
    font-family: 'Mali';
    src: url('fonts/Mali-Regular.ttf') format('truetype');
}

body {
    font-family: 'Mali', sans-serif;
    max-width: 960px;
    margin: 0 auto;
    padding: 20px 30px;
    line-height: 1.5;
}

.moodeng-image {
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    border-radius: 15px;
    display: block;
}

.background-box {
    background-color: #dcdcdc;
    padding: 16px 20px;
    border-radius: 10px;
}

table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid #ccc;
}

th,
td {
    padding: 8px 10px;
    border-bottom: 1px solid #ccc;
}

th {
    text-align: center;
}

td {
    text-align: left;
}

td:first-child {
    width: 20%;
    white-space: nowrap;
}
```

---

## 5. บันทึกบทสนทนาทั้งหมด (Full Conversation Transcript)

### รอบที่ 1 — วางแผนและวิเคราะห์โจทย์
**User:**
> `/plan` ช่วย guide เราทำ lab วิชา web ให้มันเหมือนกับผลลัพธ์ในไฟล์ `moo-deng-web.pdf` (พยายามสอนให้เราเข้าใจมากที่สุดเลยนะ)

**Assistant (สรุปการวิเคราะห์และแผน):**
- ตรวจสอบไฟล์ทั้งหมดในโฟลเดอร์งาน (`index.html`, `style.css`, `moo-deng.txt`, `Moo-Deng-hippo.jpg`, `moo-deng-web.pdf`, `fonts/Mali-Regular.ttf`, `fonts/ChakraPetch-Regular.ttf`)
- พบจุดสำคัญ:
  1. ใน `index.html` เชื่อมไฟล์ไว้เป็น `styles.css` (มี `s`) แต่ไฟล์จริงชื่อ `style.css` (ไม่มี `s`)
  2. ฟอนต์ต้นฉบับใน `moo-deng-web.pdf` ใช้ฟอนต์ `Mali` ทั้งหน้า
  3. รูป `Moo-Deng-hippo.jpg` มีขนาด `1200 × 675` (16:9) แต่ใน PDF ขอบซ้าย-ขวาถูกครอปออกเล็กน้อยเป็นสัดส่วนประมาณ 3:2 ด้วย `object-fit: cover` และมีมุมโค้งมน
  4. กล่อง Background สีเทาอ่อน `#dcdcdc` มีมุมโค้งและ `padding`
  5. ตาราง `Moo Deng's Schedule` มีกรอบนอก + เส้นคั่นแนวนอน ไม่มีเส้นแนวตั้งคั่นระหว่าง `Time` กับ `Activities`
- เสนอทางเลือกรูปแบบการสอน 2 แบบ:
  - **แบบ A (Step-by-Step Interactive):** แบ่ง 5 ขั้นตอน อธิบายหลักการก่อนแล้วให้ลองเขียนเองทีละขั้น พร้อมตรวจโค้ดให้
  - **แบบ B:** ทำให้ครบทีเดียวแล้วสรุปอธิบายทีละบรรทัด

---

### รอบที่ 2 — เลือกแบบ A และเริ่มขั้นที่ 1 (โครงสร้าง HTML และเชื่อม CSS)
**User:**
> `/plan` เอาแบบ A

**Assistant:**
- วางแผนการสอน 6 ขั้นตอนและเริ่ม **ขั้นที่ 1:**
  1. แก้บั๊ก `<link href="styles.css">` → `<link href="style.css">`
  2. เปลี่ยน `<title>` เป็น `Moo Deng, the baby hippo`
  3. วางโครงสร้างหัวข้อ `<h1>` 1 อัน (`Moo Deng, the baby hippo`) และ `<h2>` 3 อัน (`Background`, `Online popularity`, `Moo Deng's Schedule`)
  4. ชวนสังเกตเรื่อง User-Agent Stylesheet ที่ทำให้ `<h1>` กับ `<h2>` ตัวใหญ่และหนาตั้งแต่ยังไม่มี CSS

---

### รอบที่ 3 — ตรวจขั้นที่ 1 (รอบแรก)
**User:**
> `/plan` ตรวจให้หน่อย

**Assistant:**
- ตรวจ `index.html` พบว่า `<title>`, `<link href="style.css">`, และแท็กเปิด-ปิด `<h1>` / `<h2>` ถูกต้องเรียบร้อย
- แจ้งจุดที่ยังว่างอยู่: ข้างในระหว่างแท็ก `<h1></h1>` และ `<h2></h2>` ยังไม่ได้ใส่ข้อความหัวข้อ พร้อมอธิบายโครงสร้าง Element (`แท็กเปิด + Content + แท็กปิด`) ให้เติมข้อความทั้ง 4 หัวข้อลงไป

---

### รอบที่ 4 — ผ่านขั้นที่ 1 และเริ่มขั้นที่ 2 (โหลดฟอนต์ Mali และตั้งค่า `body`)
**User:**
> `/plan` เสร็จแล้ว

**Assistant:**
- ตรวจ `index.html` ผ่านครบ 100% และเฉลยเรื่อง User-Agent Stylesheet
- สอน **ขั้นที่ 2** ใน `style.css`:
  - โหลดฟอนต์ด้วย `@font-face` (`url('fonts/Mali-Regular.ttf') format('truetype')`)
  - หลักการ CSS Inheritance และ Fallback Font (`'Mali', sans-serif`)
  - จัดหน้าเว็บด้วย `max-width: 960px; margin: 0 auto; padding: 20px 30px; line-height: 1.5;`

---

### รอบที่ 5 — ตรวจขั้นที่ 2 (เจอบั๊ก `@font-face`)
**User:**
> `/plan` ตรวจให้หน่อย

**Assistant:**
- ตรวจ `style.css` พบจุดผิดสำคัญที่บรรทัดที่ 2: เขียน `font-family: 'Mali', sans-serif;` ใน `@font-face`
- อธิบายความต่าง: ใน `@font-face` เป็นการตั้งชื่อฟอนต์เพียงชื่อเดียว **ห้ามใส่ `, sans-serif`** (ไม่งั้นเบราว์เซอร์จะเมิน `@font-face` ทั้งก้อน) แต่ใน `body` ใส่ฟอนต์สำรอง `, sans-serif` ได้ และแนะนำให้ใส่เครื่องหมายคำพูด `'Mali'` ให้เหมือนกัน

---

### รอบที่ 6 — ผ่านขั้นที่ 2 และเริ่มขั้นที่ 3 (ใส่รูปหมูเด้ง + `object-fit: cover`)
**User:**
> `/plan` เสร็จแล้ว

**Assistant:**
- ตรวจ `style.css` ผ่านสมบูรณ์ ฟอนต์ `Mali` ใช้งานได้แล้ว
- สอน **ขั้นที่ 3:**
  - ฝั่ง HTML: เพิ่มแท็กเดี่ยว `<img class="hero-image" src="Moo-Deng-hippo.jpg" alt="Moo Deng, the baby hippo">` ใต้ `<h1>`
  - ฝั่ง CSS: ใช้ Class Selector (`.`) พร้อม `width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 15px; display: block;` พร้อมอธิบายว่าถ้าไม่มี `object-fit: cover` รูปจะถูกบีบเบี้ยว

---

### รอบที่ 7 — ตรวจขั้นที่ 3 (เจอจุดลืม `>`)
**User:**
> `/plan` ตรวจให้หน่อย

**Assistant:**
- ชื่นชมที่ตั้งชื่อคลาสเองว่า `moodeng-image` ได้ตรงกันทั้ง HTML และ CSS และ `style.css` ถูกต้องทุกบรรทัด
- เจอจุดตกหล่น 1 ตัวอักษรที่บรรทัด 13 ของ `index.html`: **ลืมเครื่องหมายปิดแท็ก `>`** ท้าย `<img ...` ทำให้อธิบายได้ว่าเบราว์เซอร์จะกลืน `<h2` บรรทัดถัดไปเข้าไปเป็น attribute ของ `<img>` จนคำว่า `Background` กลายเป็นตัวอักษรธรรมดา

---

### รอบที่ 8 — ผ่านขั้นที่ 3 และเริ่มขั้นที่ 4 (กล่อง Background + รายการค่าเข้าชม)
**User:**
> `/plan` เสร็จแล้ว

**Assistant:**
- ตรวจ `index.html` แก้ `>` ผ่านสมบูรณ์
- สอน **ขั้นที่ 4:**
  - อธิบาย CSS Box Model 4 ชั้น (Content → Padding → Border → Margin) สำหรับกล่อง `<p class="background-box">` (`background-color: #dcdcdc; padding: 16px 20px; border-radius: 10px;`)
  - สอนการใช้ `<p>` ร่วมกับ `<ul>` / `<li>` ในส่วน `Online popularity` ทั้ง 2 ชุด โดยย้ำให้ตัดเครื่องหมาย `-` หน้าข้อความจาก `moo-deng.txt` ออกเพราะ `<ul>` สร้างจุด bullet ให้อัตโนมัติ

---

### รอบที่ 9 — ตรวจขั้นที่ 4 (เจอพิมพ์ชื่อคลาสตกตัว `n`)
**User:**
> `/plan` ตรวจให้หน่อย

**Assistant:**
- ตรวจพบว่ารายการ `<ul>`/`<li>` ทั้ง 2 ชุด และ `style.css` ถูกต้องเป๊ะทุกจุด
- เจอจุดพิมพ์ผิด 1 ตัวอักษรที่บรรทัด 15 ของ `index.html`: เขียน `class="backgroud-box"` (ตกตัว `n`) ไม่ตรงกับ `.background-box` ใน `style.css` ทำให้กล่องสีเทายังไม่แสดงผล แนะนำให้เติม `n` ให้ตรงกัน

---

### รอบที่ 10 — ผ่านขั้นที่ 4 และเริ่มขั้นที่ 5 (ตาราง `Moo Deng's Schedule`)
**User:**
> `/plan` เสร็จแล้ว

**Assistant:**
- ตรวจ `index.html` แก้ `background-box` ผ่านสมบูรณ์
- สอน **ขั้นที่ 5:**
  - โครงสร้างตาราง 6 แท็ก: `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` พร้อมข้อมูล 11 แถวจาก `moo-deng.txt`
  - CSS แต่งตารางให้เหมือน PDF: `border-collapse: collapse`, `border: 1px solid #ccc` บน `table` (กรอบนอก), `border-bottom: 1px solid #ccc` บน `th, td` (เส้นแนวนอนไม่มีเส้นแนวตั้งผ่ากลาง), `th` กึ่งกลาง, `td` ชิดซ้าย, และ `td:first-child` (`width: 20%; white-space: nowrap;`)

---

### รอบที่ 11 — ตรวจตาราง HTML (ส่วนที่ 1 ของขั้นที่ 5)
**User:**
> `/plan` ตรวจในส่วนที่ 1 ให้หน่อย

**Assistant:**
- โครงสร้างแท็กตารางและแถวที่ 1–9 ถูกต้อง 100%
- พบว่าบรรทัด 78–89 มีแถวเกินมา 1 แถว (รวม 12 แถว) ทำให้ข้อมูล 3 แถวสุดท้ายเลื่อนสลับคู่กัน และแนะนำคู่เวลา-กิจกรรมที่ถูกต้องของ 2 แถวสุดท้าย (`01:00-02:00 AM` และ `02:00-07:00 AM`)

---

### รอบที่ 12 — ช่วยแก้บรรทัดที่ 78–89 ใน `index.html`
**User:**
> `/plan` แก้บรรทัดที่ 78–89 ให้หน่อย

**Assistant:**
- แก้ไข `index.html` บรรทัด 78–89 ให้เหลือ 2 แถวสุดท้ายถูกต้องตาม `moo-deng.txt` ครบ 11 แถวสมบูรณ์ และให้ผู้ใช้เขียน CSS แต่งตารางใน `style.css` ต่อ

---

### รอบที่ 13 — ตรวจขั้นที่ 5 และตรวจเทียบผลลัพธ์ทั้งหมด (ขั้นที่ 6)
**User:**
> `/plan` ตรวจให้หน่อย

**Assistant:**
- ตรวจทั้ง `index.html` และ `style.css` ถูกต้องสมบูรณ์ 100%
- ตรวจสอบอัตโนมัติยืนยันว่าไฟล์ปลายทางทั้ง 3 (`style.css`, `Moo-Deng-hippo.jpg`, `fonts/Mali-Regular.ttf`) ครบถ้วน, มี `<tr>` ครบ 12 แถว (หัว 1 + ข้อมูล 11), และข้อความทั้งหมดตรงกับ `moo-deng.txt` 100%
- สร้างเอกสารสรุป `walkthrough.md` ให้เก็บไว้อ่านทบทวน

---

### รอบที่ 14 — ถามเรื่อง Export แชทไปอีกเครื่อง
**User:**
> `/plan` เราจะสามารถ export แชทนี้ที่คุยไปใส่ในคอมอีกเครื่องได้มั้ย พอดีจะย้ายงานไปทำอีกเครื่องต่อ

**Assistant:**
- อธิบายว่า Antigravity CLI ยังไม่มี `/export` หรือ Cloud Sync สำหรับย้ายแชทข้ามเครื่องโดยตรง เนื่องจากเก็บประวัติแชทแบบ Local และผูกกับ Path/User ของเครื่อง
- แนะนำวิธีที่ดีที่สุดคือ Export เป็นไฟล์ Markdown สรุปบทสนทนา + บทเรียนใส่ไปกับโฟลเดอร์งาน แล้วให้ Agent บนคอมอีกเครื่องอ่านเพื่อทำต่อได้ทันที

---

### รอบที่ 15 — สร้างไฟล์ Export ฉบับนี้
**User:**
> `/plan` แปลงแชทนี้ทั้งบทสนทนา + บทเรียนทั้งหมดออกเป็นไฟล์ Markdown เลย

**Assistant:**
- สร้างไฟล์ [lab2-moodeng-chat-and-notes.md](lab2-moodeng-chat-and-notes.md) ฉบับนี้เรียบร้อยแล้ว
