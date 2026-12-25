const body = document.body;
const toggleBtn = document.getElementById("theme-toggle");
const themeStatus = document.getElementById("theme-status");
const STORAGE_KEY = "ex22-theme";

const updateUI = (isDark) => {
    toggleBtn.setAttribute("aria-checked", String(isDark));
    themeStatus.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
};

const applyTheme = (isDark) => {
    body.classList.toggle("toi", isDark);
    updateUI(isDark);
};

const saveTheme = (isDark) => {
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
    
    }
};

const loadSavedTheme = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "light") return false;
        if (saved === "dark") return true;
    } catch {
        return true;
    }
    return true;
};

const toggleTheme = () => {
    const isDark = !body.classList.contains("toi");
    applyTheme(isDark);
    saveTheme(isDark);
};

toggleBtn.addEventListener("click", toggleTheme);

applyTheme(loadSavedTheme());