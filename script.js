"use strict";

/* =========================
   LANGUAGE DROPDOWN
========================= */

const languageBtn = document.getElementById("languageBtn");
const languageMenu = document.getElementById("languageMenu");

if (languageBtn && languageMenu) {

    languageBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        languageMenu.classList.toggle("show");
    });

    languageMenu.addEventListener("click", (e) => {
        const selected = e.target.closest("[data-lang]");

        if (!selected) return;

        const lang = selected.dataset.lang;

        if (lang === "en") {
            languageBtn.innerHTML = "🌐 English <span>⌄</span>";
        }

        if (lang === "hi") {
            languageBtn.innerHTML = "🌐 हिन्दी <span>⌄</span>";
        }

        languageMenu.classList.remove("show");
    });

    document.addEventListener("click", (e) => {
        if (!languageMenu.contains(e.target) &&
            !languageBtn.contains(e.target)) {
            languageMenu.classList.remove("show");
        }
    });
}


/* =========================
   FORM ELEMENTS
========================= */

const form = document.getElementById("registerForm");
const message = document.getElementById("message");

const state = document.getElementById("state");
const district = document.getElementById("district");
const tehsil = document.getElementById("tehsil");

const mobile = document.getElementById("mobile");
const getMobileOtp = document.getElementById("getMobileOtp");
const mobileOtpSection = document.getElementById("mobileOtpSection");
const mobileOtp = document.getElementById("mobileOtp");
const verifyMobileOtp = document.getElementById("verifyMobileOtp");
const mobileDemoOtp = document.getElementById("mobileDemoOtp");
const mobileOtpStatus = document.getElementById("mobileOtpStatus");
const mobileStatus = document.getElementById("mobileStatus");

const aadhaar = document.getElementById("aadhaar");
const getAadhaarOtp = document.getElementById("getAadhaarOtp");
const aadhaarOtpSection = document.getElementById("aadhaarOtpSection");
const aadhaarOtp = document.getElementById("aadhaarOtp");
const verifyAadhaarOtp = document.getElementById("verifyAadhaarOtp");
const aadhaarDemoOtp = document.getElementById("aadhaarDemoOtp");
const aadhaarOtpStatus = document.getElementById("aadhaarOtpStatus");
const aadhaarStatus = document.getElementById("aadhaarStatus");

const captchaInput = document.getElementById("captchaInput");
const captchaText = document.getElementById("captchaText");
const captchaStatus = document.getElementById("captchaStatus");
const refreshCaptcha = document.getElementById("refreshCaptcha");

let mobileGeneratedOtp = "";
let aadhaarGeneratedOtp = "";

let mobileVerified = false;
let aadhaarVerified = false;

let captchaAnswer = 0;


/* =========================
   LOCATION DATA
========================= */

const locationData = {

    "Uttar Pradesh": {
        "Varanasi": [
            "Pindra",
            "Raja Talab",
            "Sadar"
        ],

        "Lalitpur": [
            "Lalitpur",
            "Talbehat",
            "Mahroni"
        ],

        "Lucknow": [
            "Mohanlalganj",
            "Malihabad",
            "Bakshi Ka Talab"
        ],

        "Kanpur Nagar": [
            "Bilhaur",
            "Ghatampur",
            "Kanpur Sadar"
        ]
    },

    "Bihar": {
        "Patna": [
            "Danapur",
            "Phulwari",
            "Patna Sadar"
        ],

        "Gaya": [
            "Gaya Sadar",
            "Bodh Gaya",
            "Tekari"
        ]
    },

    "Madhya Pradesh": {
        "Bhopal": [
            "Berasia",
            "Huzur"
        ],

        "Indore": [
            "Depalpur",
            "Mhow",
            "Indore"
        ]
    },

    "Rajasthan": {
        "Jaipur": [
            "Amber",
            "Sanganer",
            "Chaksu"
        ],

        "Kota": [
            "Ladpura",
            "Digod",
            "Pipalda"
        ]
    },

    "Maharashtra": {
        "Pune": [
            "Haveli",
            "Mulshi",
            "Baramati"
        ],

        "Nashik": [
            "Nashik",
            "Sinnar",
            "Dindori"
        ]
    },

    "Jharkhand": {
        "Ranchi": [
            "Kanke",
            "Namkum",
            "Ratu"
        ],

        "Hazaribagh": [
            "Hazaribagh",
            "Barkagaon",
            "Ichak"
        ]
    }
};


/* =========================
   LOCATION DROPDOWNS
========================= */

function resetSelect(select, placeholder) {
    select.innerHTML =
        `<option value="">${placeholder}</option>`;

    select.disabled = true;
}

state.addEventListener("change", () => {

    resetSelect(district, "Select district");
    resetSelect(tehsil, "Select tehsil");

    const districts =
        Object.keys(locationData[state.value] || {});

    districts.forEach(name => {
        district.add(new Option(name, name));
    });

    district.disabled = districts.length === 0;
});

district.addEventListener("change", () => {

    resetSelect(tehsil, "Select tehsil");

    const tehsils =
        locationData[state.value]?.[district.value] || [];

    tehsils.forEach(name => {
        tehsil.add(new Option(name, name));
    });

    tehsil.disabled = tehsils.length === 0;
});


/* =========================
   MOBILE INPUT
========================= */

mobile.addEventListener("input", e => {

    e.target.value =
        e.target.value
            .replace(/\D/g, "")
            .slice(0, 10);

    mobileVerified = false;

    mobileStatus.textContent = "";
    mobileStatus.className = "verify-status";

    mobileOtpSection.classList.add("hidden");
});


/* =========================
   AADHAAR INPUT
========================= */

aadhaar.addEventListener("input", e => {

    e.target.value =
        e.target.value
            .replace(/\D/g, "")
            .slice(0, 12);

    aadhaarVerified = false;

    aadhaarStatus.textContent = "";
    aadhaarStatus.className = "verify-status";

    aadhaarOtpSection.classList.add("hidden");
});


/* =========================
   PINCODE INPUT
========================= */

document
    .getElementById("pincode")
    .addEventListener("input", e => {

        e.target.value =
            e.target.value
                .replace(/\D/g, "")
                .slice(0, 6);
    });


/* =========================
   OTP GENERATOR
========================= */

function generateOtp() {

    return Math.floor(
        100000 + Math.random() * 900000
    ).toString();

}


/* =========================
   MESSAGE
========================= */

function showMessage(text, isError = false) {

    message.textContent = text;

    message.className =
        "message show" +
        (isError ? " error-message" : "");

    clearTimeout(window.msgTimer);

    window.msgTimer =
        setTimeout(() => {
            message.classList.remove("show");
        }, 3500);
}


/* =========================
   STATUS
========================= */

function setStatus(element, text, ok) {

    element.textContent = text;

    element.className =
        `verify-status ${ok ? "success" : "error"}`;
}


/* =========================
   MOBILE OTP
========================= */

getMobileOtp.addEventListener("click", () => {

    const value = mobile.value;

    if (!/^[6-9]\d{9}$/.test(value)) {

        setStatus(
            mobileStatus,
            "Enter a valid 10-digit mobile number first.",
            false
        );

        mobile.focus();
        return;
    }

    mobileGeneratedOtp = generateOtp();
    mobileVerified = false;
    mobileOtp.value = "";

    mobileOtpSection.classList.remove("hidden");

    mobileDemoOtp.textContent =
        `Demo OTP: ${mobileGeneratedOtp}`;

    mobileOtpStatus.textContent =
        "OTP generated. Enter the demo OTP above.";

    mobileOtpStatus.className = "otp-status";

    getMobileOtp.textContent = "Resend OTP";

    mobileOtp.focus();
});


/* =========================
   VERIFY MOBILE OTP
========================= */

verifyMobileOtp.addEventListener("click", () => {

    if (
        mobileOtp.value === mobileGeneratedOtp &&
        mobileGeneratedOtp
    ) {

        mobileVerified = true;

        setStatus(
            mobileStatus,
            "✓ Mobile number verified",
            true
        );

        mobileOtpStatus.textContent =
            "Mobile OTP verified successfully.";

        mobileOtpStatus.className =
            "otp-status success";

        mobileOtpSection.classList.add("hidden");

    } else {

        mobileVerified = false;

        mobileOtpStatus.textContent =
            "Incorrect OTP. Please try again.";

        mobileOtpStatus.className =
            "otp-status error";
    }
});


/* =========================
   AADHAAR OTP
========================= */

getAadhaarOtp.addEventListener("click", () => {

    if (!/^\d{12}$/.test(aadhaar.value)) {

        setStatus(
            aadhaarStatus,
            "Enter a valid 12-digit Aadhaar number first.",
            false
        );

        aadhaar.focus();
        return;
    }

    aadhaarGeneratedOtp = generateOtp();
    aadhaarVerified = false;
    aadhaarOtp.value = "";

    aadhaarOtpSection.classList.remove("hidden");

    aadhaarDemoOtp.textContent =
        `Demo OTP: ${aadhaarGeneratedOtp}`;

    aadhaarOtpStatus.textContent =
        "Demo Aadhaar OTP generated.";

    aadhaarOtpStatus.className = "otp-status";

    getAadhaarOtp.textContent = "Resend OTP";

    aadhaarOtp.focus();
});


/* =========================
   VERIFY AADHAAR OTP
========================= */

verifyAadhaarOtp.addEventListener("click", () => {

    if (
        aadhaarOtp.value === aadhaarGeneratedOtp &&
        aadhaarGeneratedOtp
    ) {

        aadhaarVerified = true;

        setStatus(
            aadhaarStatus,
            "✓ Aadhaar verified (demo)",
            true
        );

        aadhaarOtpStatus.textContent =
            "Aadhaar OTP verified successfully.";

        aadhaarOtpStatus.className =
            "otp-status success";

        aadhaarOtpSection.classList.add("hidden");

    } else {

        aadhaarVerified = false;

        aadhaarOtpStatus.textContent =
            "Incorrect OTP. Please try again.";

        aadhaarOtpStatus.className =
            "otp-status error";
    }
});


/* =========================
   CAPTCHA
========================= */

function generateCaptcha() {

    const a =
        Math.floor(Math.random() * 9) + 1;

    const b =
        Math.floor(Math.random() * 9) + 1;

    captchaAnswer = a + b;

    captchaText.textContent =
        `${a} + ${b} = ?`;

    captchaInput.value = "";

    captchaStatus.textContent = "";
    captchaStatus.className = "";
}

refreshCaptcha.addEventListener(
    "click",
    generateCaptcha
);

captchaInput.addEventListener(
    "input",
    () => {

        captchaInput.value =
            captchaInput.value
                .replace(/\D/g, "")
                .slice(0, 2);

        if (!captchaInput.value) {
            captchaStatus.textContent = "";
            return;
        }

        if (
            Number(captchaInput.value) ===
            captchaAnswer
        ) {

            captchaStatus.textContent =
                "✓ CAPTCHA verified";

            captchaStatus.className =
                "captcha-success";

        } else {

            captchaStatus.textContent =
                "Incorrect CAPTCHA";

            captchaStatus.className =
                "captcha-error";
        }
    }
);


/* =========================
   FORM SUBMIT
========================= */

form.addEventListener("submit", e => {

    e.preventDefault();

    const name =
        document.getElementById("fullName").value.trim();

    const addressLine =
        document.getElementById("addressLine").value.trim();

    const village =
        document.getElementById("village").value.trim();

    const pincode =
        document.getElementById("pincode").value;

    const consent =
        document.getElementById("consent").checked;


    if (!name)
        return showMessage(
            "Please enter your full name.",
            true
        );


    if (!/^[6-9]\d{9}$/.test(mobile.value))
        return showMessage(
            "Please enter a valid 10-digit mobile number.",
            true
        );


    if (!mobileVerified)
        return showMessage(
            "Please verify your mobile number using OTP.",
            true
        );


    if (!/^\d{12}$/.test(aadhaar.value))
        return showMessage(
            "Please enter a valid 12-digit Aadhaar number.",
            true
        );


    if (!aadhaarVerified)
        return showMessage(
            "Please verify your Aadhaar using OTP.",
            true
        );


    if (!addressLine)
        return showMessage(
            "Please enter your address / house details.",
            true
        );


    if (
        !state.value ||
        !district.value ||
        !tehsil.value
    )
        return showMessage(
            "Please select State, District and Tehsil.",
            true
        );


    if (!village)
        return showMessage(
            "Please enter your village / town.",
            true
        );


    if (!/^\d{6}$/.test(pincode))
        return showMessage(
            "Please enter a valid 6-digit PIN code.",
            true
        );


    if (
        Number(captchaInput.value) !==
        captchaAnswer
    )
        return showMessage(
            "Please enter the correct CAPTCHA.",
            true
        );


    if (!consent)
        return showMessage(
            "Please confirm the information provided.",
            true
        );


    showMessage(
        "✓ Farmer registration completed successfully."
    );
});


/* =========================
   INITIAL CAPTCHA
========================= */

generateCaptcha();
