const loadingScreen = document.getElementById('loadingScreen');
const bmiValue = document.getElementById('bmiValue');
const bmiCategory = document.getElementById('bmiCategory');
const bmiMessage = document.getElementById('bmiMessage');
const caloriesValue = document.getElementById('caloriesValue');
const mealsValue = document.getElementById('mealsValue');
const goalValue = document.getElementById('goalValue');
const ageValue = document.getElementById('ageValue');
const weightValue = document.getElementById('weightValue');
const heightValue = document.getElementById('heightValue');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function parseFloatOrEmpty(value) {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseIntOrEmpty(value) {
  const parsed = parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function categoryFromBmi(bmi) {
  if (bmi === null) {
    return { label: '--', category: '--', message: 'Données manquantes pour afficher ton bilan.', color: 'rgba(255,255,255,0.8)', percent: 10 };
  }
  if (bmi < 18.5) {
    return { label: 'Ton corps mérite plus d’énergie 💕', category: 'Maigreur', color: 'rgba(240,196,209,0.32)', percent: 18 };
  }
  if (bmi < 25) {
    return { label: 'Tu es dans une belle harmonie 🌿', category: 'Normal', color: 'rgba(144,212,184,0.38)', percent: 60 };
  }
  if (bmi < 30) {
    return { label: 'On peut affiner doucement ✨', category: 'Surpoids', color: 'rgba(248,227,222,0.42)', percent: 78 };
  }
  return { label: 'Un petit rééquilibrage peut faire la différence 💫', category: 'Obésité', color: 'rgba(232,180,196,0.38)', percent: 92 };
}

function goalText(goal) {
  if (!goal) return '--';
  if (goal === 'lose') return 'Perdre';
  if (goal === 'maintain') return 'Maintenir';
  if (goal === 'gain') return 'Gagner';
  return '--';
}

function mealsFromBmi(bmi) {
  if (bmi === null) return '--';
  if (bmi < 18.5) return '4-5';
  if (bmi < 25) return '3';
  if (bmi < 30) return '2-3';
  return '2';
}

function displayValue(value, unit = '') {
  if (value === null) return '--';
  return `${value}${unit}`;
}

function fillResults() {
  const rawBmi = parseFloatOrEmpty(getParam('bmi'));
  const calories = parseIntOrEmpty(getParam('calories'));
  const age = parseIntOrEmpty(getParam('age'));
  const weight = parseFloatOrEmpty(getParam('weight'));
  const height = parseFloatOrEmpty(getParam('height'));
  const goal = getParam('goal');

  const info = categoryFromBmi(rawBmi);

  bmiValue.textContent = rawBmi !== null ? rawBmi.toFixed(1) : '--';
  bmiCategory.textContent = info.category;
  bmiCategory.style.background = info.color;
  bmiMessage.textContent = info.label;
  caloriesValue.textContent = displayValue(calories, ' kcal');
  mealsValue.textContent = mealsFromBmi(rawBmi);
  goalValue.textContent = goalText(goal);
  ageValue.textContent = displayValue(age, ' ans');
  weightValue.textContent = displayValue(weight, ' kg');
  heightValue.textContent = displayValue(height, ' cm');

  const progress = rawBmi !== null ? info.percent : 10;
  progressFill.style.width = `${progress}%`;
  progressText.textContent = rawBmi !== null ? `${progress}%` : '--';
}

function hideLoading() {
  loadingScreen.classList.add('hidden');
}

window.addEventListener('DOMContentLoaded', () => {
  fillResults();
  setTimeout(hideLoading, 2000);
});
