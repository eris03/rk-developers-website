"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import NavBar from "../components/NavBar";
import SiteFooter from "../components/SiteFooter";

/* ─── COLOR TOKENS ─── */
const C = {
  bg:         "#030d07",
  bgWhite:    "#ffffff",
  bgSection:  "#f8fef8",
  bgGray:     "#f3f4f6",
  bgDark:     "#071a0e",
  bgDark2:    "#0a1628",
  green:      "#16a34a",
  greenDark:  "#14532d",
  greenLight: "#dcfce7",
  greenMid:   "#22c55e",
  greenFoot:  "#a8d5a2",
  yellow:     "#d97706",
  yellowLight:"#fef9c3",
  red:        "#dc2626",
  redLight:   "#fee2e2",
  blue:       "#1e3a8a",
  blueLight:  "#dbeafe",
  text:       "#1c3a1c",
  body:       "#374151",
  muted:      "#6b7280",
  border:     "#d1fae5",
  borderGray: "#e5e7eb",
  shadow:     "0 1px 3px rgba(0,0,0,0.08)",
  shadowMd:   "0 4px 12px rgba(0,0,0,0.08)",
  shadowLg:   "0 10px 30px rgba(0,0,0,0.12)",
};

const CHECKLIST = [
  "Project layout maps & plot details",
  "DTCP & BMRDA approvals",
  "Pricing & 4-EMI payment plan",
  "Amenities & infrastructure highlights",
  "Payment modes & bank account details",
];

export default function EBrochureClient() {
  const [openPage, setOpenPage] = useState(null);

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") setOpenPage(null); };
    if (openPage) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [openPage]);

  return (
    <div style={{ background: C.bg, minHeight: "100vh" }}>

      {/* ── Floating animated background blobs ── */}
      {[
        { top: "-10%", left: "-5%",  size: 600, color: C.greenMid, dur: 16 },
        { top: "30%",  left: "70%",  size: 500, color: C.yellow,   dur: 20 },
        { top: "65%",  left: "5%",   size: 450, color: C.blue,     dur: 14 },
        { top: "80%",  left: "55%",  size: 400, color: C.greenMid, dur: 22 },
        { top: "15%",  left: "40%",  size: 350, color: C.red,      dur: 18 },
        { top: "50%",  left: "25%",  size: 300, color: C.yellow,   dur: 24 },
      ].map((b, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, 30 * (i % 2 === 0 ? 1 : -1), -20 * (i % 3 === 0 ? 1 : -1), 0],
            y: [0, -25 * (i % 2 === 0 ? 1 : -1), 18, 0],
          }}
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
          style={{
            position: "fixed",
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            borderRadius: "50%",
            background: b.color,
            opacity: 0.06,
            filter: "blur(80px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      ))}

      {/* ════════════════════════════════════
          NAVIGATION — shared NavBar
      ════════════════════════════════════ */}
      <NavBar activePage="e-brochure" />

      {/* ════════════════════════════════════
          HERO — centred two-page spread
      ════════════════════════════════════ */}
      <section className="relative z-10" style={{ paddingTop: "100px" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 w-full py-12 lg:py-20">

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <h1 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl mb-2" style={{ color: "#86efac" }}>
              BMI Housing — Official Brochure
            </h1>
            <p className="text-[15px] mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
              Click any page to view full size · Download your free copy below
            </p>
            {/* Download button — centred */}
            <motion.a
              href="/demo-brochure.pdf"
              download="BMI-Housing-EBrochure.pdf"
              whileHover={{ scale: 1.05, boxShadow: `0 12px 36px ${C.green}55` }}
              whileTap={{ scale: 0.96 }}
              className="relative inline-flex items-center gap-3 px-8 py-3.5 rounded-xl text-[14px] font-bold text-white overflow-hidden group"
              style={{ background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`, boxShadow: `0 4px 20px ${C.green}44` }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)" }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.4 }}
              />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 shrink-0">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download E-Brochure — Free
            </motion.a>
          </motion.div>

          {/* Two pages side by side */}
          <div className="relative">
            <div className="flex gap-3 sm:gap-5 items-start">

              {/* Front page */}
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)", rotateY: -8 }}
                animate={{ clipPath: "inset(0 0% 0 0)", rotateY: 0 }}
                whileHover={{ scale: 1.025, boxShadow: `0 24px 70px rgba(0,0,0,0.65), 0 0 0 2px rgba(34,197,94,0.5)` }}
                transition={{ duration: 1.1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
                onClick={() => setOpenPage("front")}
                className="flex-1 rounded-xl overflow-hidden cursor-pointer group"
                style={{ boxShadow: "0 16px 60px rgba(0,0,0,0.5)", border: "1px solid rgba(34,197,94,0.2)", transformOrigin: "right center" }}
              >
                <div className="flex items-center gap-1.5 px-2.5 py-1.5"
                  style={{ background: "rgba(34,197,94,0.15)", borderBottom: "1px solid rgba(34,197,94,0.2)" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.greenMid }} />
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: C.greenMid }}>Front Page</span>
                </div>
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/bmi-happy.png" alt="BMI Housing E-Brochure Front Page" className="w-full h-auto" style={{ display: "block" }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "rgba(3,13,7,0.45)" }}>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full"
                      style={{ background: "rgba(34,197,94,0.25)", border: "1px solid rgba(34,197,94,0.5)", backdropFilter: "blur(8px)" }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke={C.greenMid} strokeWidth={2} className="w-4 h-4">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                      </svg>
                      <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: C.greenMid }}>View Full</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Spine divider */}
              <div className="shrink-0 self-stretch w-px opacity-30" style={{ background: C.greenMid }} />

              {/* Back page */}
              <motion.div
                initial={{ clipPath: "inset(0 0% 0 100%)", rotateY: 8 }}
                animate={{ clipPath: "inset(0 0% 0 0%)", rotateY: 0 }}
                whileHover={{ scale: 1.025, boxShadow: `0 24px 70px rgba(0,0,0,0.65), 0 0 0 2px rgba(34,197,94,0.5)` }}
                transition={{ duration: 1.1, delay: 0.55, ease: [0.76, 0, 0.24, 1] }}
                onClick={() => setOpenPage("back")}
                className="flex-1 rounded-xl overflow-hidden cursor-pointer group"
                style={{ boxShadow: "0 16px 60px rgba(0,0,0,0.5)", border: "1px solid rgba(34,197,94,0.2)", transformOrigin: "left center" }}
              >
                <div className="flex items-center gap-1.5 px-2.5 py-1.5"
                  style={{ background: "rgba(34,197,94,0.15)", borderBottom: "1px solid rgba(34,197,94,0.2)" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.greenMid }} />
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: C.greenMid }}>Back Page</span>
                </div>
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/ebrochure-back.jpg" alt="BMI Housing E-Brochure Back Page" className="w-full h-auto" style={{ display: "block" }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "rgba(3,13,7,0.45)" }}>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full"
                      style={{ background: "rgba(34,197,94,0.25)", border: "1px solid rgba(34,197,94,0.5)", backdropFilter: "blur(8px)" }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke={C.greenMid} strokeWidth={2} className="w-4 h-4">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                      </svg>
                      <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: C.greenMid }}>View Full</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>

        </div>
      </section>

      {/* ════════════════════════════════════
          FOOTER — shared SiteFooter
      ════════════════════════════════════ */}
      <SiteFooter />

      {/* ════════════════════════════════════
          BROCHURE LIGHTBOX
      ════════════════════════════════════ */}
      <AnimatePresence>
        {openPage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-10"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(14px)" }}
            onClick={() => setOpenPage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.87, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 24 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.greenMid }} />
                  <span className="text-[11px] font-bold tracking-[0.28em] uppercase" style={{ color: C.greenMid }}>
                    {openPage === "front" ? "Front Page" : "Back Page"}
                  </span>
                </div>
                <button
                  onClick={() => setOpenPage(null)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>

              {/* Full image */}
              <motion.div
                key={openPage}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl overflow-hidden"
                style={{
                  boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
                  border: `1px solid rgba(34,197,94,0.4)`,
                }}
              >
                {openPage === "front" ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src="/bmi-happy.png" alt="BMI E-Brochure Front Page" className="w-full h-auto block" />
                ) : (
                  /* ── Styled Back Page ── */
                  <div style={{ background: "#e8f5e0", fontFamily: "Arial, sans-serif", padding: "16px", fontSize: "11px", color: "#1a1a1a" }}>
                    {/* Documents section */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px", border: "2px solid #2d7a2d", padding: "10px", background: "#fff" }}>
                      <div>
                        <div style={{ fontWeight: "bold", textDecoration: "underline", marginBottom: "6px", fontSize: "12px" }}>Documents to be attached with Application</div>
                        {["1. 4 Passport Size photo", "2. Address proof", "3. Government ID Proof", "4. Nominee ID Proof & 1 Passport Size photo", "5. Payment Mode: Cheque, DD, NEFT, RTGS or IMPS"].map((d,i) => <div key={i} style={{ marginBottom: "3px" }}>{d}</div>)}
                        <div style={{ fontStyle: "italic", fontSize: "10px", marginTop: "6px" }}>In favour of <strong>"BENGALURU METRO CITY INFRASTRUCTURE HOUSING CO-OPERATIVE SOCIETY"</strong></div>
                      </div>
                      <div style={{ borderLeft: "1px solid #ccc", paddingLeft: "10px" }}>
                        <div style={{ fontWeight: "bold", textDecoration: "underline", marginBottom: "6px", fontSize: "12px" }}>ಅ ಸ ಸಲು ಅಗತ ವಿರುವ ಝಖಿಲೆಗಳ</div>
                        {["1. 4 ಭೋ ತದ ಫೋ", "2. ವಿಸ ಪ ಪವ", "3. ಸ ರಿ ಗರುತಿನ ಚೀ", "4. ಮಿನಿ ಐಡಿ ಪ ಪವ ಮತು 1 ಭೋ ತದ ಫೋ", "5. ಪತ ವಿ ಪ Cheque, DD, NEFT, RTGS or IMPS"].map((d,i) => <div key={i} style={{ marginBottom: "3px" }}>{d}</div>)}
                      </div>
                    </div>

                    {/* Developments */}
                    <div style={{ textAlign: "center", fontWeight: "900", fontSize: "16px", letterSpacing: "3px", marginBottom: "8px", color: "#1a5c1a" }}>DEVELOPMENTS</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: "13px", borderBottom: "2px solid #2d7a2d", paddingBottom: "4px", marginBottom: "6px" }}>North Metro City</div>
                        {["1. Devanahalli DC Office", "2. ITIR Tech Park (12,000 Acres)", "3. Amity University", "4. Harrow International School", "5. Gitam University", "6. Doddaballapura Industrial Area", "7. Padukone–Dravid Sport Academy", "8. Vihaan Public School", "9. Cambridge Institute of Technology", "10. Stonehill International School", "11. EXIDE — Lithium Ion Battery Mfr.", "12. Brigade WTC", "13. Carl Zeiss", "14. FOXCONN", "15. KIA Motors"].map((d,i) => <div key={i} style={{ marginBottom: "2px" }}>{d}</div>)}
                      </div>
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: "13px", borderBottom: "2px solid #2d7a2d", paddingBottom: "4px", marginBottom: "6px" }}>Garden City</div>
                        {["1. 135 Acres Brigade Orchards", "2. Chanakya University", "3. Sattva Park Cubix", "4. Airport T2", "5. Ramaiah Hospital", "6. METRO Phase 2A", "7. KIADB", "8. Akash Medical Institute", "9. Devanahalli Business Park", "10. Devanahalli Railway Station", "11. Proposed Embassy IT Park", "12. EXIDE — Lithium Ion Battery Mfr.", "13. Brigade WTC", "14. Carl Zeiss", "15. FOXCONN", "16. KIA Motors"].map((d,i) => <div key={i} style={{ marginBottom: "2px" }}>{d}</div>)}
                      </div>
                    </div>

                    {/* Amenities */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                      <div>
                        <div style={{ textAlign: "center", fontWeight: "900", fontSize: "14px", letterSpacing: "2px", marginBottom: "6px", color: "#1a5c1a" }}>AMENITIES</div>
                        {["1. 60ft Main Road", "2. Water Connection", "3. Under Ground Sewage Connection", "4. Drainage System", "5. Underground Electricity", "6. Entrance Arch", "7. Sewage Treatment Plant", "8. Street Lights", "9. Amphi Theater", "10. Theme Parks", "11. Club House", "12. Swimming Pool"].map((d,i) => <div key={i} style={{ marginBottom: "2px" }}>{d}</div>)}
                      </div>
                      <div>
                        <div style={{ textAlign: "center", fontWeight: "900", fontSize: "14px", letterSpacing: "2px", marginBottom: "6px", color: "#1a5c1a" }}>ROUTE MAP</div>
                        <div style={{ background: "#c8e6c9", border: "1px solid #2d7a2d", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                          <a href="https://maps.app.goo.gl/uSXL9N2KSsUHkz5o7" target="_blank" rel="noopener noreferrer" style={{ color: "#1a5c1a", fontWeight: "bold", fontSize: "12px" }}>📍 View on Google Maps →</a>
                        </div>
                      </div>
                    </div>

                    {/* Note */}
                    <div style={{ border: "1px solid #2d7a2d", padding: "8px", marginBottom: "10px", background: "#f0fff0" }}>
                      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>NOTE :</div>
                      {["Loan Facility will be available after layout plan approval from the Concerned Authorities", "Corner sites will be charged extra at the time of Allotment", "Allotment will be done on \"FIRST COME FIRST SERVE BASES\""].map((n,i) => <div key={i} style={{ marginBottom: "2px" }}>• {n}</div>)}
                    </div>

                    {/* Footer */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: "18px", fontWeight: "900", color: "#1a5c1a" }}>📞 +91 7710 556677</div>
                      <div style={{ border: "2px solid #2d7a2d", borderRadius: "50%", padding: "10px", textAlign: "center", fontSize: "10px", fontWeight: "bold", width: "80px" }}>Bookings open for General Public Also</div>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Page switcher pills */}
              <div className="flex items-center justify-center gap-3 mt-5">
                {[
                  { key: "front", label: "Front Page" },
                  { key: "back",  label: "Back Page"  },
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setOpenPage(key)}
                    className="px-5 py-2 rounded-full text-[11px] font-bold transition-all duration-200"
                    style={{
                      background: openPage === key ? "rgba(34,197,94,0.2)" : "rgba(255,255,255,0.07)",
                      border:     openPage === key ? `1px solid ${C.greenMid}70` : "1px solid rgba(255,255,255,0.15)",
                      color:      openPage === key ? C.greenMid : "rgba(255,255,255,0.38)",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* ESC hint */}
              <p className="text-center text-[10px] mt-3 tracking-widest uppercase"
                style={{ color: "rgba(255,255,255,0.2)" }}>
                Press ESC or click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
