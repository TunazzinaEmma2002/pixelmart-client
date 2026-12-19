export const cn = (...a) => a.filter(Boolean).join(" ");
export const money = (n) => `৳${Number(n || 0).toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
export const dateText = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—");
export const monthText = (m) => { if (!m) return ""; const [y, mo] = m.split("-"); return new Date(Number(y), Number(mo) - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "2-digit" }); };
export const bytes = (b) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(2)} MB`);
export const FILE_TYPES = ["ZIP", "PDF", "PSD", "AI", "FIG", "SVG", "PNG", "EPUB", "PPTX", "DOCX", "OTHER"];
export const PASSWORD_HELP = "At least 6 characters with one uppercase and one lowercase letter";
export const passwordOk = (p) => /[A-Z]/.test(p) && /[a-z]/.test(p) && p.length >= 6;
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");
