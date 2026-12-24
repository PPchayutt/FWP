# คัมภีร์สรุปบทเรียนและเตรียมสอบปฏิบัติ — Lab 2 (ข้อ 1, ข้อ 2, ข้อ 3)

> **วิชา:** Fundamental Web Programming — เรื่อง Client-side Web Development with HTML and CSS  
> **วัตถุประสงค์:** ใช้เป็น **ชีททบทวนก่อนสอบปฏิบัติ (เริ่มเขียนตั้งแต่ 0)** และใช้เป็น **บริบทส่งต่อให้ AI (Handoff Context)** เวลาทำ Lab 3 หรือย้ายไปทำงานบนคอมเครื่องอื่น

---

## 1. คู่มือส่งต่อให้ AI บนแชทใหม่ / คอมเครื่องอื่น (Handoff Context)

หากเปิดแชทใหม่หรือย้ายโฟลเดอร์งานไปคอมเครื่องอื่น ระบบจะโหลดกติกาการสอนอัตโนมัติจากไฟล์ [../AGENTS.md](../AGENTS.md) อยู่แล้ว หรือสามารถส่งข้อความนี้ให้ Agent อ่านเพื่อรับบริบทเดิมทันที:

```text
ช่วยอ่านไฟล์ ../AGENTS.md และ lab2-study-cheat-sheet.md เพื่อรับบริบทพื้นฐานและกติกาการสอนของเราด้วย
ตั้งแต่ Lab 3 เป็นต้นไปให้สอนแบบ Guide-First + Progressive Hints (บอกแค่แนวคิด โครงสร้าง และชื่อแท็ก/Property ห้ามเฉลยโค้ดเต็มทันที ให้เราลองเขียนเองตั้งแต่ 0 ก่อน ถ้าติดค่อยใบ้ทีละระดับ) เพื่อเตรียมสอบปฏิบัติ
ตอนนี้ Lab 2 เสร็จสมบูรณ์ครบทั้ง Inclass และแบบฝึกหัดข้อ 1, 2, 3 แล้ว เดี๋ยวเราจะทำโจทย์ถัดไปต่อ
```

### สถานะไฟล์งานทั้งหมดในโฟลเดอร์ `lab2/`
- **`1/` (Lab 2-1 — แกลเลอรีอาหารไทย 9 เมนูแบบกริด 3×3):** [1/index.html](1/index.html), [1/style.css](1/style.css), `1/images/` (9 รูป), `1/fonts/IBMPlexSansThai-Regular.ttf`
- **`2/` (Lab 2-2 — ตารางยอดขายอุปกรณ์คอมพิวเตอร์ 10 รายการ + กราฟแท่งแนวนอน):** [2/index.html](2/index.html), [2/style.css](2/style.css), `2/fonts/IBMPlexSansThai-Regular.ttf`
- **`3/` (Lab 2-3 — ปฏิทินเดือนมิถุนายน 2570 กึ่งกลางหน้าจอ):** [3/index.html](3/index.html), [3/style.css](3/style.css), `3/fonts/IBMPlexSansThai-Regular.ttf`
- **`Inclass/` (Lab 2 ในห้อง — หน้าเว็บ Moo Deng):** [Inclass/index.html](Inclass/index.html), [Inclass/style.css](Inclass/style.css), [Inclass/lab2-moodeng-chat-and-notes.md](Inclass/lab2-moodeng-chat-and-notes.md)

---

## 2. ชีทสรุปบทเรียนสำคัญสำหรับสอบปฏิบัติ (เริ่มจาก 0)

### บทที่ 1: โครงสร้างตั้งต้นที่ต้องพิมพ์เองให้ได้ทุกข้อ (`index.html` + `style.css`)

#### โครงสร้าง HTML5 พื้นฐาน (`index.html`)
```html
<!doctype html>
<html lang="th"> <!-- ใช้ "th" สำหรับเว็บภาษาไทย หรือ "en" สำหรับเว็บภาษาอังกฤษ -->
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ชื่อแท็บหน้าเว็บ</title>
    <link rel="stylesheet" href="style.css" /> <!-- ชื่อไฟล์ต้องตรงกับไฟล์จริงเป๊ะ! -->
  </head>
  <body>
    <!-- เนื้อหาที่แสดงบนหน้าจอทั้งหมดอยู่ที่นี่ -->
  </body>
</html>
```
- **VS Code Shortcut ตอนสอบ:** พิมพ์ `!` แล้วกด `Tab` หรือ `Enter` เพื่อสร้างโครง HTML5 จากนั้น **อย่าลืมเติม `<link rel="stylesheet" href="style.css" />`** เข้าไปใน `<head>` ด้วยตนเอง

#### โครงสร้าง CSS ตั้งต้น (`style.css`)
```css
@font-face {
  font-family: "IBMPlexSansThai"; /* กฎเหล็ก: ใส่ชื่อเดียวเท่านั้น ห้ามมี , sans-serif */
  src: url("fonts/IBMPlexSansThai-Regular.ttf") format("truetype");
}

* {
  box-sizing: border-box; /* กันไม่ให้ padding และ border ดันกล่องบวมจนล้นแถว */
}

body {
  font-family: "IBMPlexSansThai", sans-serif; /* ตอนเรียกใช้ใน body ค่อยใส่ฟอนต์สำรองได้ */
}
```
- **Comment ใน CSS:** ใช้ `/* ข้อความ */` เท่านั้น **ห้ามใช้ `//`**
- **ค่า `format(...)` ของ `@font-face`:** `.ttf` → `format("truetype")`, `.otf` → `format("opentype")`, `.woff2` → `format("woff2")`

---

### บทที่ 2: การจัด Layout ด้วย CSS Grid และแกลเลอรีการ์ด (จาก Lab 2-1)

1. **Mental Model — มองภาพโจทย์เป็น "กล่องซ้อนกล่อง":**
   - กล่องแม่ 1 กล่อง (`<div class="gallery">`) → ครอบกล่องลูกที่หน้าตาเหมือนกันหลายใบ (`<div class="card">`) → เนื้อหาข้างใน (`<h2>` + `<img>`)
2. **CSS Grid (จัดแบบ 2 มิติ — มีทั้งแถวและคอลัมน์พร้อมกัน):**
   ```css
   .gallery {
     display: grid;
     grid-template-columns: repeat(3, 1fr); /* 3 คอลัมน์กว้างเท่ากัน (1fr = 1 ส่วนเท่ากัน) */
     gap: 14px;                             /* ช่องไฟระหว่างการ์ดทั้งซ้าย-ขวาและบน-ล่าง */
   }
   ```
   - มีลูก 9 ใบ → จัดเป็น **3×3 อัตโนมัติ** / มีลูก 6 ใบ → จัดเป็น **3×2 อัตโนมัติ** โดยไม่ต้องแบ่งแถวใน HTML
   - ปรับจำนวนคอลัมน์ได้ทันที: `repeat(2, 1fr)` (2 คอลัมน์), `repeat(4, 1fr)` (4 คอลัมน์), `1fr 2fr` (ซ้าย 1 ส่วน ขวา 2 ส่วน)
3. **สูตรรูปภาพขนาดเท่ากันทุกใบไม่ยืดเบี้ยว:**
   ```css
   .card img {
     width: 100%;        /* กว้างเต็มกรอบการ์ด ไม่ล้นคอลัมน์ */
     aspect-ratio: 3/2;  /* ล็อกสัดส่วนกรอบรูปให้เท่ากันทุกใบ */
     object-fit: cover;  /* ครอปส่วนเกินอย่างสวยงามแทนการบีบ/ยืดภาพ */
     display: block;     /* ตัดช่องว่างจิ๋วใต้รูปของ inline element */
   }
   ```
4. **สูตร Shorthand ของ `padding` / `margin` (1–4 ค่า):**
   - **1 ค่า:** `24px` → ทั้ง 4 ด้านเท่ากัน
   - **2 ค่า:** `32px 24px` → บน-ล่าง | ซ้าย-ขวา
   - **3 ค่า:** `18px 20px 22px` → บน | ซ้าย-ขวา | ล่าง
   - **4 ค่า:** `0 0 8px 0` → บน → ขวา → ล่าง → ซ้าย *(ตามเข็มนาฬิกาเริ่มจาก 12 นาฬิกา)*

---

### บทที่ 3: ตารางข้อมูล, CSS Flexbox และกราฟแท่งแนวนอนด้วย CSS ล้วน (จาก Lab 2-2)

1. **โครงสร้างกราฟแท่ง 2 ชั้น + Multi-class:**
   ```html
   <div class="bar-track">
     <div class="bar-fill bar-1">160</div>
   </div>
   ```
   - **Multi-class (`class="bar-fill bar-1"`):** แท็กเดียวใส่หลาย class คั่นด้วยเว้นวรรค → `bar-fill` เก็บสไตล์ร่วมของทุกแท่ง ส่วน `bar-1` ถึง `bar-10` แยกเฉพาะ `width` และ `background-color`
2. **สูตรคำนวณความยาวแท่งกราฟ (`width: %`):**
   $$\text{width (\%)} = \frac{\text{ยอดขายของสินค้านั้น}}{\text{ยอดขายสูงสุด}} \times 100$$
3. **CSS Flexbox (จัดแบบ 1 มิติ — จัดตำแหน่งตัวเลขในแท่งกราฟ):**
   ```css
   .bar-track {
     width: 100%;
     height: 28px;
     background-color: #e0e0e0;
     border-radius: 999px; /* ทริคทรงแคปซูล (Pill Shape) โค้งครึ่งวงกลมเป๊ะ */
     overflow: hidden;
   }

   .bar-fill {
     height: 100%;
     border-radius: 999px;
     color: #ffffff;
     font-size: 14px;
     font-weight: 700;
     display: flex;             /* เปิด Flexbox */
     align-items: center;       /* กึ่งกลางแนวตั้ง (บน-ล่าง) */
     justify-content: flex-end; /* ชิดขวา (flex-start = ซ้าย, center = กลาง, flex-end = ขวา) */
     padding-right: 12px;
     min-width: 40px;           /* กันแท่งที่สั้นมากแคบจนตัวเลขล้น */
   }
   ```
4. **เงาตารางและไฮไลต์แถวเมื่อชี้เมาส์:**
   - `box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);` → เลื่อน X `0`, เลื่อน Y `2px`, ฟุ้ง `10px`, สีดำโปร่งแสง `8%`
   - `tbody tr:hover` + `transition: background-color 0.2s ease;` → เปลี่ยนสีนุ่มนวลเฉพาะแถวข้อมูล ไม่กระทบ `<thead>`

---

### บทที่ 4: การจัดกึ่งกลางหน้าจอ 100% และเทคนิคตารางปฏิทิน (จาก Lab 2-3)

1. **สูตรทองคำจัดกล่องให้อยู่ "กึ่งกลางหน้าจอเป๊ะ" ทั้งแนวนอน + แนวตั้ง:**
   ```css
   body {
     margin: 0;               /* ล้างขอบเริ่มต้น 8px กันเกิด Scrollbar เกิน */
     min-height: 100vh;       /* สูงอย่างน้อย 100% ของความสูงหน้าจอ (Viewport Height) */
     padding: 24px;
     display: flex;
     justify-content: center; /* กึ่งกลางแนวนอน (ซ้าย-ขวา) */
     align-items: center;     /* กึ่งกลางแนวตั้ง (บน-ล่าง) */
   }
   ```
   - **ทริคคู่กัน:** กล่องลูกที่อยู่ใน `body { display: flex; }` ควรใส่ **`width: 100%; max-width: 580px;`** คู่กัน เพื่อไม่ให้กล่องหดเล็กเท่าเนื้อหา
2. **ทริคมุมโค้งสำหรับตาราง (`border-radius` + `overflow: hidden`):**
   - ห่อ `<table>` ไว้ใน `<div class="calendar">` ที่กำหนด `border-radius: 12px; overflow: hidden;` เพื่อตัดมุมเหลี่ยมของแถบหัวและขอบตารางให้โค้งมนเนียนทั้ง 4 มุม
3. **เทคนิคตารางปฏิทินระดับห้องสอบ:**
   - **`table-layout: fixed;`** (บน `table`) → บังคับให้ทั้ง 7 คอลัมน์กว้างเท่ากันเป๊ะ (`100% ÷ 7`) แม้คำว่า `พฤหัสบดี` จะยาวกว่า `พุธ`
   - **`vertical-align: top; text-align: left;`** (บน `td`) → ดันตัวเลขวันที่ขึ้นไปชิดมุมบนซ้ายของช่อง
   - **`:last-child`** → ลบ `border-right: none;` ของคอลัมน์สุดท้ายไม่ให้เส้นซ้อนกับกรอบนอก
   - **`:not(.other-month):hover`** → ไฮไลต์เฉพาะวันในเดือนปัจจุบัน ยกเว้นวันนอกเดือน
4. **เลือกใช้ `<table>` vs `CSS Grid` ในห้องสอบ:**
   - **ตารางที่มีเส้นแบ่งช่องชัดๆ** (ปฏิทินแบบตาราง, ตารางเวลา, ตารางข้อมูล) → ใช้ **`<table>`** + `border-collapse: collapse;` + `table-layout: fixed;`
   - **การ์ดเรียงหลายแถวหลายคอลัมน์** (แกลเลอรี, การ์ดสินค้า) → ใช้ **`CSS Grid`** (`repeat(n, 1fr)` + `gap`)

---

## 3. ตารางรวม CSS Selector & Pseudo-class ทั้งหมดที่ออกสอบบ่อย

| รูปแบบ | ชื่อเรียก / ความหมาย | ตัวอย่างที่ใช้จริงใน Lab 2 |
| :--- | :--- | :--- |
| `*` | Universal Selector — เลือกทุกแท็กบนหน้าเว็บ | `* { box-sizing: border-box; }` |
| `tag` | Element Selector — เลือกตามชื่อแท็ก HTML | `body`, `h1`, `table`, `th`, `td` |
| `.class` | Class Selector — เลือกตามชื่อคลาส (ใช้ซ้ำได้หลายอัน) | `.gallery`, `.card`, `.other-month` |
| `A B` (เว้นวรรค) | **Descendant Selector** — เลือก `B` ที่อยู่ **ข้างใน** `A` | `.card h2`, `.card img`, `tbody tr` |
| `A, B` (ลูกน้ำ) | **Group Selector** — เลือก **ทั้งคู่** พร้อมกัน | `th, td`, `th:last-child, td:last-child` |
| `class="A B"` | **Multi-class** — แท็กเดียวใช้สไตล์รวมกันจากหลายคลาส | `<div class="bar-fill bar-1">` |
| `:first-child` / `:last-child` | เลือกลูกคนแรก / ลูกคนสุดท้ายในกลุ่ม | `td:first-child`, `td:last-child` |
| `:nth-child(n)` | เลือกลูกลำดับที่ `n` (1, 2, 3, ...) | `td:nth-child(2)` |
| `:hover` | เมื่อผู้ใช้เอาเมาส์ชี้ | `tbody tr:hover` |
| `:not(X)` | ยกเว้น element ที่ตรงเงื่อนไข `X` | `tbody td:not(.other-month):hover` |

---

## 4. Checklist 1 นาทีสุดท้ายก่อนกดส่งในห้องสอบ

1. **เช็กชื่อไฟล์เชื่อม:** `<link rel="stylesheet" href="style.css" />` ชื่อตรงกับไฟล์จริงเป๊ะทุกตัวอักษร
2. **เช็ก Path รูปและฟอนต์:** `src="images/..."` และ `url("fonts/...")` สะกดตรงทั้งตัวพิมพ์ใหญ่-เล็ก เว้นวรรค และนามสกุลไฟล์
3. **เช็กกฎ `@font-face`:** ข้างใน `@font-face` ห้ามใส่ `, sans-serif` (ใส่เฉพาะใน `body`)
4. **เช็กข้อกำหนดโจทย์ทุกคำ:** เช่น "จำนวน 10 รายการ", "ปี 2570", "วันที่ไม่ใช่ของเดือนนั้นสีต่างจากวันปกติ", "ต้องอยู่ตรงกลางจอเท่านั้น"
5. **เช็ก DevTools (`F12`):** เปิดแท็บ **Console / Network** แล้วกด `F5` ยืนยันว่าไม่มี Error 404 (สีแดง)

---

## 5. โค้ดฉบับสมบูรณ์ทั้ง 3 ข้อ (สำหรับอ่านทบทวน)

### 5.1 Lab 2-1: Food Gallery 3×3 (`1/`)

#### `1/index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lab2-1</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div class="gallery">
      <div class="card">
        <h2>Gaeng Jued</h2>
        <img src="images/Gaeng Jued.jpg" alt="Gaeng Jued" />
      </div>
      <div class="card">
        <h2>Gaeng Som</h2>
        <img src="images/Gaeng Som.jpg" alt="Gaeng Som" />
      </div>
      <div class="card">
        <h2>Gaeng Keow Wan Gai</h2>
        <img src="images/Gaeng Keow Wan Gai.jpg" alt="Gaeng Keow Wan Gai" />
      </div>
      <div class="card">
        <h2>Massaman Gai</h2>
        <img src="images/Massaman Gai.jpg" alt="Massaman Gai" />
      </div>
      <div class="card">
        <h2>Panang Curry</h2>
        <img src="images/Panang Curry.jpg" alt="Panang Curry" />
      </div>
      <div class="card">
        <h2>Tom Jap Chai</h2>
        <img src="images/Tom Jap Chai.jpg" alt="Tom Jap Chai" />
      </div>
      <div class="card">
        <h2>Tom Kha Gai</h2>
        <img src="images/Tom Kha Gai.jpg" alt="Tom Kha Gai" />
      </div>
      <div class="card">
        <h2>Tom Saap</h2>
        <img src="images/Tom Saap.jpg" alt="Tom Saap" />
      </div>
      <div class="card">
        <h2>Tom Yum Goong</h2>
        <img src="images/Tom Yum Goong.jpg" alt="Tom Yum Goong" />
      </div>
    </div>
  </body>
</html>
```

#### `1/style.css`
```css
@font-face {
  font-family: "IBMPlexSansThai";
  src: url("fonts/IBMPlexSansThai-Regular.ttf") format("truetype");
}

* {
  box-sizing: border-box;
}

body {
  font-family: "IBMPlexSansThai", sans-serif;
  background-color: #ffffff;
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.card {
  background-color: #000000;
  border-radius: 8px;
  padding: 18px 20px 22px;
}

.card h2 {
  color: #ffffff;
  font-size: 22px;
  font-weight: 400;
  margin: 0 0 8px 0;
}

.card img {
  width: 100%;
  aspect-ratio: 3/2;
  object-fit: cover;
  display: block;
}
```

---

### 5.2 Lab 2-2: ตารางรายงานยอดขาย 10 รายการ + กราฟแท่งแนวนอน (`2/`)

#### `2/index.html`
```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lab2-2</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>รายงานยอดขายอุปกรณ์คอมพิวเตอร์</h1>
    <table>
      <thead>
        <tr>
          <th>อุปกรณ์คอมพิวเตอร์</th>
          <th>ยอดขาย (ชิ้น)</th>
          <th>กราฟแท่ง</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>CPU</td>
          <td>160</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-1">160</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>Mainboard</td>
          <td>140</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-2">140</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>Graphic Card</td>
          <td>180</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-3">180</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>RAM</td>
          <td>200</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-4">200</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>Sound Card</td>
          <td>50</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-5">50</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>Case</td>
          <td>110</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-6">110</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>Power Supply</td>
          <td>120</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-7">120</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>Cooling System</td>
          <td>90</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-8">90</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>SSD</td>
          <td>190</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-9">190</div>
            </div>
          </td>
        </tr>
        <tr>
          <td>HDD</td>
          <td>70</td>
          <td>
            <div class="bar-track">
              <div class="bar-fill bar-10">70</div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>
```

#### `2/style.css`
```css
@font-face {
  font-family: "IBMPlexSansThai";
  src: url("fonts/IBMPlexSansThai-Regular.ttf") format("truetype");
}

* {
  box-sizing: border-box;
}

body {
  font-family: "IBMPlexSansThai", sans-serif;
  background-color: #f5f6f8;
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 24px;
  color: #333333;
}

h1 {
  text-align: center;
  margin: 0 0 24px 0;
  font-size: 28px;
}

table {
  width: 100%;
  border-collapse: collapse;
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

thead {
  background-color: #0066cc;
  color: #ffffff;
}

th,
td {
  padding: 14px 16px;
  border: 1px solid #e5e7eb;
}

th {
  text-align: center;
}

td:nth-child(1) {
  width: 28%;
}

td:nth-child(2) {
  width: 18%;
  text-align: center;
  font-weight: 700;
}

td:nth-child(3) {
  width: 54%;
}

.bar-track {
  width: 100%;
  height: 28px;
  background-color: #e0e0e0;
  border-radius: 999px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 12px;
  min-width: 40px;
}

.bar-1 {
  width: 80%;
  background-color: #4caf50;
}

.bar-2 {
  width: 70%;
  background-color: #2196f3;
}

.bar-3 {
  width: 90%;
  background-color: #ff9800;
}

.bar-4 {
  width: 100%;
  background-color: #9c27b0;
}

.bar-5 {
  width: 25%;
  background-color: #f44336;
}

.bar-6 {
  width: 55%;
  background-color: #009688;
}

.bar-7 {
  width: 60%;
  background-color: #3f51b5;
}

.bar-8 {
  width: 45%;
  background-color: #e91e63;
}

.bar-9 {
  width: 95%;
  background-color: #00acc1;
}

.bar-10 {
  width: 35%;
  background-color: #ff5722;
}

tbody tr {
  transition: background-color 0.2s ease;
}

tbody tr:hover {
  background-color: #f0f7ff;
}
```

---

### 5.3 Lab 2-3: ปฏิทินเดือนมิถุนายน 2570 กึ่งกลางหน้าจอ (`3/`)

#### `3/index.html`
```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lab2-3</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div class="calendar">
      <div class="calendar-header">มิถุนายน 2570</div>
      <table>
        <thead>
          <tr>
            <th>อาทิตย์</th>
            <th>จันทร์</th>
            <th>อังคาร</th>
            <th>พุธ</th>
            <th>พฤหัสบดี</th>
            <th>ศุกร์</th>
            <th>เสาร์</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="other-month">30</td>
            <td class="other-month">31</td>
            <td>1</td>
            <td>2</td>
            <td>3</td>
            <td>4</td>
            <td>5</td>
          </tr>
          <tr>
            <td>6</td>
            <td>7</td>
            <td>8</td>
            <td>9</td>
            <td>10</td>
            <td>11</td>
            <td>12</td>
          </tr>
          <tr>
            <td>13</td>
            <td>14</td>
            <td>15</td>
            <td>16</td>
            <td>17</td>
            <td>18</td>
            <td>19</td>
          </tr>
          <tr>
            <td>20</td>
            <td>21</td>
            <td>22</td>
            <td>23</td>
            <td>24</td>
            <td>25</td>
            <td>26</td>
          </tr>
          <tr>
            <td>27</td>
            <td>28</td>
            <td>29</td>
            <td>30</td>
            <td class="other-month">1</td>
            <td class="other-month">2</td>
            <td class="other-month">3</td>
          </tr>
        </tbody>
      </table>
    </div>
  </body>
</html>
```

#### `3/style.css`
```css
@font-face {
  font-family: "IBMPlexSansThai";
  src: url("fonts/IBMPlexSansThai-Regular.ttf") format("truetype");
}

* {
  box-sizing: border-box;
}

body {
  font-family: "IBMPlexSansThai", sans-serif;
  background-color: #f5f6f8;
  margin: 0;
  min-height: 100vh;
  padding: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calendar {
  width: 100%;
  max-width: 580px;
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #d1d5db;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.calendar-header {
  background-color: #1976d2;
  color: #ffffff;
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  padding: 18px;
}

table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

th {
  background-color: #eef1f5;
  color: #111827;
  font-size: 15px;
  font-weight: 700;
  text-align: center;
  padding: 12px 4px;
  border-bottom: 1px solid #cccccc;
  border-right: 1px solid #e0e4e8;
}

td {
  height: 70px;
  padding: 8px 10px;
  vertical-align: top;
  text-align: left;
  font-size: 20px;
  font-weight: 700;
  color: #000000;
  border-top: 1px solid #cccccc;
  border-right: 1px solid #cccccc;
}

th:last-child,
td:last-child {
  border-right: none;
}

.other-month {
  color: #a0a0a0;
  font-weight: 400;
  background-color: #f9fafb;
}

tbody td {
  transition: background-color 0.2s ease;
}

tbody td:not(.other-month):hover {
  background-color: #e8f2fc;
  cursor: pointer;
}
```
