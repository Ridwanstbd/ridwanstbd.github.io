export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Warna bilah browser, sama dengan `--bg` di app/theme.css. */
export const themeColors: Record<Theme, string> = { light: "#e9eef6", dark: "#0b0c0f" };

/** Dijalankan di awal <body>, sebelum halaman digambar, supaya tema tidak berkedip. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${DARK_QUERY}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function hasStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

function syncBrowserColor() {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => (meta.content = themeColors[currentTheme()]));
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  setTimeout(() => root.classList.remove("theme-switching"), 250);
}

/** Pilihan pengunjung, diingat untuk kunjungan berikutnya. */
export function chooseTheme(theme: Theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Penyimpanan diblokir browser: tema tetap berganti untuk halaman ini.
  }
}

/** Untuk useSyncExternalStore. Mengikuti perangkat selama pengunjung belum memilih. */
export function subscribeTheme(onChange: () => void) {
  const device = matchMedia(DARK_QUERY);
  const followDevice = () => {
    if (!hasStoredTheme()) applyTheme(device.matches ? "dark" : "light");
  };
  const observer = new MutationObserver(() => {
    syncBrowserColor();
    onChange();
  });
  syncBrowserColor();
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  device.addEventListener("change", followDevice);
  return () => {
    observer.disconnect();
    device.removeEventListener("change", followDevice);
  };
}
