/**
 * Bac 2026 Calculator Application
 * Pure JavaScript implementation
 */

// ─── State ─────────────────────────────────────────────────────────────

let state = {
  step: 1,
  voie: '',
  filiereTechno: '',
  specialites: [],
  specialiteAbandonnee: '',
  selectedOptions: [],
  notesCC: {},
  notesTerminales: {},
  notesOptions: {},
  chart: null,
};

// ─── Theme Management ──────────────────────────────────────────────────

function initTheme() {
  const saved = localStorage.getItem('bac2026_theme');
  if (saved) {
    document.body.className = saved;
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.className = 'dark';
  } else {
    document.body.className = 'light';
  }
  updateThemeIcon();
}

function toggleTheme() {
  const isDark = document.body.className === 'dark';
  document.body.className = isDark ? 'light' : 'dark';
  localStorage.setItem('bac2026_theme', document.body.className);
  updateThemeIcon();
  // Update chart if exists
  if (state.chart) {
    updateResults();
  }
}

function updateThemeIcon() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const isDark = document.body.className === 'dark';
  btn.innerHTML = isDark
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
}

// ─── Mobile Menu ───────────────────────────────────────────────────────

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

// ─── FAQ Toggle ────────────────────────────────────────────────────────

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('open');
    });
  });
}

// ─── Calculator Logic ──────────────────────────────────────────────────

function initCalculator() {
  // Load saved state
  const saved = loadCurrent();
  if (saved) {
    state = { ...state, ...saved };
  }

  renderStep();
  updateResults();
  updateStepIndicator();

  // Auto-save on changes
  setInterval(() => {
    saveCurrent(state);
  }, 1000);
}

function setStep(step) {
  if (!canAdvance() && step > state.step) return;
  state.step = step;
  renderStep();
  updateStepIndicator();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextStep() {
  if (canAdvance() && state.step < 4) {
    setStep(state.step + 1);
  }
}

function prevStep() {
  if (state.step > 1) {
    setStep(state.step - 1);
  }
}

function canAdvance() {
  if (state.step === 1) {
    if (!state.voie) return false;
    if (state.voie === 'technologique' && !state.filiereTechno) return false;
    if (state.voie === 'generale' && (state.specialites.length !== 2 || !state.specialiteAbandonnee)) return false;
  }
  return true;
}

function updateStepIndicator() {
  document.querySelectorAll('.step-btn').forEach((btn, i) => {
    const stepNum = i + 1;
    btn.classList.remove('active', 'completed', 'inactive');
    if (stepNum === state.step) {
      btn.classList.add('active');
    } else if (stepNum < state.step) {
      btn.classList.add('completed');
    } else {
      btn.classList.add('inactive');
    }
  });
}

function renderStep() {
  document.querySelectorAll('.step-content').forEach((content, i) => {
    content.classList.toggle('active', i + 1 === state.step);
  });

  switch (state.step) {
    case 1:
      renderStep1();
      break;
    case 2:
      renderStep2();
      break;
    case 3:
      renderStep3();
      break;
    case 4:
      renderStep4();
      break;
  }

  updateNavButtons();
}

function updateNavButtons() {
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (prevBtn) {
    prevBtn.disabled = state.step === 1;
    prevBtn.style.opacity = state.step === 1 ? '0.3' : '1';
  }

  if (nextBtn) {
    if (state.step === 4) {
      nextBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Sauvegarder';
      nextBtn.onclick = saveCurrentSimulation;
    } else {
      nextBtn.innerHTML = 'Suivant <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
      nextBtn.onclick = nextStep;
    }
    nextBtn.disabled = !canAdvance();
    nextBtn.style.opacity = canAdvance() ? '1' : '0.3';
  }
}

// ─── Step 1: Voie & Spécialités ────────────────────────────────────────

function renderStep1() {
  // Voie selection
  document.querySelectorAll('[data-voie]').forEach(card => {
    const voie = card.dataset.voie;
    card.classList.toggle('selected', state.voie === voie);
    card.onclick = () => selectVoie(voie);
  });

  // Filière techno section
  const technoSection = document.getElementById('filiere-techno-section');
  if (technoSection) {
    technoSection.style.display = state.voie === 'technologique' ? 'block' : 'none';
  }

  // Render filières
  const technoGrid = document.getElementById('filiere-techno-grid');
  if (technoGrid && state.voie === 'technologique') {
    technoGrid.innerHTML = FILIERES_TECHNO.map(f => `
      <button class="choice-card choice-card-small ${state.filiereTechno === f.id ? 'selected' : ''}" onclick="selectFiliere('${f.id}')">
        <p class="choice-title">${f.label}</p>
        <p class="choice-desc">${f.description}</p>
      </button>
    `).join('');
  }

  // Spécialités section
  const speSection = document.getElementById('specialites-section');
  if (speSection) {
    speSection.style.display = state.voie === 'generale' ? 'block' : 'none';
  }

  // Render spécialités
  const speGrid = document.getElementById('specialites-grid');
  if (speGrid && state.voie === 'generale') {
    speGrid.innerHTML = SPECIALITES_GENERALES.map(s => {
      const isSelected = state.specialites.includes(s.id);
      const isDisabled = state.specialites.length >= 2 && !isSelected;
      return `
        <button class="choice-card choice-card-small ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}" 
                onclick="toggleSpecialite('${s.id}')" ${isDisabled ? 'disabled' : ''}>
          <p class="choice-title">${isSelected ? '✓ ' : ''}${s.label}</p>
        </button>
      `;
    }).join('');
  }

  // Spécialité abandonnée section
  const abandonSection = document.getElementById('abandon-section');
  if (abandonSection) {
    abandonSection.style.display = state.voie === 'generale' && state.specialites.length === 2 ? 'block' : 'none';
  }

  // Render spécialité abandonnée
  const abandonGrid = document.getElementById('abandon-grid');
  if (abandonGrid && state.voie === 'generale' && state.specialites.length === 2) {
    const available = SPECIALITES_GENERALES.filter(s => !state.specialites.includes(s.id));
    abandonGrid.innerHTML = available.map(s => `
      <button class="choice-card choice-card-small ${state.specialiteAbandonnee === s.id ? 'selected orange' : ''}" 
              onclick="selectAbandon('${s.id}')">
        <p class="choice-title">${state.specialiteAbandonnee === s.id ? '✓ ' : ''}${s.label}</p>
      </button>
    `).join('');
  }

  updateNavButtons();
}

function selectVoie(voie) {
  if (state.voie !== voie) {
    state.voie = voie;
    state.filiereTechno = '';
    state.specialites = [];
    state.specialiteAbandonnee = '';
  }
  renderStep1();
  updateResults();
}

function selectFiliere(filiere) {
  state.filiereTechno = filiere;
  renderStep1();
  updateNavButtons();
}

function toggleSpecialite(id) {
  if (state.specialites.includes(id)) {
    state.specialites = state.specialites.filter(s => s !== id);
    if (state.specialiteAbandonnee) {
      state.specialiteAbandonnee = '';
    }
  } else if (state.specialites.length < 2) {
    state.specialites.push(id);
  }
  renderStep1();
  updateNavButtons();
}

function selectAbandon(id) {
  state.specialiteAbandonnee = id;
  renderStep1();
  updateNavButtons();
}

// ─── Step 2: Contrôle Continu ──────────────────────────────────────────

function renderStep2() {
  const premiereGrid = document.getElementById('cc-premiere-grid');
  const terminaleGrid = document.getElementById('cc-terminale-grid');
  const epsGrid = document.getElementById('cc-eps-grid');

  if (premiereGrid) {
    premiereGrid.innerHTML = CC_PREMIERE.map(m => {
      let label = m.label;
      if (m.id === 'specialite-abandonnee' && state.specialiteAbandonnee) {
        const spe = SPECIALITES_GENERALES.find(s => s.id === state.specialiteAbandonnee);
        if (spe) label = `Spé abandonnée (${spe.label})`;
      }
      return createGradeInput(m.id, label, m.coefficient, state.notesCC[m.id], 'cc');
    }).join('');
  }

  if (terminaleGrid) {
    terminaleGrid.innerHTML = CC_TERMINALE.map(m =>
      createGradeInput(m.id, m.label, m.coefficient, state.notesCC[m.id], 'cc')
    ).join('');
  }

  if (epsGrid) {
    epsGrid.innerHTML = CC_EPS.map(m =>
      createGradeInput(m.id, m.label, m.coefficient, state.notesCC[m.id], 'cc')
    ).join('');
  }
}

// ─── Step 3: Épreuves Terminales ───────────────────────────────────────

function renderStep3() {
  const premiereGrid = document.getElementById('term-premiere-grid');
  const terminaleGrid = document.getElementById('term-terminale-grid');

  if (premiereGrid) {
    premiereGrid.innerHTML = EPREUVES_PREMIERE.map(e =>
      createGradeInput(e.id, e.label, e.coefficient, state.notesTerminales[e.id], 'terminale')
    ).join('');
  }

  if (terminaleGrid) {
    terminaleGrid.innerHTML = EPREUVES_TERMINALE.map(e => {
      let label = e.label;
      if (e.id === 'specialite-1' && state.specialites[0]) {
        const spe = SPECIALITES_GENERALES.find(s => s.id === state.specialites[0]);
        if (spe) label = `Spécialité 1 (${spe.label})`;
      }
      if (e.id === 'specialite-2' && state.specialites[1]) {
        const spe = SPECIALITES_GENERALES.find(s => s.id === state.specialites[1]);
        if (spe) label = `Spécialité 2 (${spe.label})`;
      }
      return createGradeInput(e.id, label, e.coefficient, state.notesTerminales[e.id], 'terminale');
    }).join('');
  }
}

// ─── Step 4: Options ───────────────────────────────────────────────────

function renderStep4() {
  const optionsGrid = document.getElementById('options-grid');
  const optionsNotesGrid = document.getElementById('options-notes-grid');

  if (optionsGrid) {
    optionsGrid.innerHTML = OPTIONS.map(o => `
      <button class="choice-card ${state.selectedOptions.includes(o.id) ? 'selected green' : ''}" onclick="toggleOption('${o.id}')">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span class="choice-title" style="font-size: 0.875rem;">${o.label}</span>
          <span class="grade-coef" style="background-color: #d1fae5; color: #059669;">coef. ${o.coefficient}</span>
        </div>
      </button>
    `).join('');
  }

  if (optionsNotesGrid) {
    if (state.selectedOptions.length > 0) {
      optionsNotesGrid.innerHTML = OPTIONS
        .filter(o => state.selectedOptions.includes(o.id))
        .map(o => createGradeInput(o.id, o.label, o.coefficient, state.notesOptions[o.id], 'option'))
        .join('');
      optionsNotesGrid.parentElement.style.display = 'block';
    } else {
      optionsNotesGrid.innerHTML = '';
      optionsNotesGrid.parentElement.style.display = 'none';
    }
  }

  // Objective simulator
  renderObjectiveSimulator();
}

function toggleOption(id) {
  if (state.selectedOptions.includes(id)) {
    state.selectedOptions = state.selectedOptions.filter(o => o !== id);
    delete state.notesOptions[id];
  } else {
    state.selectedOptions.push(id);
  }
  renderStep4();
  updateResults();
}

// ─── Grade Input Component ─────────────────────────────────────────────

function createGradeInput(id, label, coefficient, value, type) {
  const hasValue = value !== null && value !== undefined;
  const barWidth = hasValue ? (value / 20) * 100 : 0;
  const barColor = hasValue
    ? value >= 16 ? 'green' : value >= 14 ? 'blue' : value >= 12 ? 'yellow' : value >= 10 ? 'orange' : 'red'
    : 'gray';
  const points = hasValue ? (value * coefficient).toFixed(1) : '0';

  return `
    <div class="grade-input ${hasValue ? 'filled' : ''}" onclick="this.querySelector('input').focus()">
      <div class="grade-header">
        <label class="grade-label" for="${id}">${label}</label>
        <span class="grade-coef">coef. ${coefficient}</span>
      </div>
      <div class="grade-body">
        <input type="number" id="${id}" class="grade-value" 
               min="0" max="20" step="0.5" 
               value="${hasValue ? value : ''}" 
               placeholder="—"
               oninput="updateGrade('${id}', this.value, '${type}')"
               aria-label="Note pour ${label}">
        <span class="grade-max">/20</span>
        <div class="grade-bar">
          <div class="grade-bar-fill ${barColor}" style="width: ${barWidth}%"></div>
        </div>
      </div>
      ${hasValue ? `<div class="grade-points">= ${points} points</div>` : ''}
    </div>
  `;
}

function updateGrade(id, value, type) {
  const parsed = parseFloat(value);
  const grade = isNaN(parsed) ? null : Math.min(20, Math.max(0, parsed));

  switch (type) {
    case 'cc':
      state.notesCC[id] = grade;
      break;
    case 'terminale':
      state.notesTerminales[id] = grade;
      break;
    case 'option':
      state.notesOptions[id] = grade;
      break;
  }

  // Update the visual feedback
  const wrapper = document.getElementById(id)?.closest('.grade-input');
  if (wrapper) {
    wrapper.classList.toggle('filled', grade !== null);
    const bar = wrapper.querySelector('.grade-bar-fill');
    if (bar) {
      const width = grade !== null ? (grade / 20) * 100 : 0;
      bar.style.width = `${width}%`;
      bar.className = 'grade-bar-fill ' + (grade !== null
        ? grade >= 16 ? 'green' : grade >= 14 ? 'blue' : grade >= 12 ? 'yellow' : grade >= 10 ? 'orange' : 'red'
        : '');
    }
    const points = wrapper.querySelector('.grade-points');
    if (grade !== null) {
      const coef = parseFloat(wrapper.querySelector('.grade-coef').textContent.replace('coef. ', ''));
      if (!points) {
        const newPoints = document.createElement('div');
        newPoints.className = 'grade-points';
        newPoints.textContent = `= ${(grade * coef).toFixed(1)} points`;
        wrapper.appendChild(newPoints);
      } else {
        points.textContent = `= ${(grade * coef).toFixed(1)} points`;
      }
    } else if (points) {
      points.remove();
    }
  }

  updateResults();
}

// ─── Results Panel ─────────────────────────────────────────────────────

function updateResults() {
  const result = calculateBac(state.notesCC, state.notesTerminales, state.notesOptions, state.selectedOptions);

  // Progress
  const progressFill = document.getElementById('progress-fill');
  const progressValue = document.getElementById('progress-value');
  if (progressFill && progressValue) {
    const percent = (result.fieldsCompleted / result.fieldsTotal) * 100;
    progressFill.style.width = `${percent}%`;
    progressValue.textContent = `${result.fieldsCompleted}/${result.fieldsTotal} notes`;
  }

  // Main result
  const mainResultCard = document.getElementById('main-result-card');
  if (mainResultCard) {
    mainResultCard.style.borderColor = result.mention.color;
  }

  const mainResultIcon = document.getElementById('main-result-icon');
  if (mainResultIcon) {
    mainResultIcon.textContent = result.mention.emoji;
    mainResultIcon.style.backgroundColor = result.mention.color + '20';
  }

  const mainResultValue = document.getElementById('main-result-value');
  if (mainResultValue) {
    mainResultValue.innerHTML = `${result.moyenneGenerale.toFixed(2)}<span>/20</span>`;
  }

  const mentionBadge = document.getElementById('mention-badge');
  if (mentionBadge) {
    mentionBadge.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg> ${result.mention.label}`;
    mentionBadge.style.color = result.mention.color;
  }

  // Stats
  document.getElementById('stat-points').textContent = result.totalPoints.toFixed(1);
  document.getElementById('stat-points-max').textContent = `/ ${result.maxPoints}`;

  const avanceEl = document.getElementById('stat-avance');
  if (avanceEl) {
    avanceEl.textContent = (result.pointsAvance >= 0 ? '+' : '') + result.pointsAvance.toFixed(1);
    avanceEl.className = 'stat-value ' + (result.pointsAvance >= 0 ? 'positive' : 'negative');
  }

  document.getElementById('stat-reussite').textContent = `${result.pourcentageReussite.toFixed(1)}%`;
  document.getElementById('stat-coefs').textContent = result.totalCoefficients;

  // Chart
  updateChart(result.repartition);

  // Mentions progress
  const mentionsProgress = document.getElementById('mentions-progress');
  if (mentionsProgress) {
    mentionsProgress.innerHTML = MENTIONS.filter(m => m.seuil >= 10).map(m => {
      const target = m.seuil * result.totalCoefficients;
      const progress = Math.min((result.totalPoints / target) * 100, 100);
      const diff = result.totalPoints - target;
      const reached = diff >= 0;
      return `
        <div class="mention-progress-item">
          <div class="mention-progress-header">
            <span class="mention-progress-label">${m.emoji} ${m.label} (${m.seuil}/20)</span>
            <span class="mention-progress-status ${reached ? 'reached' : 'pending'}">
              ${reached ? '✓ Atteint' : `${Math.abs(diff).toFixed(1)} pts manquants`}
            </span>
          </div>
          <div class="mention-progress-bar">
            <div class="mention-progress-fill" style="width: ${progress}%; background-color: ${m.color};"></div>
          </div>
        </div>
      `;
    }).join('');
  }
}

function updateChart(repartition) {
  const ctx = document.getElementById('result-chart');
  if (!ctx) return;

  const data = repartition.filter(r => r.value > 0);

  if (data.length === 0) {
    if (state.chart) {
      state.chart.destroy();
      state.chart = null;
    }
    return;
  }

  const chartData = {
    labels: data.map(d => d.name),
    datasets: [{
      data: data.map(d => d.value),
      backgroundColor: data.map(d => d.color),
      borderWidth: 0,
    }],
  };

  if (state.chart) {
    state.chart.data = chartData;
    state.chart.update();
  } else {
    state.chart = new Chart(ctx, {
      type: 'doughnut',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.raw.toFixed(1)} pts`;
              }
            }
          }
        },
      },
    });
  }

  // Update legend
  const legend = document.getElementById('chart-legend');
  if (legend) {
    legend.innerHTML = data.map(d => `
      <div class="chart-legend-item">
        <div class="chart-legend-dot" style="background-color: ${d.color};"></div>
        <span class="chart-legend-label">${d.name}</span>
        <span class="chart-legend-value">${d.value.toFixed(1)} pts</span>
      </div>
    `).join('');
  }
}

// ─── Objective Simulator ───────────────────────────────────────────────

function renderObjectiveSimulator() {
  const mentionSelect = document.getElementById('objective-mention');
  const subjectSelect = document.getElementById('objective-subject');

  if (mentionSelect && !mentionSelect.innerHTML.includes('option')) {
    mentionSelect.innerHTML = MENTIONS.filter(m => m.seuil >= 10).map(m =>
      `<option value="${m.seuil}">${m.emoji} ${m.label} (${m.seuil}/20)</option>`
    ).join('');
  }

  if (subjectSelect) {
    subjectSelect.innerHTML = `
      <option value="">Choisir une matière...</option>
      <optgroup label="Contrôle continu">
        ${MATIERES_CC.map(m => `<option value="${m.id}|cc">${m.label}</option>`).join('')}
      </optgroup>
      <optgroup label="Épreuves terminales">
        ${EPREUVES_TERMINALES.map(e => `<option value="${e.id}|terminale">${e.label}</option>`).join('')}
      </optgroup>
      ${state.selectedOptions.length > 0 ? `
        <optgroup label="Options">
          ${OPTIONS.filter(o => state.selectedOptions.includes(o.id)).map(o => `<option value="${o.id}|option">${o.label}</option>`).join('')}
        </optgroup>
      ` : ''}
    `;
  }
}

function calculateObjective() {
  const mentionSelect = document.getElementById('objective-mention');
  const subjectSelect = document.getElementById('objective-subject');
  const resultDiv = document.getElementById('objective-result');

  if (!mentionSelect || !subjectSelect || !resultDiv) return;

  const targetMention = parseFloat(mentionSelect.value);
  const subjectValue = subjectSelect.value;

  if (!subjectValue) {
    resultDiv.style.display = 'none';
    return;
  }

  const [subjectId, type] = subjectValue.split('|');
  const neededGrade = calculateNeededGrade(
    targetMention,
    state.notesCC,
    state.notesTerminales,
    state.notesOptions,
    state.selectedOptions,
    subjectId,
    type
  );

  resultDiv.style.display = 'block';

  if (neededGrade !== null) {
    let hint = '';
    if (neededGrade <= 0) hint = '✅ Mention déjà atteinte !';
    else if (neededGrade <= 10) hint = '👍 Objectif très accessible';
    else if (neededGrade <= 15) hint = '💪 Objectif réalisable';
    else hint = '🎯 Objectif ambitieux';

    resultDiv.innerHTML = `
      <p class="objective-result-label">Note nécessaire</p>
      <p class="objective-result-value">${neededGrade.toFixed(2)}<span>/20</span></p>
      <p class="objective-result-hint">${hint}</p>
    `;
  } else {
    resultDiv.innerHTML = `
      <p class="objective-result-label">❌ Impossible d'atteindre cette mention avec cette seule matière.</p>
    `;
  }
}

// ─── Save / History ────────────────────────────────────────────────────

function saveCurrentSimulation() {
  const nameInput = document.getElementById('sim-name');
  const name = nameInput?.value || `Simulation ${new Date().toLocaleDateString('fr-FR')}`;

  const result = calculateBac(state.notesCC, state.notesTerminales, state.notesOptions, state.selectedOptions);

  const simulation = {
    id: generateId(),
    name,
    date: new Date().toISOString(),
    voie: state.voie,
    filiereTechno: state.filiereTechno,
    specialites: state.specialites,
    specialiteAbandonnee: state.specialiteAbandonnee,
    options: state.selectedOptions,
    notesCC: state.notesCC,
    notesTerminales: state.notesTerminales,
    notesOptions: state.notesOptions,
    moyenneGenerale: result.moyenneGenerale,
    mention: result.mention.label,
  };

  saveSimulation(simulation);
  if (nameInput) nameInput.value = '';
  alert('Simulation sauvegardée !');
}

function openHistory() {
  const modal = document.getElementById('history-modal');
  if (modal) {
    modal.classList.add('open');
    renderHistoryList();
  }
}

function closeHistory() {
  const modal = document.getElementById('history-modal');
  if (modal) {
    modal.classList.remove('open');
  }
}

function renderHistoryList() {
  const list = document.getElementById('history-list');
  if (!list) return;

  const simulations = getSimulations();

  if (simulations.length === 0) {
    list.innerHTML = '<p class="empty-state">Aucune simulation sauvegardée</p>';
    return;
  }

  list.innerHTML = simulations.map(sim => `
    <div class="simulation-item">
      <div class="simulation-info">
        <h4>${sim.name}</h4>
        <p>${new Date(sim.date).toLocaleDateString('fr-FR')} — ${sim.moyenneGenerale?.toFixed(2)}/20 — ${sim.mention}</p>
      </div>
      <button class="simulation-delete" onclick="deleteSim('${sim.id}')">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
      </button>
    </div>
  `).join('');
}

function deleteSim(id) {
  if (confirm('Supprimer cette simulation ?')) {
    deleteSimulation(id);
    renderHistoryList();
  }
}

function resetCalculator() {
  if (confirm('Réinitialiser toutes les données ?')) {
    state = {
      step: 1,
      voie: '',
      filiereTechno: '',
      specialites: [],
      specialiteAbandonnee: '',
      selectedOptions: [],
      notesCC: {},
      notesTerminales: {},
      notesOptions: {},
      chart: null,
    };
    clearCurrent();
    renderStep();
    updateResults();
    updateStepIndicator();
  }
}

// ─── Export / Share ────────────────────────────────────────────────────

function exportPDF() {
  window.print();
}

function shareResult() {
  const result = calculateBac(state.notesCC, state.notesTerminales, state.notesOptions, state.selectedOptions);
  const text = `Ma simulation Bac 2026 : ${result.moyenneGenerale.toFixed(2)}/20 — ${result.mention.label}`;

  if (navigator.share) {
    navigator.share({
      title: 'Ma simulation Bac 2026',
      text,
      url: window.location.href,
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(text).then(() => {
      alert('Résultat copié dans le presse-papiers !');
    });
  }
}

// ─── Init ──────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFAQ();

  // Check if we're on the calculator page
  if (document.getElementById('calculator-app')) {
    initCalculator();
  }
});
