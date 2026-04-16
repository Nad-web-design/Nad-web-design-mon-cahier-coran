import React, { useMemo, useState } from "react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const SOURATES = [
  { id: 1, numero: 1, nom: "Al-Fatiha", nomArabe: "الفاتحة", versets: 7, juz: 1, type: "Mecquoise", memo: 100 },
  { id: 2, numero: 2, nom: "Al-Baqara", nomArabe: "البقرة", versets: 286, juz: 1, type: "Médinoise", memo: 45 },
  { id: 3, numero: 3, nom: "Al-Imran", nomArabe: "آل عمران", versets: 200, juz: 3, type: "Médinoise", memo: 30 },
  { id: 4, numero: 4, nom: "An-Nisa", nomArabe: "النساء", versets: 176, juz: 4, type: "Médinoise", memo: 10 },
  { id: 5, numero: 5, nom: "Al-Maida", nomArabe: "المائدة", versets: 120, juz: 6, type: "Médinoise", memo: 0 },
  { id: 6, numero: 18, nom: "Al-Kahf", nomArabe: "الكهف", versets: 110, juz: 15, type: "Mecquoise", memo: 80 },
  { id: 7, numero: 36, nom: "Ya-Sin", nomArabe: "يس", versets: 83, juz: 22, type: "Mecquoise", memo: 60 },
  { id: 8, numero: 55, nom: "Ar-Rahman", nomArabe: "الرحمن", versets: 78, juz: 27, type: "Mecquoise", memo: 90 },
  { id: 9, numero: 67, nom: "Al-Mulk", nomArabe: "الملك", versets: 30, juz: 29, type: "Mecquoise", memo: 100 },
  { id: 10, numero: 112, nom: "Al-Ikhlas", nomArabe: "الإخلاص", versets: 4, juz: 30, type: "Mecquoise", memo: 100 },
  { id: 11, numero: 113, nom: "Al-Falaq", nomArabe: "الفلق", versets: 5, juz: 30, type: "Mecquoise", memo: 100 },
  { id: 12, numero: 114, nom: "An-Nas", nomArabe: "الناس", versets: 6, juz: 30, type: "Mecquoise", memo: 100 },
];

const VERSETS = {
  1: [
    { id: 1, numero: 1, arabe: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", transliteration: "Bismillāhi r-raḥmāni r-raḥīm", traduction: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.", memo: true },
    { id: 2, numero: 2, arabe: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", transliteration: "Al-ḥamdu lillāhi rabbi l-ʿālamīn", traduction: "Louange à Allah, Seigneur de l'univers.", memo: true },
    { id: 3, numero: 3, arabe: "الرَّحْمَٰنِ الرَّحِيمِ", transliteration: "Ar-raḥmāni r-raḥīm", traduction: "Le Tout Miséricordieux, le Très Miséricordieux,", memo: true },
    { id: 4, numero: 4, arabe: "مَالِكِ يَوْمِ الدِّينِ", transliteration: "Māliki yawmi d-dīn", traduction: "Maître du Jour de la rétribution.", memo: false },
    { id: 5, numero: 5, arabe: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", transliteration: "Iyyāka naʿbudu wa-iyyāka nastaʿīn", traduction: "C'est Toi [Seul] que nous adorons, et c'est Toi [Seul] dont nous implorons le secours.", memo: false },
    { id: 6, numero: 6, arabe: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", transliteration: "Ihdinā ṣ-ṣirāṭa l-mustaqīm", traduction: "Guide-nous dans le droit chemin,", memo: true },
    { id: 7, numero: 7, arabe: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", transliteration: "Ṣirāṭa llaḏīna anʿamta ʿalayhim ġayri l-maġḍūbi ʿalayhim wa-lā ḍ-ḍāllīn", traduction: "le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.", memo: false },
  ],
};

const FAVORIS_INIT = [
  { id: 1, sourateId: 1, sourateNom: "Al-Fatiha", versetNumero: 1, arabe: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", traduction: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
  { id: 2, sourateId: 1, sourateNom: "Al-Fatiha", versetNumero: 6, arabe: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", traduction: "Guide-nous dans le droit chemin," },
  { id: 3, sourateId: 9, sourateNom: "Al-Mulk", versetNumero: 1, arabe: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ", traduction: "Béni soit Celui en la main de Qui est la Royauté." },
];

const JOURNAL_INIT = [
  { id: 1, date: "2024-01-15", sourateNom: "Al-Fatiha", versetsRevises: "1-7", duree: 20, notes: "Bonne session, révision complète de la sourate.", humeur: "😊" },
  { id: 2, date: "2024-01-16", sourateNom: "Al-Mulk", versetsRevises: "1-10", duree: 35, notes: "Quelques difficultés sur les versets 7-9.", humeur: "😐" },
  { id: 3, date: "2024-01-17", sourateNom: "Al-Ikhlas", versetsRevises: "1-4", duree: 15, notes: "Parfaite mémorisation, à consolider.", humeur: "😊" },
  { id: 4, date: "2024-01-18", sourateNom: "Ya-Sin", versetsRevises: "1-20", duree: 50, notes: "Longue session productive.", humeur: "🌟" },
];

// ─── Theme ────────────────────────────────────────────────────────────────────

const THEMES = {
  light: {
    bg: "#f8f9fa",
    surface: "#ffffff",
    surfaceAlt: "#f1f3f5",
    primary: "#2d7d46",
    primaryLight: "#e8f5e9",
    accent: "#c8a84b",
    text: "#212529",
    textSecondary: "#6c757d",
    border: "#dee2e6",
    navBg: "#ffffff",
    cardShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  dark: {
    bg: "#0d1117",
    surface: "#161b22",
    surfaceAlt: "#21262d",
    primary: "#3fb950",
    primaryLight: "#1a2f1e",
    accent: "#d4a843",
    text: "#e6edf3",
    textSecondary: "#8b949e",
    border: "#30363d",
    navBg: "#161b22",
    cardShadow: "0 2px 8px rgba(0,0,0,0.4)",
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function ProgressBar({ value, color, height = 6 }) {
  return (
    <div style={{ background: "#e0e0e0", borderRadius: 99, height, overflow: "hidden" }}>
      <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 99, transition: "width 0.4s ease" }} />
    </div>
  );
}

function Badge({ label, color, bg }) {
  return (
    <span style={{ fontSize: 11, fontWeight: 600, color, background: bg, padding: "2px 8px", borderRadius: 99 }}>
      {label}
    </span>
  );
}

// ─── Screens ──────────────────────────────────────────────────────────────────

function SplashScreen({ onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      height: "100%", background: "linear-gradient(160deg,#1a4731 0%,#2d7d46 60%,#c8a84b 100%)",
      color: "#fff",
    }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>📖</div>
      <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: 1, textAlign: "center", marginBottom: 8 }}>
        Mon Cahier du Coran
      </h1>
      <p style={{ fontSize: 16, opacity: 0.85, marginBottom: 40 }}>مذكرة القرآن الكريم</p>
      <div style={{ width: 48, height: 4, borderRadius: 99, background: "rgba(255,255,255,0.4)", overflow: "hidden" }}>
        <div style={{ width: "60%", height: "100%", background: "#fff", borderRadius: 99, animation: "none" }} />
      </div>
    </div>
  );
}

function HomeScreen({ theme, t, sourates, onSourateClick, favoris }) {
  const totalVersets = useMemo(() => sourates.reduce((s, x) => s + x.versets, 0), [sourates]);
  const memoGlobal = useMemo(() => {
    const total = sourates.reduce((s, x) => s + x.versets * (x.memo / 100), 0);
    return Math.round((total / totalVersets) * 100);
  }, [sourates, totalVersets]);

  return (
    <div style={{ padding: "16px", overflowY: "auto", height: "100%" }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <p style={{ color: t.textSecondary, fontSize: 13 }}>Bienvenue 👋</p>
        <h2 style={{ color: t.text, fontSize: 22, fontWeight: 800 }}>Mon Cahier du Coran</h2>
      </div>

      {/* Stats card */}
      <div style={{ background: `linear-gradient(135deg,${t.primary},#1a4731)`, borderRadius: 16, padding: 20, marginBottom: 20, color: "#fff" }}>
        <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 4 }}>Progression globale</p>
        <p style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>{memoGlobal}%</p>
        <ProgressBar value={memoGlobal} color="rgba(255,255,255,0.9)" height={8} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12, opacity: 0.85 }}>
          <span>{sourates.length} sourates</span>
          <span>{totalVersets} versets</span>
          <span>{favoris.length} favoris</span>
        </div>
      </div>

      {/* Quick access */}
      <h3 style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Accès rapide</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[
          { icon: "📊", label: "Ma progression", sub: `${memoGlobal}% mémorisé` },
          { icon: "⭐", label: "Mes favoris", sub: `${favoris.length} versets` },
          { icon: "📝", label: "Mon journal", sub: `${JOURNAL_INIT.length} entrées` },
          { icon: "🔍", label: "Rechercher", sub: "Versets & Sourates" },
        ].map((item) => (
          <div key={item.label} style={{
            background: t.surface, borderRadius: 12, padding: 14,
            boxShadow: t.cardShadow, cursor: "pointer",
          }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{item.icon}</div>
            <p style={{ color: t.text, fontSize: 13, fontWeight: 700 }}>{item.label}</p>
            <p style={{ color: t.textSecondary, fontSize: 11, marginTop: 2 }}>{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Sourates list */}
      <h3 style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Toutes les sourates</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {sourates.map((s) => (
          <div key={s.id} onClick={() => onSourateClick(s)} style={{
            background: t.surface, borderRadius: 12, padding: "12px 16px",
            boxShadow: t.cardShadow, cursor: "pointer", display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, background: t.primaryLight,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: t.primary, fontWeight: 800, fontSize: 14, flexShrink: 0,
            }}>
              {s.numero}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ color: t.text, fontSize: 14, fontWeight: 700 }}>{s.nom}</p>
                <p style={{ color: t.accent, fontSize: 16, fontWeight: 700, fontFamily: "serif" }}>{s.nomArabe}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                <Badge label={s.type} color={t.primary} bg={t.primaryLight} />
                <span style={{ color: t.textSecondary, fontSize: 11 }}>{s.versets} versets · Juz {s.juz}</span>
              </div>
              <div style={{ marginTop: 6 }}>
                <ProgressBar value={s.memo} color={t.primary} />
              </div>
            </div>
            <span style={{ color: t.textSecondary, fontSize: 18, marginLeft: 4 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LectureScreen({ theme, t, sourate, versets, onBack }) {
  const [showTrans, setShowTrans] = useState(true);
  const [showTranslit, setShowTranslit] = useState(false);

  if (!sourate) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: t.textSecondary }}>
        <p style={{ fontSize: 40, marginBottom: 12 }}>📖</p>
        <p>Sélectionne une sourate</p>
      </div>
    );
  }

  const vs = versets[sourate.numero] || [];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ background: t.surface, padding: "12px 16px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: t.primary, padding: 0 }}>‹</button>
        <div style={{ flex: 1 }}>
          <p style={{ color: t.text, fontWeight: 800, fontSize: 16 }}>{sourate.nom}</p>
          <p style={{ color: t.textSecondary, fontSize: 12 }}>{sourate.nomArabe} · {sourate.versets} versets</p>
        </div>
        <Badge label={`${sourate.memo}%`} color="#fff" bg={t.primary} />
      </div>

      {/* Options */}
      <div style={{ background: t.surfaceAlt, padding: "8px 16px", display: "flex", gap: 12, borderBottom: `1px solid ${t.border}` }}>
        {[["Traduction", showTrans, setShowTrans], ["Translitération", showTranslit, setShowTranslit]].map(([label, val, set]) => (
          <button key={label} onClick={() => set(!val)} style={{
            fontSize: 12, padding: "4px 12px", borderRadius: 99, border: "none", cursor: "pointer",
            background: val ? t.primary : t.border, color: val ? "#fff" : t.text, fontWeight: 600,
          }}>
            {label}
          </button>
        ))}
      </div>

      {/* Versets */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
        {vs.length === 0 ? (
          <p style={{ textAlign: "center", color: t.textSecondary, marginTop: 40 }}>
            Aucun verset disponible pour cette sourate (données de démonstration).
          </p>
        ) : (
          vs.map((v) => (
            <div key={v.id} style={{
              background: t.surface, borderRadius: 14, padding: 16,
              boxShadow: t.cardShadow, borderLeft: v.memo ? `3px solid ${t.primary}` : `3px solid transparent`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8, background: t.primaryLight,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: t.primary, fontWeight: 800, fontSize: 12, flexShrink: 0,
                }}>
                  {v.numero}
                </div>
                {v.memo && <span style={{ fontSize: 14 }}>✅</span>}
              </div>
              <p style={{
                color: t.text, fontSize: 22, textAlign: "right", lineHeight: 1.9,
                fontFamily: "Georgia, serif", direction: "rtl",
              }}>
                {v.arabe}
              </p>
              {showTranslit && (
                <p style={{ color: t.accent, fontSize: 13, fontStyle: "italic", marginTop: 8 }}>{v.transliteration}</p>
              )}
              {showTrans && (
                <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 6, lineHeight: 1.6 }}>{v.traduction}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ProgressScreen({ theme, t, sourates }) {
  const total = useMemo(() => sourates.reduce((s, x) => s + x.versets, 0), [sourates]);
  const memorisés = useMemo(() => sourates.reduce((s, x) => s + Math.round(x.versets * (x.memo / 100)), 0), [sourates]);
  const global = Math.round((memorisés / total) * 100);

  const tiers = [
    { label: "Mémorisé (≥ 80%)", color: "#2d7d46", items: sourates.filter((s) => s.memo >= 80) },
    { label: "En cours (20–79%)", color: "#c8a84b", items: sourates.filter((s) => s.memo >= 20 && s.memo < 80) },
    { label: "À commencer (< 20%)", color: "#e74c3c", items: sourates.filter((s) => s.memo < 20) },
  ];

  return (
    <div style={{ overflowY: "auto", height: "100%", padding: 16 }}>
      <h2 style={{ color: t.text, fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Ma Progression</h2>

      {/* Global stat */}
      <div style={{ background: `linear-gradient(135deg,${t.primary},#1a4731)`, borderRadius: 16, padding: 20, marginBottom: 20, color: "#fff" }}>
        <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 4 }}>Mémorisation globale</p>
        <p style={{ fontSize: 42, fontWeight: 800 }}>{global}%</p>
        <ProgressBar value={global} color="rgba(255,255,255,0.85)" height={10} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12, opacity: 0.85 }}>
          <span>{memorisés} / {total} versets</span>
          <span>{sourates.filter((s) => s.memo === 100).length} sourates complètes</span>
        </div>
      </div>

      {/* Tiers */}
      {tiers.map(({ label, color, items }) => (
        <div key={label} style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
            <h3 style={{ color: t.text, fontSize: 14, fontWeight: 700 }}>{label}</h3>
            <span style={{ color: t.textSecondary, fontSize: 12 }}>({items.length})</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {items.map((s) => (
              <div key={s.id} style={{ background: t.surface, borderRadius: 12, padding: "10px 14px", boxShadow: t.cardShadow }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ color: t.text, fontSize: 13, fontWeight: 700 }}>{s.nom}</span>
                  <span style={{ color, fontSize: 13, fontWeight: 700 }}>{s.memo}%</span>
                </div>
                <ProgressBar value={s.memo} color={color} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function FavorisScreen({ theme, t, favoris, onRemove }) {
  if (favoris.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: t.textSecondary }}>
        <p style={{ fontSize: 48, marginBottom: 12 }}>⭐</p>
        <p style={{ fontWeight: 700, marginBottom: 4 }}>Aucun favori</p>
        <p style={{ fontSize: 13 }}>Ajoute des versets depuis la lecture.</p>
      </div>
    );
  }
  return (
    <div style={{ overflowY: "auto", height: "100%", padding: 16 }}>
      <h2 style={{ color: t.text, fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Mes Favoris ({favoris.length})</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {favoris.map((f) => (
          <div key={f.id} style={{ background: t.surface, borderRadius: 14, padding: 16, boxShadow: t.cardShadow }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <Badge label={f.sourateNom} color={t.primary} bg={t.primaryLight} />
                <span style={{ color: t.textSecondary, fontSize: 12 }}>V. {f.versetNumero}</span>
              </div>
              <button onClick={() => onRemove(f.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#e74c3c" }}>🗑️</button>
            </div>
            <p style={{ color: t.text, fontSize: 20, textAlign: "right", lineHeight: 1.9, fontFamily: "Georgia, serif", direction: "rtl", marginBottom: 6 }}>
              {f.arabe}
            </p>
            <p style={{ color: t.textSecondary, fontSize: 13, lineHeight: 1.6 }}>{f.traduction}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function JournalScreen({ theme, t, journal, onAdd, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ sourateNom: "", versetsRevises: "", duree: "", notes: "", humeur: "😊" });

  const humeurs = ["😊", "😐", "😔", "🌟", "💪"];

  const handleSubmit = () => {
    if (!form.sourateNom || !form.duree) return;
    onAdd({ ...form, date: new Date().toISOString().slice(0, 10), id: Date.now(), duree: Number(form.duree) });
    setForm({ sourateNom: "", versetsRevises: "", duree: "", notes: "", humeur: "😊" });
    setShowForm(false);
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "16px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: t.text, fontSize: 20, fontWeight: 800 }}>Mon Journal</h2>
        <button onClick={() => setShowForm(!showForm)} style={{
          background: t.primary, color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontWeight: 700, fontSize: 13,
        }}>
          {showForm ? "Annuler" : "+ Ajouter"}
        </button>
      </div>

      {showForm && (
        <div style={{ margin: "12px 16px", background: t.surface, borderRadius: 14, padding: 16, boxShadow: t.cardShadow }}>
          <h3 style={{ color: t.text, fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Nouvelle session</h3>
          {[
            { label: "Sourate", key: "sourateNom", placeholder: "ex: Al-Fatiha" },
            { label: "Versets révisés", key: "versetsRevises", placeholder: "ex: 1-7" },
            { label: "Durée (min)", key: "duree", placeholder: "ex: 30", type: "number" },
            { label: "Notes", key: "notes", placeholder: "Observations..." },
          ].map(({ label, key, placeholder, type }) => (
            <div key={key} style={{ marginBottom: 10 }}>
              <label style={{ color: t.textSecondary, fontSize: 12, display: "block", marginBottom: 4 }}>{label}</label>
              <input
                type={type || "text"}
                value={form[key]}
                onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                placeholder={placeholder}
                style={{
                  width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${t.border}`,
                  background: t.surfaceAlt, color: t.text, fontSize: 13, outline: "none",
                }}
              />
            </div>
          ))}
          <div style={{ marginBottom: 12 }}>
            <label style={{ color: t.textSecondary, fontSize: 12, display: "block", marginBottom: 6 }}>Humeur</label>
            <div style={{ display: "flex", gap: 8 }}>
              {humeurs.map((h) => (
                <button key={h} onClick={() => setForm((p) => ({ ...p, humeur: h }))} style={{
                  fontSize: 24, background: form.humeur === h ? t.primaryLight : "none",
                  border: form.humeur === h ? `2px solid ${t.primary}` : "2px solid transparent",
                  borderRadius: 8, padding: 4, cursor: "pointer",
                }}>
                  {h}
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleSubmit} style={{
            width: "100%", background: t.primary, color: "#fff", border: "none",
            borderRadius: 10, padding: "10px", cursor: "pointer", fontWeight: 700, fontSize: 14,
          }}>
            Enregistrer
          </button>
        </div>
      )}

      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {journal.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: t.textSecondary }}>
            <p style={{ fontSize: 48, marginBottom: 12 }}>📝</p>
            <p style={{ fontWeight: 700 }}>Aucune entrée</p>
          </div>
        ) : (
          [...journal].reverse().map((j) => (
            <div key={j.id} style={{ background: t.surface, borderRadius: 14, padding: 16, boxShadow: t.cardShadow }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div>
                  <span style={{ fontSize: 20, marginRight: 8 }}>{j.humeur}</span>
                  <span style={{ color: t.text, fontWeight: 700, fontSize: 14 }}>{j.sourateNom}</span>
                </div>
                <button onClick={() => onDelete(j.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e74c3c", fontSize: 16 }}>🗑️</button>
              </div>
              <div style={{ display: "flex", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                <Badge label={j.date} color={t.textSecondary} bg={t.surfaceAlt} />
                {j.versetsRevises && <Badge label={`V. ${j.versetsRevises}`} color={t.primary} bg={t.primaryLight} />}
                <Badge label={`${j.duree} min`} color={t.accent} bg={t.surfaceAlt} />
              </div>
              {j.notes && <p style={{ color: t.textSecondary, fontSize: 13, lineHeight: 1.6 }}>{j.notes}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Bottom Navigation ────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "home", icon: "🏠", label: "Accueil" },
  { id: "lecture", icon: "📖", label: "Lecture" },
  { id: "progres", icon: "📊", label: "Progrès" },
  { id: "favoris", icon: "⭐", label: "Favoris" },
  { id: "journal", icon: "📝", label: "Journal" },
];

function BottomNav({ current, onChange, t }) {
  return (
    <div style={{
      display: "flex", borderTop: `1px solid ${t.border}`,
      background: t.navBg, flexShrink: 0,
    }}>
      {NAV_ITEMS.map((item) => {
        const active = current === item.id;
        return (
          <button key={item.id} onClick={() => onChange(item.id)} style={{
            flex: 1, padding: "8px 0 6px", display: "flex", flexDirection: "column",
            alignItems: "center", gap: 2, background: "none", border: "none", cursor: "pointer",
          }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? t.primary : t.textSecondary }}>
              {item.label}
            </span>
            {active && (
              <div style={{ width: 20, height: 2, borderRadius: 99, background: t.primary }} />
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [tab, setTab] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [sourates, setSourates] = useState(SOURATES);
  const [favoris, setFavoris] = useState(FAVORIS_INIT);
  const [journal, setJournal] = useState(JOURNAL_INIT);
  const [selectedSourate, setSelectedSourate] = useState(null);

  const t = THEMES[darkMode ? "dark" : "light"];

  const handleSourateClick = (s) => {
    setSelectedSourate(s);
    setTab("lecture");
  };

  const handleRemoveFavori = (id) => setFavoris((f) => f.filter((x) => x.id !== id));
  const handleAddJournal = (entry) => setJournal((j) => [...j, entry]);
  const handleDeleteJournal = (id) => setJournal((j) => j.filter((x) => x.id !== id));

  // Phone frame style
  const frame = {
    width: "100%",
    maxWidth: 390,
    height: "100vh",
    maxHeight: 844,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    background: t.bg,
    overflow: "hidden",
    position: "relative",
    boxShadow: "0 0 60px rgba(0,0,0,0.25)",
  };

  if (screen === "splash") {
    return (
      <div style={frame}>
        <SplashScreen onDone={() => setScreen("main")} />
      </div>
    );
  }

  const renderTab = () => {
    switch (tab) {
      case "home":
        return <HomeScreen theme={darkMode} t={t} sourates={sourates} onSourateClick={handleSourateClick} favoris={favoris} />;
      case "lecture":
        return (
          <LectureScreen
            theme={darkMode} t={t}
            sourate={selectedSourate}
            versets={VERSETS}
            onBack={() => setTab("home")}
          />
        );
      case "progres":
        return <ProgressScreen theme={darkMode} t={t} sourates={sourates} />;
      case "favoris":
        return <FavorisScreen theme={darkMode} t={t} favoris={favoris} onRemove={handleRemoveFavori} />;
      case "journal":
        return <JournalScreen theme={darkMode} t={t} journal={journal} onAdd={handleAddJournal} onDelete={handleDeleteJournal} />;
      default:
        return null;
    }
  };

  return (
    <div style={frame}>
      {/* Status bar */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "8px 16px 4px", background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0,
      }}>
        <span style={{ color: t.text, fontSize: 13, fontWeight: 700 }}>
          {new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
        </span>
        <span style={{ color: t.text, fontSize: 13, fontWeight: 800, letterSpacing: 0.5 }}>Mon Cahier du Coran</span>
        <button
          onClick={() => setDarkMode((d) => !d)}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 18, padding: 0, lineHeight: 1,
          }}
          title="Changer le thème"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {renderTab()}
      </div>

      {/* Bottom navigation */}
      <BottomNav current={tab} onChange={setTab} t={t} />
    </div>
  );
}
