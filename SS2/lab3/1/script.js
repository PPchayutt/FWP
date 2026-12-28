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