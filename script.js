// Password gate
const SITE_PASSWORD = "Teo07503*"; // change this

// Looker Studio links
const OVERVIEW_EMBED_URL = "https://lookerstudio.google.com/embed/reporting/2fcac423-160d-4ea6-aead-23448b375b68/page/AQ5jF";
const TRENDS_EMBED_URL = "https://lookerstudio.google.com/embed/reporting/2de56af0-e985-48c8-ab61-be1c5313aa4a/page/AQ5jF";

const OVERVIEW_REPORT_URL = "PASTE_OVERVIEW_SHARE_URL_HERE";
const TRENDS_REPORT_URL = "PASTE_TRENDS_SHARE_URL_HERE";

// Helpers
function formatUKDateTime() {
  return new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

// Elements
const gate = document.getElementById("gate");
const site = document.getElementById("site");
const gateForm = document.getElementById("gateForm");
const gatePassword = document.getElementById("gatePassword");
const gateError = document.getElementById("gateError");

function unlockSite() {
  gate.style.display = "none";
  site.style.display = "block";
}

function lockSite() {
  localStorage.removeItem("appearances_unlocked");
  location.reload();
}

// Restore unlock state
if (localStorage.getItem("appearances_unlocked") === "true") {
  unlockSite();
} else {
  site.style.display = "none";
}

// Handle unlock
gateForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = (gatePassword.value || "").trim();
  if (entered === SITE_PASSWORD) {
    localStorage.setItem("appearances_unlocked", "true");
    gateError.textContent = "";
    unlockSite();
  } else {
    gateError.textContent = "Incorrect password.";
    gatePassword.value = "";
    gatePassword.focus();
  }
});

// Page setup
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("lastRefresh").textContent = formatUKDateTime();

// Embed both reports
const overviewFrame = document.getElementById("overviewFrame");
const trendsFrame = document.getElementById("trendsFrame");

if (OVERVIEW_EMBED_URL && OVERVIEW_EMBED_URL.trim().length > 0) {
  overviewFrame.src = OVERVIEW_EMBED_URL;
} else {
  overviewFrame.closest(".embed-wrap")?.classList.add("embed-missing");
}

if (TRENDS_EMBED_URL && TRENDS_EMBED_URL.trim().length > 0) {
  trendsFrame.src = TRENDS_EMBED_URL;
} else {
  trendsFrame.closest(".embed-wrap")?.classList.add("embed-missing");
}

// Bottom “open in new tab” links
const openOverview = document.getElementById("openOverview");
const openTrends = document.getElementById("openTrends");

if (OVERVIEW_REPORT_URL && OVERVIEW_REPORT_URL.trim().length > 0) {
  openOverview.href = OVERVIEW_REPORT_URL;
} else {
  openOverview.href = "#";
  openOverview.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Paste your Overview share link into OVERVIEW_REPORT_URL in script.js");
  });
}

if (TRENDS_REPORT_URL && TRENDS_REPORT_URL.trim().length > 0) {
  openTrends.href = TRENDS_REPORT_URL;
} else {
  openTrends.href = "#";
  openTrends.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Paste your Trends share link into TRENDS_REPORT_URL in script.js");
  });
}

// Logout button
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  lockSite();
});
