export const THEMES = [
  {
    id: "aurora", name: "Aurora",
    bg: "linear-gradient(160deg,#1a1423,#2d1b3d 40%,#1e2a3a 70%,#15202b)",
    card: "rgba(255,255,255,0.055)", text: "#ede6d6", sub: "#a89db5",
    accent1: "#f4b860", accent2: "#e8644a",
    preview: ["#1a1423","#2d1b3d","#f4b860"], dark: true
  },
  {
    id: "ocean", name: "Océan",
    bg: "linear-gradient(160deg,#0a192f,#112240 40%,#1a365d 70%,#0d253f)",
    card: "rgba(255,255,255,0.06)", text: "#e2e8f0", sub: "#8892b0",
    accent1: "#64ffda", accent2: "#48bb78",
    preview: ["#0a192f","#112240","#64ffda"], dark: true
  },
  {
    id: "sunset", name: "Coucher de soleil",
    bg: "linear-gradient(160deg,#1a0a0a,#2d1520 40%,#3d1a2a 70%,#1a0f15)",
    card: "rgba(255,255,255,0.055)", text: "#f5e6e0", sub: "#c4a0a0",
    accent1: "#ff6b8a", accent2: "#ffa07a",
    preview: ["#1a0a0a","#3d1a2a","#ff6b8a"], dark: true
  },
  {
    id: "forest", name: "Forêt Zen",
    bg: "linear-gradient(160deg,#0a1a0a,#152d15 40%,#1a3a1e 70%,#0f1a0d)",
    card: "rgba(255,255,255,0.05)", text: "#e0f0e0", sub: "#8bb08b",
    accent1: "#7cff7c", accent2: "#48bb78",
    preview: ["#0a1a0a","#152d15","#7cff7c"], dark: true
  },
  {
    id: "lavender", name: "Rêve Lavande",
    bg: "linear-gradient(160deg,#1a1028,#2a1845 40%,#351d5e 70%,#1a1030)",
    card: "rgba(255,255,255,0.06)", text: "#e8e0f0", sub: "#b0a0c4",
    accent1: "#c084fc", accent2: "#a78bfa",
    preview: ["#1a1028","#2a1845","#c084fc"], dark: true
  },
  {
    id: "light", name: "Lumière Pure",
    bg: "linear-gradient(160deg,#f8f6f0,#ede8df 40%,#e8e2d8 70%,#f5f0e8)",
    card: "rgba(0,0,0,0.04)", text: "#2d2a26", sub: "#8b8580",
    accent1: "#d4874a", accent2: "#c06030",
    preview: ["#f8f6f0","#ede8df","#d4874a"], dark: false
  },
];

export const MOODS = [
  { emoji: "😔", label: "Difficile", color: "#7C8DB0" },
  { emoji: "😐", label: "Neutre", color: "#A0A8BD" },
  { emoji: "🙂", label: "Bien", color: "#E8A87C" },
  { emoji: "😊", label: "Super", color: "#F4B860" },
  { emoji: "🤩", label: "Incroyable", color: "#E8644A" },
];

export const DAYS_FR = ["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];
export const MONTHS_FR = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

export const LANG_FLAGS = {
  fr:"🇫🇷",en:"🇬🇧",es:"🇪🇸",de:"🇩🇪",pt:"🇵🇹",it:"🇮🇹",
  ar:"🇸🇦",zh:"🇨🇳",ja:"🇯🇵",ko:"🇰🇷",hi:"🇮🇳",ru:"🇷🇺",
  tr:"🇹🇷",nl:"🇳🇱",pl:"🇵🇱"
};
export const LANG_CODES = ["fr","en","es","de","pt","it","ar","zh","ja","ko","hi","ru","tr","nl","pl"];
export const LANG_NAMES = {
  fr:{fr:"Français",en:"Anglais",es:"Espagnol",de:"Allemand",pt:"Portugais",it:"Italien",ar:"Arabe",zh:"Chinois",ja:"Japonais",ko:"Coréen",hi:"Hindi",ru:"Russe",tr:"Turc",nl:"Néerlandais",pl:"Polonais"},
  en:{fr:"French",en:"English",es:"Spanish",de:"German",pt:"Portuguese",it:"Italian",ar:"Arabic",zh:"Chinese",ja:"Japanese",ko:"Korean",hi:"Hindi",ru:"Russian",tr:"Turkish",nl:"Dutch",pl:"Polish"},
  es:{fr:"Francés",en:"Inglés",es:"Español",de:"Alemán",pt:"Portugués",it:"Italiano",ar:"Árabe",zh:"Chino",ja:"Japonés",ko:"Coreano",hi:"Hindi",ru:"Ruso",tr:"Turco",nl:"Neerlandés",pl:"Polaco"},
  de:{fr:"Französisch",en:"Englisch",es:"Spanisch",de:"Deutsch",pt:"Portugiesisch",it:"Italienisch",ar:"Arabisch",zh:"Chinesisch",ja:"Japanisch",ko:"Koreanisch",hi:"Hindi",ru:"Russisch",tr:"Türkisch",nl:"Niederländisch",pl:"Polnisch"},
};
export const getLangName = (code, currentLang) => {
  const names = LANG_NAMES[currentLang] || LANG_NAMES.fr;
  return names[code] || code;
};
