# คัมภีร์สรุปบทเรียนและเตรียมสอบปฏิบัติ — Lab 3 (ข้อ 1, ข้อ 2, ข้อ 3)

> **วิชา:** Fundamental Web Programming — เรื่อง Front-end Development with JavaScript  
> **วัตถุประสงค์:** ใช้เป็น **ชีททบทวนก่อนสอบปฏิบัติ (เริ่มเขียนตั้งแต่ 0)** และใช้เป็น **บริบทส่งต่อให้ AI (Handoff Context)** เวลาทำ Lab 4 เป็นต้นไป หรือย้ายไปทำงานบนคอมเครื่องอื่น

---

## 1. คู่มือส่งต่อให้ AI บนแชทใหม่ / คอมเครื่องอื่น (Handoff Context)

หากเปิดแชทใหม่หรือย้ายโฟลเดอร์งานไปคอมเครื่องอื่น ระบบจะโหลดกติกาการสอนอัตโนมัติจากไฟล์ [../AGENTS.md](../AGENTS.md) อยู่แล้ว หรือสามารถส่งข้อความนี้ให้ Agent อ่านเพื่อรับบริบทเดิมทันที:

```text
ช่วยอ่านไฟล์ ../AGENTS.md และ ../lab3/lab3-study-cheat-sheet.md เพื่อรับบริบทพื้นฐานและกติกาการสอนของเราด้วย
ให้สอนแบบ Guide-First + Progressive Hints (ซอยงานเป็นรอบจิ๋วๆ อธิบายตรงๆ ในแชท ไม่ต้องใช้ /artifact ห้ามเฉลยโค้ดเต็มทันที ให้เราลองเขียนเองตั้งแต่ 0 ก่อน ถ้าติดค่อยใบ้ทีละระดับ และยกตัวอย่างสมมติคนละเรื่องเวลาเจอ syntax ใหม่) เพื่อเตรียมสอบปฏิบัติ
ตอนนี้ Lab 3 เสร็จสมบูรณ์ครบทั้ง Inclass และแบบฝึกหัดข้อ 1, 2, 3 แล้ว เดี๋ยวเราจะทำโจทย์ถัดไปต่อ
```

### สถานะไฟล์งานทั้งหมดในโฟลเดอร์ `lab3/`
- **`1/` (Lab 3-1 — ฟอร์มรายละเอียดสินค้าคอมพิวเตอร์ + Form Validation 11 ช่อง):** [1/index.html](1/index.html), [1/style.css](1/style.css), [1/script.js](1/script.js), `1/fonts/IBMPlexSansThai-Regular.ttf`
- **`2/` (Lab 3-2 — สุ่มแสดงตัวเลข 6 หลักด้วยรูปภาพ 0–9):** [2/index.html](2/index.html), [2/style.css](2/style.css), [2/script.js](2/script.js), `2/images/0.png`–`9.png`, `2/fonts/IBMPlexSansThai-Regular.ttf`
- **`3/` (Lab 3-3 — ตารางสุ่มคะแนนนักศึกษา 8 คนช่วง 40–100 + คำนวณเกรด A–F):** [3/index.html](3/index.html), [3/style.css](3/style.css), [3/script.js](3/script.js), `3/fonts/IBMPlexSansThai-Regular.ttf`
- **`Inclass-1/` & `Inclass-2/` (Lab 3 ในห้อง — JS เบื้องต้น & Form Validator):** [Inclass-1/index.html](Inclass-1/index.html), [Inclass-2/index.html](Inclass-2/index.html), [Inclass-2/style.css](Inclass-2/style.css), [Inclass-2/validator.js](Inclass-2/validator.js), [Inclass-2/SUMMARY.md](Inclass-2/SUMMARY.md)

---

## 2. ชีทสรุปบทเรียนสำคัญสำหรับสอบปฏิบัติ (เริ่มจาก 0)

### บทที่ 1: การเชื่อม JavaScript และลำดับการโหลดหน้าเว็บ (`<script>` & `onload`)

#### โครงสร้าง HTML5 ตั้งต้นที่มีทั้ง CSS + JS (`index.html`)
```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ชื่อแท็บหน้าเว็บ</title>
    <link rel="stylesheet" href="style.css" />
    <script src="script.js"></script>
  </head>
  <body onload="ชื่อฟังก์ชันเริ่มต้น()">
    <!-- เนื้อหาหน้าเว็บ -->
  </body>
</html>
```

#### กฎเหล็กกัน Error `Cannot set properties of null` (ออกสอบบ่อยมาก!)
เบราว์เซอร์อ่านไฟล์ HTML **จากบนลงล่าง** ถ้าวาง `<script src="script.js"></script>` ไว้ใน `<head>` แล้วใน `script.js` มีคำสั่งที่สั่งรันทันที (เช่น เรียก `document.getElementById(...)`) จะเกิด Error เพราะแท็กใน `<body>` ยังสร้างไม่เสร็จ — แก้ได้ **3 วิธีหลัก**:
1. **ใช้ `<body onload="ชื่อฟังก์ชัน()">`** *(สไตล์ที่ใช้ใน Lab 3-2 และ Lab 3-3)* → คง `<script src="script.js"></script>` ไว้ใน `<head>` ตามเดิม แล้วให้ `<body>` โหลดเสร็จก่อนค่อยรันฟังก์ชันอัตโนมัติ
2. **ใช้ `window.onload` หรือ `DOMContentLoaded` ใน `script.js`** *(ไม่ต้องแก้ HTML เลย)*:
   ```js
   window.onload = myInitFunction; // กฎเหล็ก: ห้ามใส่วงเล็บ () ต่อท้าย!

   // หรือท่ามาตรฐานยุคใหม่
   document.addEventListener("DOMContentLoaded", function () {
     myInitFunction();
   });
   ```
3. **ย้าย `<script src="script.js"></script>` ลงก่อนปิด `</body>`** *(หรือเติม `defer` เป็น `<script src="script.js" defer></script>`)*

#### ข้อควรจำ CSS สำหรับแท็กฟอร์มและปุ่ม
- แท็ก **`input`, `select`, `textarea`, `button`** **ไม่สืบทอด `font-family` จาก `body`** ต้องระบุ `font-family: "IBMPlexSansThai", sans-serif;` ให้แท็กเหล่านี้โดยตรงทุกครั้ง!

---

### บทที่ 2: ฟอร์ม 2 คอลัมน์ และ JavaScript Form Validation (จาก Lab 3-1)

#### 1. Layout ฟอร์ม 2 คอลัมน์ + ช่องพาดเต็มแถว + ปุ่มยืดไม่เท่ากัน
- **ห้ามสลับ `id` กับ `class`:**
  - `class`: ใช้ซ้ำได้หลายกล่อง และทำ Multi-class ได้ เช่น `class="form-group full-width"`
  - `id`: ห้ามซ้ำในหน้าเดียว ใช้เชื่อม `<label for="...">` และ `document.getElementById("...")` *(แยกตัวพิมพ์เล็ก-ใหญ่เป๊ะ!)*
- **CSS Grid 2 คอลัมน์ + แถวเต็ม:**
  ```css
  #productForm {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .full-width {
    grid-column: 1 / -1; /* พาดยาวตั้งแต่เส้นแรกถึงเส้นสุดท้ายของกริด */
  }
  ```
- **แถบปุ่มยืดไม่เท่ากันด้วย Flexbox:**
  ```css
  .button-group {
    display: flex;
    gap: 12px;
  }
  .btn-submit { flex: 1; } /* ใส่ flex: 1 เฉพาะปุ่มซ้ายให้ยืดเต็มพื้นที่ว่าง ปุ่มขวาจะกะทัดรัดพอดีคำ */
  ```

#### 2. แพตเทิร์น 4 ขั้นของฟังก์ชันตรวจแต่ละช่อง (จำไปเขียนได้ทุกโจทย์!)
```js
function checkExample() {
  let val = document.getElementById("fieldId").value.trim(); // 1. อ่านค่า + ตัดช่องว่างหัวท้าย
  let err = document.getElementById("field-err");            // 2. จับจุดแสดง Error (<span>)

  if (เงื่อนไขที่ผิด) {                                      // 3. ถ้าผิด: ขึ้นข้อความ + return false
    err.textContent = "ข้อความแจ้งเตือน";
    return false;
  } else {                                                   // 4. ถ้าถูก: ล้างข้อความ + return true
    err.textContent = "";
    return true;
  }
}
```
- **เช็กช่วงความยาว / ช่วงตัวเลข:** ใช้ **`||` (หรือ)** เพื่อตรวจว่าหลุดขอบล่างหรือหลุดขอบบน เช่น `len < 3 || len > 100` หรือ `num < 4 || num > 1024`
- **เช็ก `<select>`:** ตั้ง `<option value="00">-- เลือก... --</option>` แล้วเช็ก `if (val === "00")` (ผูกทั้ง `onchange` และ `onblur`)

#### 3. Regular Expression (RegEx) ฉบับห้องสอบ
- เขียนครอบด้วย `/.../` **ห้ามใส่เครื่องหมายคำพูด `"..."`**
- แม่พิมพ์ต้องอยู่ข้างหน้า `.test(...)` เสมอ: **`!regex.test(ข้อความ)`** *(ไม่ใช่ `ข้อความ.test(regex)`!)*
- **3 แม่พิมพ์หลักจาก Lab 3-1:**
  | ต้องการตรวจอะไร | แม่พิมพ์ RegEx | หมายเหตุสำคัญ |
  | :--- | :--- | :--- |
  | อังกฤษ + ตัวเลข + ขีดกลาง `4–20` ตัว | `/^[A-Za-z0-9-]{4,20}$/` | `^` เริ่มต้นสตริง, `$` จบสตริง (กันแอบพิมพ์ตัวอื่นต่อท้าย) |
  | ราคา ทศนิยมไม่เกิน 2 ตำแหน่ง | `/^\d+(\.\d{1,2})?$/` | เช็กคู่กับ `Number(price) <= 0` เพื่อกันราคา 0 บาท |
  | จำนวนเต็มไม่ติดลบ (เช่น RAM, สต็อก) | `/^\d+$/` | เช็กคู่กับ `Number(val)` — ดักค่าว่าง `""`, ทศนิยม `16.5`, ตัวอักษร, เลขติดลบ แต่ยังยอมให้เลข `0` ผ่านได้! |

#### 4. รวมตรวจทั้งฟอร์มแบบกัน Short-circuit (`validateForm`) + ล้างฟอร์ม (`clearForm`)
- **ปัญหา Short-circuit:** ถ้าเขียน `if (checkA() && checkB() && checkC())` เมื่อ `checkA()` เป็น `false` JavaScript จะหยุดทันทีไม่ยอมรัน `checkB()`, `checkC()` → Error แดงจะขึ้นแค่ช่องแรก!
- **วิธีแก้:** เรียกฟังก์ชันตรวจครบทุกช่องเก็บลงตัวแปรก่อน แล้วค่อยเอามา `&&` รวมกันทีหลัง:
  ```js
  let isA = checkA();
  let isB = checkB();
  if (isA && isB) {
    alert("บันทึกข้อมูลสำเร็จ!");
  }
  ```
- **ล้างฟอร์ม + ล้าง Error ทั้งหมด (`clearForm`):**
  - ล้างค่าในฟอร์ม: `document.getElementById("productForm").reset();` *(ห้ามลืมวงเล็บ `()`!)*
  - ล้างทุก `<span class="error-msg">` รวดเดียวด้วย `getElementsByClassName` + ลูป `for`:
    ```js
    let errors = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errors.length; i++) {
      errors[i].textContent = "";
    }
    ```

---

### บทที่ 3: การสุ่มเลข `0–9`, Array และสร้าง Element ด้วย `innerHTML` (จาก Lab 3-2)

1. **แยก 2 หน้าที่ออกจากกันให้ขาด (จุดที่เคยสับสน!):**
   - **`for (let i = 0; i < 6; i++)`** → คุม **"จำนวนรอบ / จำนวนรูปที่ต้องสร้าง (6 รูป)"**
   - **`Math.floor(Math.random() * 10)`** → คุม **"เลขที่สุ่มได้ในแต่ละรอบ (`0` ถึง `9`)"**
2. **ไล่การทำงานของสูตรสุ่ม `0` ถึง `N - 1` ทีละขั้น:**
   - `Math.random()` → สุ่มเลขทศนิยมในช่วง **`0` ถึง `0.99999...`** *(ไม่มีวันถึง `1`)*
   - `* 10` (หรือ `* numPaths.length`) → ขยายช่วงเป็น **`0` ถึง `9.99999...`** *(ไม่มีวันถึง `10`)*
   - `Math.floor(...)` → ปัดเศษลงเป็นจำนวนเต็มเสมอ → ได้ **`0, 1, 2, 3, 4, 5, 6, 7, 8, 9`** *(พอดีกับ index 10 ตัวใน Array เป๊ะ!)*
3. **Template Literal (`` `...` ``) และสะสม HTML ก่อนยัดลง DOM:**
   - ใช้ backtick `` ` `` คู่กับ `${ตัวแปร}` เพื่อแทรกค่าลงในแท็ก HTML ได้สะอาดกว่าการต่อ `+` หลายต่อ
   - **ทริคประหยัดเวลาตอนสอบ:** ถ้าชื่อไฟล์รูปเรียงเป็น `0.png` ถึง `9.png` อยู่แล้ว จะใช้ Array `numPaths[randomIndex]` หรือต่อ path ตรงๆ เป็น `` `images/${num}.png` `` ก็ได้ทั้งคู่!

---

### บทที่ 4: สุ่มช่วง `min–max`, ตารางไดนามิก และการตัดเกรด (จาก Lab 3-3)

#### 1. สูตรทองคำสุ่มจำนวนเต็มช่วง `min` ถึง `max` (รวมขอบทั้งสองฝั่ง!)
```js
function getRandomScore(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```
- **Mental Model ให้จำได้ตลอดชีวิต:**
  - `(max - min + 1)` = **จำนวนตัวเลขทั้งหมดในช่วง** เช่น ช่วง `40–100` มีทั้งหมด `100 - 40 + 1 = 61` ตัว
  - `Math.floor(Math.random() * 61)` = ได้เลข `0` ถึง `60`
  - `+ min` (`+ 40`) = เลื่อนทั้งช่วงขึ้นไปเริ่มที่ `40` → ได้ **`40` ถึง `100` ครบทุกตัว!**

#### 2. กฎเหล็กล้างของเก่า 2 อย่างก่อนสุ่มสร้างตารางรอบใหม่ (กันแถวงอก!)
ทุกครั้งที่กดปุ่ม **"สุ่มคะแนนใหม่"** ก่อนจะเริ่มวนลูป `students.forEach(...)` ต้องล้างของเก่า **2 จุดเสมอ**:
```js
studentScores = [];      // 1. ล้าง Array ในหน่วยความจำ (ต้องประกาศด้วย let)
tableBody.innerHTML = ""; // 2. ล้างแถว HTML บนหน้าเว็บ (ใช้ = เขียนทับ ไม่ใช่ +=)
```
- **ถ้าลืมล้าง `tableBody.innerHTML`:** กดปุ่มทีนึงตารางจะงอกเพิ่มจาก 8 → 16 → 24 แถว (`+=` เอาไปต่อท้ายของเดิม)
- **ถ้าลืมล้าง `studentScores`:** คะแนนรอบเก่าจะค้างใน Array ทำให้ตอนกดคำนวณเกรดเอาคะแนนชุดเก่ามาคิดแทน!

#### 3. Array of Objects + `.forEach(...)` + `querySelectorAll(...)`
- เก็บข้อมูลแต่ละคนเป็น Object ใน Array: `studentScores.push({ id: index + 1, name: name, score: score, grade: "" });`
- ตอนสร้างแถวในตาราง ใส่ `class="grade-cell"` ที่ช่อง `<td>` ของเกรด และแสดง `-` ไว้ก่อน
- ตอนกดปุ่ม **"คำนวณเกรด"** ใช้ `document.querySelectorAll('.grade-cell')` จับช่องเกรดทั้ง 8 ช่อง แล้ววน `studentScores.forEach((student, index) => ...)` เพื่ออัปเดต `gradeCells[index].innerText = grade;`

#### 4. เงื่อนไขตัดเกรด (`if / else if / else`) และจุดดัก CSS ปุ่มหลายสี
- **ตัดเกรด:** เรียงจากคะแนนมากลงมาน้อยเสมอ (`>= 80` → `A`, `>= 70` → `B`, `>= 60` → `C`, `>= 50` → `D`, `else` → `F`) จะสั้นและไม่พลาดช่วงรอยต่อ
- **จุดดัก CSS Specificity ของปุ่มหลายสี:**
  - `.btn-grade` มี Specificity `(0, 1, 0)` ส่วน `button:hover` มี Specificity `(0, 1, 1)` (สูงกว่า!)
  - ดังนั้นถ้าแยกสีปุ่มด้วย `.btn-grade` (เขียว) กับ `.btn-random` (ส้ม) **ห้ามใส่ `background-color` ใน `button:hover`** ให้เหลือแค่ `opacity: 0.75;` ไม่งั้นเอาเมาส์ชี้แล้วทุกปุ่มจะเปลี่ยนเป็นสีเดียวกันหมด!

---

## 3. ตารางรวมคำสั่ง JavaScript & DOM ทั้งหมดที่ออกสอบบ่อย (Lab 3)

| คำสั่ง / รูปแบบ | หน้าที่ / การใช้งาน | ตัวอย่างที่ใช้จริงใน Lab 3 |
| :--- | :--- | :--- |
| `document.getElementById("id")` | จับแท็ก HTML 1 ตัวตาม `id` | `document.getElementById("tableBody")` |
| `document.getElementsByClassName("cls")` | จับกลุ่มแท็กตาม `class` (ต้องวนลูป `for`) | `document.getElementsByClassName("error-msg")` |
| `document.querySelectorAll(".cls")` | จับกลุ่มแท็กตาม CSS Selector (รองรับ index) | `document.querySelectorAll('.grade-cell')` |
| `.value` / `.trim()` | อ่านข้อความจากช่องกรอก / ตัดช่องว่างหัว-ท้าย | `document.getElementById("RAM").value.trim()` |
| `.textContent` / `.innerText` | ใส่หรือล้าง **ข้อความล้วน** ในแท็ก | `pnameerr.textContent = ""` / `gradeCells[i].innerText = grade` |
| `.innerHTML` (`=` vs `+=`) | แทรก **แท็ก HTML** (`=` เขียนทับ / `+=` ต่อท้าย) | `tableBody.innerHTML = "";` / `tableBody.innerHTML += row;` |
| `Number(str)` | แปลงข้อความตัวเลขเป็นชนิดตัวเลขจริง | `let num = Number(ram);` |
| `/pattern/.test(str)` | ตรวจข้อความกับ RegEx (คืนค่า `true`/`false`) | `if (!regex.test(productID))` |
| `Math.random()` / `Math.floor()` | สุ่มทศนิยม `[0, 1)` / ปัดเศษลงเป็นจำนวนเต็ม | `Math.floor(Math.random() * 10)` |
| `for` / `.forEach((item, idx) => ...)` | วนลูปตามจำนวนรอบ / วนทุกสมาชิกใน Array | `for (let i = 0; i < 6; i++)` / `students.forEach(...)` |
| `.push(...)` / `arr = []` | เพิ่มสมาชิกท้าย Array / ล้าง Array ให้ว่าง | `studentScores.push({...})` / `studentScores = []` |
| `form.reset()` | ล้างค่าในช่องกรอกทั้งหมดของฟอร์ม | `document.getElementById("productForm").reset();` |
| `onload` / `onclick` / `onblur` / `onchange` | Event: โหลดเสร็จ / คลิก / ออกจากช่อง / เปลี่ยนตัวเลือก | `<body onload="randomScores()">`, `onblur="checkRAM()"` |

---

## 4. Checklist 1 นาทีสุดท้ายก่อนกดส่งในห้องสอบ (Lab 3)

1. **เปิด DevTools (`F12`) > แท็บ Console แล้วกด `F5`:** ยืนยันว่า **ไม่มีตัวแดงเลย** ทั้งตอนเปิดเว็บครั้งแรก (`Cannot set properties of null`) และตอนกดทุกปุ่ม
2. **เช็กชื่อ `id`, `class`, ชื่อฟังก์ชัน และชื่อไฟล์:** ต้องตรงกันเป๊ะทุกตัวอักษรทั้งตัวพิมพ์เล็ก-ใหญ่ (`index.html` ↔ `style.css` ↔ `script.js`)
3. **เทสต์ Form Validation ให้ครบทุกมุม:** ลองกดบันทึกตอนฟอร์มว่าง (ต้องขึ้นแดงครบทุกช่อง ไม่หยุดแค่ช่องแรก), ลองกรอกค่าขอบ (เช่น RAM `3`, `4`, `1024`, `1025`, `16.5`, สต็อก `0`, ราคา `0` และ `10.123`), และกดปุ่ม **"ล้างข้อมูล"** (ทั้งค่าและ Error แดงต้องหายหมด)
4. **เทสต์การสุ่มและการกดปุ่มซ้ำรัวๆ:** กดปุ่ม **"สร้าง"** / **"สุ่มคะแนนใหม่"** หลายสิบรอบ เช็กว่าไม่มีรูปแตก, ตารางไม่แถวงอกเกิน 8 แถว, เกรดรีเซ็ตเป็น `-` และคำนวณเกรดตรงกับคะแนนใหม่เสมอ
5. **เช็กความสะอาดโฟลเดอร์ก่อนอัปโหลด:** ใช้ Relative Path ทุกจุด และลบ/ย้ายไฟล์รูปโจทย์ (`hw3-*.jpeg`) ที่ไม่ได้ใช้งานออกจากโฟลเดอร์ส่งงาน

---

## 5. โค้ดฉบับสมบูรณ์ทั้ง 3 ข้อ (สำหรับอ่านทบทวน)

### 5.1 Lab 3-1: ฟอร์มรายละเอียดสินค้าคอมพิวเตอร์ + Form Validation 11 ช่อง (`1/`)

#### `1/index.html`
```html
<!doctype html>
<html lang="th">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lab 3-1</title>
  <link rel="stylesheet" href="style.css" />
  <script src="script.js"></script>
</head>

<body>
  <div class="container">
    <h1>รายละเอียดสินค้าคอมพิวเตอร์</h1>
    <p class="subtitle">
      กรอกข้อมูลจำเพาะของสินค้า ระบบจะตรวจสอบข้อมูลทุกช่องก่อนบันทึก
    </p>
    <form id="productForm">
      <div class="form-group full-width">
        <label for="productName">ชื่อสินค้า</label>
        <input type="text" id="productName" name="productName" onblur="checkProductName()"
          placeholder="เช่น ThinkPad X1 Carbon Gen 12" />
        <span id="pname-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="productID">รหัสสินค้า (SKU / รุ่น)</label>
        <input type="text" id="productID" name="productID" onblur="checkProductID()" placeholder="เช่น PC-2026-001" />
        <span id="pid-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="productBrand">ยี่ห้อ (Brand)</label>
        <input type="text" id="productBrand" name="productBrand" onblur="checkProductBrand()"
          placeholder="เช่น Lenovo, Dell, Apple" />
        <span id="pbrand-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="productType">หมวดหมู่สินค้า</label>
        <select id="productType" name="productType" onchange="checkProductType()" onblur="checkProductType()">
          <option value="00" selected="selected">-- เลือกหมวดหมู่ --</option>
          <option value="01">โน้ตบุ๊ก (Laptop)</option>
          <option value="02">คอมพิวเตอร์ตั้งโต๊ะ (Desktop PC)</option>
          <option value="03">เวิร์กสเตชัน (Workstation)</option>
          <option value="04">ออลอินวัน (All-in-One)</option>
          <option value="05">มินิพีซี (Mini PC)</option>
        </select>
        <span id="ptype-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="CPU">หน่วยประมวลผล (CPU)</label>
        <input type="text" id="CPU" name="CPU" onblur="checkCPU()" placeholder="เช่น Intel Core Ultra 7 155H" />
        <span id="cpu-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="RAM">หน่วยความจำ (RAM - GB)</label>
        <input type="text" id="RAM" name="RAM" onblur="checkRAM()" placeholder="เช่น 16" />
        <span id="ram-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="Storage">พื้นที่จัดเก็บข้อมูล (Storage - GB)</label>
        <input type="text" id="Storage" name="Storage" onblur="checkStorage()" placeholder="เช่น 512" />
        <span id="storage-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="GPU">การ์ดจอ (GPU)</label>
        <input type="text" id="GPU" name="GPU" onblur="checkGPU()" placeholder="เช่น RTX 4060 หรือ Integrated" />
        <span id="gpu-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="Price">ราคา (บาท)</label>
        <input type="text" id="Price" name="Price" onblur="checkPrice()" placeholder="เช่น 45900.00" />
        <span id="price-err" class="error-msg"></span>
      </div>
      <div class="form-group">
        <label for="productTotal">จำนวนสินค้าในคลัง</label>
        <input type="text" id="productTotal" name="productTotal" onblur="checkProductTotal()" placeholder="เช่น 25" />
        <span id="ptotal-err" class="error-msg"></span>
      </div>
      <div class="form-group full-width">
        <label for="Description">รายละเอียดสินค้า</label>
        <textarea cols="20" rows="4" id="Description" name="Description" onblur="checkDescription()"
          placeholder="สรุปคุณสมบัติเด่น พอร์ตเชื่อมต่อ หน้าจอ และวัสดุตัวเครื่อง..."></textarea>
        <span id="desc-err" class="error-msg"></span>
      </div>
    </form>
    <div class="button-group">
      <button class="btn-submit" type="button" onclick="validateForm();">บันทึกข้อมูลสินค้า</button>
      <button class="btn-reset" type="button" onclick="clearForm();">ล้างข้อมูล</button>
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
  background-color: #f5f6f8;
  margin: 0;
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

#productForm {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.container {
  width: 100%;
  max-width: 780px;
  background-color: #ffffff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

h1 {
  margin: 0 0 8px 0;
}

.subtitle {
  color: #6b7280;
  margin-top: 0;
  margin-bottom: 24px;
}

.full-width {
  grid-column: 1/-1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-weight: 600;
  font-size: 14px;
  color: #1f2937;
}

input,
select,
textarea {
  font-family: "IBMPlexSansThai", sans-serif;
  width: 100%;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #2563eb;
}

textarea {
  resize: vertical;
}

.error-msg {
  color: #dc2626;
  font-size: 13px;
}

.button-group {
  margin-top: 24px;
  display: flex;
  gap: 12px;
}

button {
  font-family: "IBMPlexSansThai", sans-serif;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-submit {
  flex: 1;
  background-color: #2563eb;
  color: #ffffff;
}

.btn-submit:hover {
  background-color: #1d4ed8;
}

.btn-reset {
  background-color: #e5e7eb;
  color: #1f2937;
}

.btn-reset:hover {
  background-color: #d1d5db;
}
```

#### `1/script.js`
```js
function checkProductName() {
    let productName = document.getElementById("productName").value;
    let pnameerr = document.getElementById("pname-err");
    let len = productName.trim().length;

    if (len < 3 || len > 100) {
        pnameerr.textContent = "ชื่อสินค้าต้องมีอย่างน้อย 3-100 ตัวอักษร";
        return false;
    } else {
        pnameerr.textContent = "";
        return true;
    }
}

function checkProductBrand() {
    let productBrand = document.getElementById("productBrand").value;
    let pbranderr = document.getElementById("pbrand-err");
    let len = productBrand.trim().length;

    if (len < 2) {
        pbranderr.textContent = "ยี่ห้อสินค้าต้องมีอย่างน้อย 2 ตัวอักษร";
        return false;
    } else {
        pbranderr.textContent = "";
        return true;
    }
}

function checkProductType() {
    let productType = document.getElementById("productType").value;
    let ptypeerr = document.getElementById("ptype-err");

    if (productType === "00") {
        ptypeerr.textContent = "กรุณาเลือกหมวดหมู่สินค้า";
        return false;
    } else {
        ptypeerr.textContent = "";
        return true;
    }
}

function checkCPU() {
    let cpu = document.getElementById("CPU").value;
    let cpuerr = document.getElementById("cpu-err");
    let len = cpu.trim().length;

    if (len < 4) {
        cpuerr.textContent = "ต้องมีชื่อ CPU ที่ถูกต้องอย่างน้อย 4 ตัวอักษร";
        return false;
    } else {
        cpuerr.textContent = "";
        return true;
    }
}

function checkGPU() {
    let gpu = document.getElementById("GPU").value;
    let gpuerr = document.getElementById("gpu-err");
    let len = gpu.trim().length;

    if (len < 5 || len > 30) {
        gpuerr.textContent = "ต้องมีชื่อการ์ดจอที่ถูกต้องอย่างน้อย 5-30 ตัวอักษร";
        return false;
    } else {
        gpuerr.textContent = "";
        return true;
    }
}

function checkDescription() {
    let Description = document.getElementById("Description").value;
    let descerr = document.getElementById("desc-err");
    let len = Description.trim().length;

    if (len < 20 || len > 500) {
        descerr.textContent = "รายละเอียดสินค้าต้องมีอย่างน้อย 20-500 ตัวอักษร";
        return false;
    } else {
        descerr.textContent = "";
        return true;
    }
}

function checkProductID() {
    let productID = document.getElementById("productID").value.trim();
    let piderr = document.getElementById("pid-err");
    let regex = /^[A-Za-z0-9-]{4,20}$/;

    if (!regex.test(productID)) {
        piderr.textContent = "รหัสสินค้าต้องใช้ตัวอักษรภาษาอังกฤษ ตัวเลข ขีดกลาง (-) จำนวน 4-20 ตัวอักษร";
        return false;
    } else {
        piderr.textContent = "";
        return true;
    }
}

function checkPrice() {
    let Price = document.getElementById("Price").value.trim();
    let priceerr = document.getElementById("price-err");
    let regex = /^\d+(\.\d{1,2})?$/;

    if (!regex.test(Price) || Number(Price) <= 0) {
        priceerr.textContent = "ราคาสินค้าต้องมากกว่า 0 และมีทศนิยมไม่เกิน 2 ตำแหน่ง";
        return false;
    } else {
        priceerr.textContent = "";
        return true;
    }
}

function checkRAM() {
    let ram = document.getElementById("RAM").value.trim();
    let ramerr = document.getElementById("ram-err");
    let regex = /^\d+$/;
    let num = Number(ram);

    if (!regex.test(ram) || num < 4 || num > 1024) {
        ramerr.textContent = "ขนาด RAM ต้องเป็นจำนวนเต็มระหว่าง 4 ถึง 1024 GB";
        return false;
    } else {
        ramerr.textContent = "";
        return true;
    }
}

function checkStorage() {
    let Storage = document.getElementById("Storage").value.trim();
    let storageerr = document.getElementById("storage-err");
    let regex = /^\d+$/;
    let num = Number(Storage);

    if (!regex.test(Storage) || num < 128 || num > 16384) {
        storageerr.textContent = "ความจุพื้นที่จัดเก็บข้อมูลต้องเป็นจำนวนเต็มระหว่าง 128 ถึง 16384 GB";
        return false;
    } else {
        storageerr.textContent = "";
        return true;
    }
}

function checkProductTotal() {
    let productTotal = document.getElementById("productTotal").value.trim();
    let ptotalerr = document.getElementById("ptotal-err");
    let regex = /^\d+$/;
    let num = Number(productTotal);

    if (!regex.test(productTotal) || num < 0 || num > 1000) {
        ptotalerr.textContent = "จำนวนสินค้าในคลังต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 1,000";
        return false;
    } else {
        ptotalerr.textContent = "";
        return true;
    }
}

function validateForm() {
    let isProductNameValid = checkProductName();
    let isProductBrandValid = checkProductBrand();
    let isProductTypeValid = checkProductType();
    let isCPUValid = checkCPU();
    let isGPUValid = checkGPU();
    let isDescriptionValid = checkDescription();
    let isProductIDValid = checkProductID();
    let isPriceValid = checkPrice();
    let isRAMValid = checkRAM();
    let isStorageValid = checkStorage();
    let isProductTotalValid = checkProductTotal();

    if (isProductNameValid && isProductBrandValid && isProductTypeValid && isCPUValid && isGPUValid && isDescriptionValid && isProductIDValid && isPriceValid && isRAMValid && isStorageValid && isProductTotalValid) {
        alert("บันทึกข้อมูลสินค้าสำเร็จ!");
    }
}

function clearForm() {
    document.getElementById("productForm").reset();

    let errors = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
}
```

---

### 5.2 Lab 3-2: สุ่มแสดงตัวเลข 6 หลักด้วยรูปภาพ 0–9 (`2/`)

#### `2/index.html`
```html
<!doctype html>
<html lang="th">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lab 3-2</title>
  <link rel="stylesheet" href="style.css" />
  <script src="script.js"></script>
</head>

<body onload="randomNum()">
  <div class="container">
    <h1>สุ่มตัวเลข</h1>
    <div id="numDisplay"></div>
    <button onclick="randomNum()">สร้าง</button>
  </div>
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
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  text-align: center;
}

h1 {
  font-size: 32px;
  margin-bottom: 20px;
}

#numDisplay {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.num {
  width: 80px;
  height: 80px;
  object-fit: contain;
}

button {
  font-family: "IBMPlexSansThai", sans-serif;
  background-color: lightgray;
  color: black;
  border: none;
  width: 125px;
  height: 50px;
  font-size: 20px;
  border-radius: 10px;
  cursor: pointer;
}

button:hover {
  background-color: gray;
  opacity: 0.75;
}
```

#### `2/script.js`
```js
const numPaths = [
    "images/0.png",
    "images/1.png",
    "images/2.png",
    "images/3.png",
    "images/4.png",
    "images/5.png",
    "images/6.png",
    "images/7.png",
    "images/8.png",
    "images/9.png"
];

function randomNum() {
    let numDisplay = document.getElementById("numDisplay");
    let result = "";
    for (let i = 0; i < 6; i++) {
        let randomIndex = Math.floor(Math.random() * numPaths.length);
        result += `<img class="num" alt="numImages" src="${numPaths[randomIndex]}">`;
    }

    numDisplay.innerHTML = result;
}
```

---

### 5.3 Lab 3-3: ตารางสุ่มคะแนนนักศึกษา 8 คน + คำนวณเกรด (`3/`)

#### `3/index.html`
```html
<!doctype html>
<html lang="th">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lab 3-3</title>
  <link rel="stylesheet" href="style.css" />
  <script src="script.js"></script>
</head>

<body onload="randomScores()">
  <div class="container">
    <h1>คำนวณเกรดนักศึกษา</h1>
    <div class="button-group">
      <button class="btn-grade" onclick="calculateGrades()">คำนวณเกรด</button>
      <button class="btn-random" onclick="randomScores()">สุ่มคะแนนใหม่</button>
    </div>
    <table id="studentTable">
      <thead>
        <tr>
          <th>คนที่</th>
          <th>นักศึกษา</th>
          <th>คะแนน</th>
          <th>เกรด</th>
        </tr>
      </thead>
      <tbody id="tableBody">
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
  font-style: normal;
  text-align: center;
  margin-top: 50px;
}

.container {
  display: inline-block;
  background-color: white;
  padding: 20px;
}

h1 {
  font-weight: bold;
  margin-bottom: 20px;
}

table {
  border-collapse: collapse;
  width: 600px;
  margin-bottom: 20px;
}

th,
td {
  border: 1px solid darkgrey;
  padding: 12px;
  text-align: center;
}

th {
  background-color: #007bff;
  color: white;
  font-weight: bold;
}

button {
  font-family: "IBMPlexSansThai", sans-serif;
  opacity: 100%;
  color: white;
  border: none;
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  opacity: 0.75;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.btn-grade {
  background-color: #28a745;
}

.btn-random {
  background-color: #ff9800;
}
```

#### `3/script.js`
```js
const students = [
    "แอนโธนี",
    "โรเบิร์ต",
    "สตีฟ",
    "คลินต์",
    "วันด้า",
    "นาตาชา",
    "ปีเตอร์",
    "วิคเตอร์"
];

let studentScores = [];

function getRandomScore(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomScores() {
    const tableBody = document.getElementById('tableBody');
    studentScores = [];
    tableBody.innerHTML = "";
    students.forEach((name, index) => {
        let score = getRandomScore(40, 100);
        studentScores.push({ id: index + 1, name: name, score: score, grade: "" });
        let row = `
            <tr id="row-${index}">
                <td>${index + 1}</td>
                <td>${name}</td>
                <td>${score}</td>
                <td class="grade-cell">-</td> </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function calculateGrades() {
    const gradeCells = document.querySelectorAll('.grade-cell');
    studentScores.forEach((student, index) => {
        let grade = "";
        let score = student.score;
        if (score >= 80) {
            grade = "A";
        } else if (score >= 70) {
            grade = "B";
        } else if (score >= 60) {
            grade = "C";
        } else if (score >= 50) {
            grade = "D";
        } else {
            grade = "F";
        }
        gradeCells[index].innerText = grade;
    });
}
```
