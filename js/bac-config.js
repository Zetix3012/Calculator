/**
 * Configuration officielle du Baccalauréat 2026
 * Coefficients, spécialités, options et filières technologiques
 */

// ─── Spécialités Bac Général ─────────────────────────────────────────

const SPECIALITES_GENERALES = [
  { id: 'maths', label: 'Mathématiques' },
  { id: 'physique-chimie', label: 'Physique-Chimie' },
  { id: 'svt', label: 'SVT' },
  { id: 'nsi', label: 'NSI' },
  { id: 'ses', label: 'SES' },
  { id: 'hggsp', label: 'HGGSP' },
  { id: 'llcer-anglais', label: 'LLCER Anglais' },
  { id: 'llcer-espagnol', label: 'LLCER Espagnol' },
  { id: 'hlp', label: 'HLP' },
  { id: 'arts', label: 'Arts' },
  { id: 'si', label: 'SI' },
  { id: 'bio-eco', label: 'Biologie-Écologie' },
];

// ─── Filières Technologiques ─────────────────────────────────────────

const FILIERES_TECHNO = [
  { id: 'STMG', label: 'STMG', description: 'Sciences et Technologies du Management et de la Gestion' },
  { id: 'STI2D', label: 'STI2D', description: 'Sciences et Technologies de l\'Industrie et du Développement Durable' },
  { id: 'ST2S', label: 'ST2S', description: 'Sciences et Technologies de la Santé et du Social' },
  { id: 'STL', label: 'STL', description: 'Sciences et Technologies de Laboratoire' },
  { id: 'STD2A', label: 'STD2A', description: 'Sciences et Technologies du Design et des Arts Appliqués' },
  { id: 'STHR', label: 'STHR', description: 'Sciences et Technologies de l\'Hôtellerie et de la Restauration' },
  { id: 'S2TMD', label: 'S2TMD', description: 'Sciences et Techniques du Théâtre, de la Musique et de la Danse' },
];

// ─── Options ─────────────────────────────────────────────────────────

const OPTIONS = [
  { id: 'maths-expertes', label: 'Maths Expertes', coefficient: 2 },
  { id: 'maths-complementaires', label: 'Maths Complémentaires', coefficient: 2 },
  { id: 'latin', label: 'Latin', coefficient: 2 },
  { id: 'grec', label: 'Grec', coefficient: 2 },
  { id: 'dgemc', label: 'Droit et grands enjeux du monde contemporain', coefficient: 2 },
  { id: 'arts-option', label: 'Arts', coefficient: 2 },
  { id: 'lvc', label: 'Langue vivante C', coefficient: 2 },
];

// ─── Contrôle Continu (40%) ──────────────────────────────────────────

const MATIERES_CC = [
  { id: 'histoire-geo-1', label: 'Histoire-Géographie (1re)', coefficient: 3, classe: 'premiere' },
  { id: 'histoire-geo-t', label: 'Histoire-Géographie (Tle)', coefficient: 3, classe: 'terminale' },
  { id: 'lva-1', label: 'LVA (1re)', coefficient: 3, classe: 'premiere' },
  { id: 'lva-t', label: 'LVA (Tle)', coefficient: 3, classe: 'terminale' },
  { id: 'lvb-1', label: 'LVB (1re)', coefficient: 3, classe: 'premiere' },
  { id: 'lvb-t', label: 'LVB (Tle)', coefficient: 3, classe: 'terminale' },
  { id: 'enseignement-scientifique-1', label: 'Enseignement scientifique (1re)', coefficient: 3, classe: 'premiere' },
  { id: 'enseignement-scientifique-t', label: 'Enseignement scientifique (Tle)', coefficient: 3, classe: 'terminale' },
  { id: 'emc-1', label: 'EMC (1re)', coefficient: 1, classe: 'premiere' },
  { id: 'emc-t', label: 'EMC (Tle)', coefficient: 1, classe: 'terminale' },
  { id: 'specialite-abandonnee', label: 'Spécialité abandonnée (1re)', coefficient: 8, classe: 'premiere' },
  { id: 'eps', label: 'EPS', coefficient: 6, classe: 'eps' },
];

const CC_PREMIERE = MATIERES_CC.filter(m => m.classe === 'premiere');
const CC_TERMINALE = MATIERES_CC.filter(m => m.classe === 'terminale');
const CC_EPS = MATIERES_CC.filter(m => m.classe === 'eps');

// ─── Épreuves Terminales (60%) ───────────────────────────────────────

const EPREUVES_TERMINALES = [
  { id: 'francais-ecrit', label: 'Français écrit', coefficient: 5, classe: 'premiere' },
  { id: 'francais-oral', label: 'Français oral', coefficient: 5, classe: 'premiere' },
  { id: 'philosophie', label: 'Philosophie', coefficient: 8, classe: 'terminale' },
  { id: 'grand-oral', label: 'Grand Oral', coefficient: 10, classe: 'terminale' },
  { id: 'specialite-1', label: 'Spécialité 1', coefficient: 16, classe: 'terminale' },
  { id: 'specialite-2', label: 'Spécialité 2', coefficient: 16, classe: 'terminale' },
];

const EPREUVES_PREMIERE = EPREUVES_TERMINALES.filter(e => e.classe === 'premiere');
const EPREUVES_TERMINALE = EPREUVES_TERMINALES.filter(e => e.classe === 'terminale');

// ─── Mentions ────────────────────────────────────────────────────────

const MENTIONS = [
  { id: 'felicitations', label: 'Félicitations du jury', seuil: 18, color: '#7C3AED', emoji: '🏆' },
  { id: 'tres-bien', label: 'Très Bien', seuil: 16, color: '#059669', emoji: '🌟' },
  { id: 'bien', label: 'Bien', seuil: 14, color: '#2563EB', emoji: '✨' },
  { id: 'assez-bien', label: 'Assez Bien', seuil: 12, color: '#D97706', emoji: '👍' },
  { id: 'sans-mention', label: 'Sans mention', seuil: 10, color: '#6B7280', emoji: '📝' },
  { id: 'echec', label: 'Échec', seuil: 0, color: '#DC2626', emoji: '❌' },
];

// ─── Constantes ──────────────────────────────────────────────────────

const TOTAL_COEFFICIENTS_BASE = 100;
const NOTE_MAX = 20;
const SEUIL_BAC = 10;

// ─── Fonctions de calcul ─────────────────────────────────────────────

function getMention(moyenne) {
  if (moyenne >= 18) return MENTIONS[0];
  if (moyenne >= 16) return MENTIONS[1];
  if (moyenne >= 14) return MENTIONS[2];
  if (moyenne >= 12) return MENTIONS[3];
  if (moyenne >= 10) return MENTIONS[4];
  return MENTIONS[5];
}

function calculateBac(notesCC, notesTerminales, notesOptions, selectedOptions) {
  // Detail CC
  const detailCC = MATIERES_CC.map(m => {
    const note = notesCC[m.id] ?? null;
    return {
      label: m.label,
      note,
      coefficient: m.coefficient,
      points: note !== null ? note * m.coefficient : 0,
    };
  });

  // Detail Terminales
  const detailTerminales = EPREUVES_TERMINALES.map(e => {
    const note = notesTerminales[e.id] ?? null;
    return {
      label: e.label,
      note,
      coefficient: e.coefficient,
      points: note !== null ? note * e.coefficient : 0,
    };
  });

  // Detail Options (only points above 10 count)
  const detailOptions = OPTIONS.filter(o => selectedOptions.includes(o.id)).map(o => {
    const note = notesOptions[o.id] ?? null;
    const bonusPoints = note !== null && note > 10 ? (note - 10) * o.coefficient : 0;
    return {
      label: o.label,
      note,
      coefficient: o.coefficient,
      points: bonusPoints,
    };
  });

  // Totals
  const totalPointsCC = detailCC.reduce((s, d) => s + d.points, 0);
  const totalPointsTerminales = detailTerminales.reduce((s, d) => s + d.points, 0);
  const totalPointsOptions = detailOptions.reduce((s, d) => s + d.points, 0);

  const totalPoints = totalPointsCC + totalPointsTerminales + totalPointsOptions;
  const totalCoefficients = TOTAL_COEFFICIENTS_BASE;
  const maxPoints = totalCoefficients * NOTE_MAX;

  const moyenneGenerale = totalCoefficients > 0 ? totalPoints / totalCoefficients : 0;
  const pointsAvance = totalPoints - (SEUIL_BAC * totalCoefficients);
  const pourcentageReussite = maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;

  const mention = getMention(moyenneGenerale);

  // Fields completed
  const allFields = [...MATIERES_CC.map(m => m.id), ...EPREUVES_TERMINALES.map(e => e.id)];
  const optionFields = OPTIONS.filter(o => selectedOptions.includes(o.id)).map(o => o.id);
  const fieldsTotal = allFields.length + optionFields.length;
  const fieldsCompleted = allFields.filter(id => {
    const val = notesCC[id] ?? notesTerminales[id] ?? null;
    return val !== null;
  }).length + optionFields.filter(id => notesOptions[id] !== null && notesOptions[id] !== undefined).length;

  const isComplete = fieldsCompleted === fieldsTotal;

  // Repartition for chart
  const repartition = [
    { name: 'Contrôle continu', value: totalPointsCC, color: '#2563EB' },
    { name: 'Épreuves terminales', value: totalPointsTerminales, color: '#7C3AED' },
    { name: 'Options (bonus)', value: totalPointsOptions, color: '#059669' },
  ];

  return {
    moyenneGenerale: Math.round(moyenneGenerale * 100) / 100,
    totalPoints: Math.round(totalPoints * 100) / 100,
    totalCoefficients,
    maxPoints,
    pointsAvance: Math.round(pointsAvance * 100) / 100,
    pourcentageReussite: Math.round(pourcentageReussite * 100) / 100,
    mention,
    detailCC,
    detailTerminales,
    detailOptions,
    repartition,
    isComplete,
    fieldsCompleted,
    fieldsTotal,
  };
}

function calculateNeededGrade(targetMention, notesCC, notesTerminales, notesOptions, selectedOptions, targetSubjectId, targetSubjectType) {
  const targetPoints = targetMention * TOTAL_COEFFICIENTS_BASE;

  let currentPoints = 0;
  let targetCoef = 0;

  MATIERES_CC.forEach(m => {
    if (m.id === targetSubjectId && targetSubjectType === 'cc') {
      targetCoef = m.coefficient;
      return;
    }
    const note = notesCC[m.id];
    if (note !== null && note !== undefined) {
      currentPoints += note * m.coefficient;
    }
  });

  EPREUVES_TERMINALES.forEach(e => {
    if (e.id === targetSubjectId && targetSubjectType === 'terminale') {
      targetCoef = e.coefficient;
      return;
    }
    const note = notesTerminales[e.id];
    if (note !== null && note !== undefined) {
      currentPoints += note * e.coefficient;
    }
  });

  OPTIONS.filter(o => selectedOptions.includes(o.id)).forEach(o => {
    if (o.id === targetSubjectId && targetSubjectType === 'option') {
      targetCoef = o.coefficient;
      return;
    }
    const note = notesOptions[o.id];
    if (note !== null && note !== undefined && note > 10) {
      currentPoints += (note - 10) * o.coefficient;
    }
  });

  if (targetCoef === 0) return null;

  const neededPoints = targetPoints - currentPoints;
  const neededGrade = neededPoints / targetCoef;

  if (neededGrade > 20) return null;
  if (neededGrade < 0) return 0;

  return Math.round(neededGrade * 100) / 100;
}

// ─── Storage ─────────────────────────────────────────────────────────

const STORAGE_KEY = 'bac2026_simulations';
const CURRENT_KEY = 'bac2026_current';

function saveSimulation(simulation) {
  const simulations = getSimulations();
  const existingIndex = simulations.findIndex(s => s.id === simulation.id);
  if (existingIndex >= 0) {
    simulations[existingIndex] = simulation;
  } else {
    simulations.push(simulation);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations));
}

function getSimulations() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function deleteSimulation(id) {
  const simulations = getSimulations().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations));
}

function saveCurrent(data) {
  localStorage.setItem(CURRENT_KEY, JSON.stringify(data));
}

function loadCurrent() {
  try {
    const data = localStorage.getItem(CURRENT_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

function clearCurrent() {
  localStorage.removeItem(CURRENT_KEY);
}

function generateId() {
  return `sim_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}
