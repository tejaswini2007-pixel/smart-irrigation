const DEFAULT_ZONES = [
  { id: "A", name: "Zone A — Tomato Drip", crop: "Tomato", moisture: 64, target: 68, flowLpm: 42, active: true, auto: true },
  { id: "B", name: "Zone B — Wheat Sprinkler", crop: "Wheat", moisture: 52, target: 60, flowLpm: 68, active: false, auto: true },
  { id: "C", name: "Zone C — Orchard Micro-Spray", crop: "Mango", moisture: 71, target: 70, flowLpm: 54, active: false, auto: true },
  { id: "D", name: "Zone D — Greenhouse Mist", crop: "Vegetables", moisture: 58, target: 72, flowLpm: 28, active: true, auto: false }
];

const DEFAULT_FEATURES = {
  aiAdvisor: true,
  rainSkip: true,
  voiceAssistant: true,
  leakGuard: true,
  cropInsights: true,
  solarMppt: true
};

const USAGE_HISTORY = [
  { day: "Mon", used: 1850, saved: 720 },
  { day: "Tue", used: 1620, saved: 890 },
  { day: "Wed", used: 1480, saved: 950 },
  { day: "Thu", used: 920, saved: 1410 },
  { day: "Fri", used: 1710, saved: 840 },
  { day: "Sat", used: 1590, saved: 910 },
  { day: "Sun", used: 1380, saved: 1060 }
];

function getFarmer() {
  try {
    return JSON.parse(localStorage.getItem("farmer") || "null");
  } catch {
    return null;
  }
}

function requireAuth() {
  if (sessionStorage.getItem("loggedIn") !== "yes") {
    // Allow automatic demo fallback if user lands directly, or redirect to login:
    const farmer = getFarmer();
    if (!farmer) {
      window.location.href = "index.html";
      return false;
    }
    window.location.href = "index.html";
    return false;
  }
  return true;
}

function getZones() {
  try {
    const saved = JSON.parse(localStorage.getItem("agrismart_zones") || "null");
    return Array.isArray(saved) && saved.length ? saved : structuredClone(DEFAULT_ZONES);
  } catch {
    return structuredClone(DEFAULT_ZONES);
  }
}

function saveZones(zones) {
  localStorage.setItem("agrismart_zones", JSON.stringify(zones));
}

function getFeaturesState() {
  try {
    const saved = JSON.parse(localStorage.getItem("agrismart_features") || "null");
    return saved ? { ...DEFAULT_FEATURES, ...saved } : { ...DEFAULT_FEATURES };
  } catch {
    return { ...DEFAULT_FEATURES };
  }
}

function saveFeaturesState(state) {
  localStorage.setItem("agrismart_features", JSON.stringify(state));
}

function showToast(msg) {
  let toast = document.getElementById("appToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "appToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function logout() {
  sessionStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

function initAppShell(activePage) {
  if (!requireAuth()) return false;
  const farmer = getFarmer() || { name: "Demo Farmer", farm: "Green Valley Farm", email: "demo@agrismart.io" };

  const nameEl = document.getElementById("sidebarFarmerName");
  const subEl = document.getElementById("sidebarFarmerSub");
  const avatarEl = document.getElementById("sidebarAvatar");
  if (nameEl) nameEl.textContent = farmer.name || "Farmer";
  if (subEl) subEl.textContent = farmer.farm || farmer.email || "Smart Farm";
  if (avatarEl) avatarEl.textContent = (farmer.name || "F").trim().charAt(0).toUpperCase();

  document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === activePage);
  });

  const menuBtn = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
  }

  return true;
}
