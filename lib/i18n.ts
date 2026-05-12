export interface I18nStrings {
  code: string;
  label: string;
  pretitle: string;
  h1a: string;
  h1b: string;
  lede: string;
  namelabel: string;
  namehint: string;
  begin: string;
  enterstart: string;
  statModels: string;
  statQs: string;
  statTime: string;
  statModelsCap: string;
  statQsCap: string;
  statTimeCap: string;
  live: string;
  complete: string;
  sponsored: string;
  continue: string;
  back: string;
  seeMatch: string;
  keyContinue: string;
  keyBack: string;
  question: string;
  thinkOver: string;
  thinkH: string;
  thinkSteps: string[];
  resPre: string;
  resHeadA: string;
  resHeadB: string;
  perfect: string;
  whereBuy: string;
  alsoConsider: string;
  strengths: string;
  tradeoffs: string;
  fullReview: string;
  compareAlts: string;
  refine: string;
  best: string;
  region: string;
  editors: string;
  byEditors: string;
  errorTitle: string;
  errorBody: string;
  tryAgain: string;
  useFallback: string;
}

export const I18N: Record<string, I18nStrings> = {
  en: {
    code: 'en', label: 'English',
    pretitle: 'Your guide to a better phone',
    h1a: "Don't pick a phone.", h1b: 'Get matched to one.',
    lede: 'Seven short questions. Two minutes. One phone we\'d actually hand you — plus two close alternates and the honest reason behind each pick.',
    namelabel: 'Before we begin — what should we call you?',
    namehint: 'We only use this on this page — to make your shortlist feel like yours.',
    begin: 'Begin the seven questions',
    enterstart: 'Enter to start',
    statModels: 'Phones in scope', statQs: 'Questions', statTime: 'Then your match',
    statModelsCap: 'Every current phone — from budget picks to top-end flagships.',
    statQsCap: 'No spec-sheet headaches. Just how you actually use a phone.',
    statTimeCap: 'One top pick. Two close alternates. Clear reasons for each.',
    live: 'Live · in session', complete: 'Complete',
    sponsored: 'Sponsored',
    continue: 'Continue', back: 'Back', seeMatch: 'See my match',
    keyContinue: 'continue', keyBack: 'back',
    question: 'question',
    thinkOver: 'Working on it',
    thinkH: 'Putting together your shortlist',
    thinkSteps: [
      'Reading your priorities',
      'Searching current phones',
      'Cross-checking reviews',
      'Scoring against your weights',
      'Writing up your shortlist',
    ],
    resPre: 'For', resHeadA: "Here's the one we'd", resHeadB: 'hand you.',
    perfect: 'Perfect match', whereBuy: 'Where to buy', alsoConsider: 'Also consider',
    strengths: 'Strengths', tradeoffs: 'Trade-offs',
    fullReview: 'See full review', compareAlts: 'Compare alternates',
    refine: 'Refine', best: 'Best',
    region: 'Detected region · prices shown in this currency',
    editors: "We don't sell phones. We just point at the right one for you — and tell you why.",
    byEditors: 'the team',
    errorTitle: 'Something went wrong',
    errorBody: 'We couldn\'t reach our recommendation engine. You can try again, or we\'ll use a quick local match.',
    tryAgain: 'Try again',
    useFallback: 'Use quick match',
  },
  hi: {
    code: 'hi', label: 'हिन्दी',
    pretitle: 'बेहतर फ़ोन के लिए आपका गाइड',
    h1a: 'फ़ोन मत चुनिए।', h1b: 'मिलान कीजिए।',
    lede: 'सात छोटे सवाल। दो मिनट। एक फ़ोन जो हम वाज़ अापके हाथ में देंगे — साथ ही दो और विकल्प और हर चुनाव के पीछे की साफ़ वजह।',
    namelabel: 'शुरू करने से पहले — हम आपको क्या कहें?',
    namehint: 'हम इसका उपयोग केवल इस पेज पर करेंगे — ताकि आपकी सूची आपकी लगे।',
    begin: 'सात सवाल शुरू करें',
    enterstart: 'Enter दबाएं',
    statModels: 'उपलब्ध फ़ोन', statQs: 'सवाल', statTime: 'फिर आपका मिलान',
    statModelsCap: 'हर मौजूदा फ़ोन — किफ़ायती से लेकर टॉप फ्लैगशिप तक।',
    statQsCap: 'स्पेक की अलझन नहीं। बस आप फ़ोन कैसे इस्तेमाल करते हैं।',
    statTimeCap: 'एक टॉप पिक। दो विकल्प। हर एक के लिए साफ़ वजह।',
    live: 'लाइव · सत्र में', complete: 'पूरा',
    sponsored: 'प्रायोजित',
    continue: 'आगे', back: 'पीछे', seeMatch: 'मेरा मिलान देखें',
    keyContinue: 'आगे', keyBack: 'पीछे',
    question: 'सवाल',
    thinkOver: 'काम जारी है',
    thinkH: 'आपकी सूची तैयार की जा रही है',
    thinkSteps: ['आपकी प्राथमिकताएं पढ़ रहे हैं', 'फ़ोन खोज रहे हैं', 'समीक्षाएं जांच रहे हैं', 'आपके वज़न के अनुसार स्कोरिंग', 'आपकी सूची लिख रहे हैं'],
    resPre: 'के लिए', resHeadA: 'यह रहा फ़ोन जो हम', resHeadB: 'आपको देंगे।',
    perfect: 'सबसे अच्छा मिलान', whereBuy: 'कहां खरीदें', alsoConsider: 'ये भी देखें',
    strengths: 'खूबियां', tradeoffs: 'कमियां',
    fullReview: 'पूरी समीक्षा देखें', compareAlts: 'तुलना करें',
    refine: 'बदलें', best: 'बेहतरीन',
    region: 'पता चला क्षेत्र · इस मुद्रा में कीमतें',
    editors: 'हम फ़ोन नहीं बेचते। बस आपके लिए सही फ़ोन बताते हैं — और क्यों।',
    byEditors: 'टीम',
    errorTitle: 'कुछ गलत हो गया',
    errorBody: 'हम अनुशंसा इंजन तक नहीं पहुंच सके। दोबारा कोशिश करें।',
    tryAgain: 'दोबारा कोशिश करें',
    useFallback: 'त्वरित मिलान उपयोग करें',
  },
  es: {
    code: 'es', label: 'Español',
    pretitle: 'Tu guía para un mejor teléfono',
    h1a: 'No elijas un teléfono.', h1b: 'Que te lo emparejen.',
    lede: 'Siete preguntas cortas. Dos minutos. Un teléfono que realmente te daríamos — más dos alternativas cercanas y la razón honesta detrás de cada elección.',
    namelabel: 'Antes de empezar — ¿cómo te llamamos?',
    namehint: 'Solo lo usamos en esta página — para que tu lista se sienta tuya.',
    begin: 'Empezar las siete preguntas',
    enterstart: 'Enter para empezar',
    statModels: 'Modelos disponibles', statQs: 'Preguntas', statTime: 'Luego tu match',
    statModelsCap: 'Cada teléfono actual — de económicos a tope de gama.',
    statQsCap: 'Sin dolores de cabeza por specs. Solo cómo usas el teléfono.',
    statTimeCap: 'Una elección principal. Dos alternativas. Razones claras.',
    live: 'En vivo · en sesión', complete: 'Completo',
    sponsored: 'Patrocinado',
    continue: 'Continuar', back: 'Atrás', seeMatch: 'Ver mi match',
    keyContinue: 'continuar', keyBack: 'atrás',
    question: 'pregunta',
    thinkOver: 'Trabajando en ello',
    thinkH: 'Armando tu lista',
    thinkSteps: ['Leyendo tus prioridades', 'Buscando teléfonos', 'Cruzando reseñas', 'Puntuando según tus pesos', 'Escribiendo tu lista'],
    resPre: 'Para', resHeadA: 'Este es el que te', resHeadB: 'daríamos.',
    perfect: 'Match perfecto', whereBuy: 'Dónde comprar', alsoConsider: 'También considera',
    strengths: 'Puntos fuertes', tradeoffs: 'Compromisos',
    fullReview: 'Ver reseña completa', compareAlts: 'Comparar',
    refine: 'Ajustar', best: 'Mejor',
    region: 'Región detectada · precios en esta moneda',
    editors: 'No vendemos teléfonos. Solo señalamos el correcto para ti — y por qué.',
    byEditors: 'el equipo',
    errorTitle: 'Algo salió mal',
    errorBody: 'No pudimos llegar al motor de recomendaciones. Inténtalo de nuevo.',
    tryAgain: 'Intentar de nuevo',
    useFallback: 'Usar coincidencia rápida',
  },
};

export function getT(lang: string): I18nStrings {
  return I18N[lang] || I18N.en;
}
