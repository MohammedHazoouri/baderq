// حط هون رابط تطبيق الويب من Google Apps Script (بينتهي بـ /exec)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxNG0hYCLCmZlNoPA2hs2JY8_eMDYv-9-Vh8p6QB0PCPl5yVceJl5PuGPT0cYneKiLUGQ/exec";

const form = document.getElementById("form");
const button = document.getElementById("send");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!SCRIPT_URL.startsWith("https://")) {
    statusText.textContent = "لسا ما انربط الموقع بغوغل شيت (شوف ملف التعليمات).";
    return;
  }

  button.disabled = true;
  button.textContent = "عم يتبعت...";
  statusText.textContent = "";

  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      body: new URLSearchParams(new FormData(form)),
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error);
    form.hidden = true;
    document.getElementById("done").hidden = false;
  } catch (error) {
    statusText.textContent = "ما انبعت الجواب، جرّب مرة تانية.";
    button.disabled = false;
    button.textContent = "إرسال";
  }
});
