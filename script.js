const form = document.getElementById('bmi-form');
const feedback = document.getElementById('form-feedback');
const inputs = Array.from(document.querySelectorAll('#bmi-form input[type="number"]'));

function showFeedback(message) {
  feedback.textContent = message;
}

function validateInput(input) {
  const value = Number(input.value);
  const min = Number(input.min);
  const max = Number(input.max);
  if (!input.value || Number.isNaN(value)) {
    return false;
  }
  return value >= min && value <= max;
}

function gatherValues() {
  const age = Number(document.getElementById('age').value.trim());
  const height = Number(document.getElementById('height').value.trim());
  const weight = Number(document.getElementById('weight').value.trim());
  const gender = document.querySelector('input[name="gender"]:checked')?.value || 'female';
  const goal = document.querySelector('input[name="goal"]:checked')?.value || 'maintain';
  return { age, height, weight, gender, goal };
}

function computeBmi(weight, height) {
  const meters = height / 100;
  return meters > 0 ? Number((weight / (meters * meters)).toFixed(1)) : 0;
}

function computeCalories(weight, height, age, gender, goal) {
  let bmr;
  if (gender === 'male') {
    bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }
  const maintenance = bmr * 1.35;
  if (goal === 'lose') return Math.round(Math.max(1200, maintenance - 320));
  if (goal === 'gain') return Math.round(maintenance + 240);
  return Math.round(maintenance);
}

function markFieldState(input, valid) {
  input.classList.toggle('invalid', !valid);
  input.classList.toggle('valid', valid);
}

function handleFieldUpdate(event) {
  const valid = validateInput(event.target);
  markFieldState(event.target, valid);
  if (valid) {
    clearFeedback();
  }
}

function clearFeedback() {
  feedback.textContent = '';
}

inputs.forEach((input) => {
  input.addEventListener('input', handleFieldUpdate);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let allValid = true;

  inputs.forEach((input) => {
    const valid = validateInput(input);
    markFieldState(input, valid);
    if (!valid) {
      allValid = false;
    }
  });

  if (!allValid) {
    showFeedback('Veuillez vérifier vos informations avant de continuer.');
    return;
  }

  clearFeedback();
  const { age, height, weight, gender, goal } = gatherValues();
  const bmi = computeBmi(weight, height);
  const calories = computeCalories(weight, height, age, gender, goal);

  const params = new URLSearchParams({
    bmi: bmi.toFixed(1),
    calories: calories.toString(),
    age: age.toString(),
    weight: weight.toFixed(1),
    height: height.toFixed(1),
    gender,
    goal
  });

  form.querySelector('button').disabled = true;
  form.querySelector('button').style.transform = 'translateY(-2px)';
  form.querySelector('button').style.boxShadow = '0 22px 46px rgba(124, 185, 124, 0.28)';

  setTimeout(() => {
    window.location.href = `results.html?${params.toString()}`;
  }, 350);
});
