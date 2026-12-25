/** File : validator.js **/

function checkFirstName() {
    let fname = document.getElementById("FirstName").value;
    let fnameerr = document.getElementById("fname-err");

    if (fname.trim().length < 3) {
        fnameerr.textContent = "Firstname ต้องมีอย่างน้อย 3 ตัวอักษร";
        return false;
    } else {
        fnameerr.textContent = "";
        return true;
    }
}

function checkLastName() {
    let lname = document.getElementById("LastName").value;
    let lnameerr = document.getElementById("lname-err");

    if (lname.trim().length < 2) {
        lnameerr.textContent = "Lastname ต้องมีอย่างน้อย 2 ตัวอักษร";
        return false;
    } else {
        lnameerr.textContent = "";
        return true;
    }
}

function checkAddress() {
    let addr = document.getElementById("Address").value;
    let addrerr = document.getElementById("addr-err");

    if (addr.trim().length < 10) {
        addrerr.textContent = "Address ต้องมีอย่างน้อย 10 ตัวอักษร";
        return false;
    } else {
        addrerr.textContent = "";
        return true;
    }
}

function checkProvince() {
    let province = document.getElementById("Province").value;
    let provincerr = document.getElementById("province-err");

    if (province == "00") {
        provincerr.textContent = "กรุณาเลือกจังหวัด";
    } else {
        provincerr.textContent = null;
    }
}

function validateForm() {
    let isFirstNameValid = checkFirstName();
    let isLastNameValid = checkLastName();
    let isAddressValid = checkAddress();
    let isProvinceValid = checkProvince();

    if (isFirstNameValid && isLastNameValid && isAddressValid && isProvinceValid) {
        alert("ส่งข้อมูลสำเร็จ!");
    }
}