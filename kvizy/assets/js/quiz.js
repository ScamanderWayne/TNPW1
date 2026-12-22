document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('quiz-app');
  if (!app) return;

  const subject = app.dataset.subject;
  const questionText = document.getElementById('question-text');
  const questionImage = document.getElementById('question-image');
  const optionsList = document.getElementById('options-list');
  const feedback = document.getElementById('feedback');
  const nextBtn = document.getElementById('next-btn');

  let allQuestions = [];
  let currentQuestion = null;

  // Zjistíme relativní cestu k questions.json podle aktuálního umístění
  const basePath = document.querySelector('script[src*="quiz.js"]').src
    .replace(/\/assets\/js\/quiz\.js$/, '');
  const jsonUrl = basePath + '/questions.json';

  fetch(jsonUrl)
    .then(r => {
      if (!r.ok) throw new Error('Nepodařilo se načíst otázky');
      return r.json();
    })
    .then(data => {
      allQuestions = data.filter(q => q.subject === subject);
      if (allQuestions.length === 0) {
        questionText.textContent = 'Zatím zde nejsou žádné otázky pro tento předmět.';
        return;
      }
      loadRandomQuestion();
    })
    .catch(err => {
      questionText.textContent = 'Chyba při načítání otázek: ' + err.message;
    });

  function loadRandomQuestion() {
    feedback.innerHTML = '';
    nextBtn.style.display = 'none';
    optionsList.innerHTML = '';
    questionImage.innerHTML = '';

    const idx = Math.floor(Math.random() * allQuestions.length);
    currentQuestion = allQuestions[idx];

    questionText.textContent = currentQuestion.question;

    if (currentQuestion.image && currentQuestion.image.trim() !== '') {
      const img = document.createElement('img');
      img.src = currentQuestion.image;
      img.alt = 'Obrázek k otázce';
      questionImage.appendChild(img);
    }

    const opts = currentQuestion.options;
    Object.keys(opts).forEach(key => {
      const btn = document.createElement('button');
      btn.textContent = key + ': ' + opts[key];
      btn.dataset.option = key;
      btn.addEventListener('click', () => checkAnswer(key, btn));
      optionsList.appendChild(btn);
    });
  }

  function checkAnswer(selectedKey, selectedBtn) {
    const buttons = optionsList.querySelectorAll('button');
    buttons.forEach(b => b.disabled = true);

    const correctKey = currentQuestion.correct;

    if (selectedKey === correctKey) {
      selectedBtn.style.backgroundColor = '#4caf50';
      selectedBtn.style.borderColor = '#388e3c';
      selectedBtn.style.color = '#fff';
      feedback.innerHTML = '<span style="color:#4caf50; font-weight:bold;">Správně!</span>';
    } else {
      selectedBtn.style.backgroundColor = '#f44336';
      selectedBtn.style.borderColor = '#c62828';
      selectedBtn.style.color = '#fff';
      feedback.innerHTML = '<span style="color:#f44336; font-weight:bold;">Špatně.</span> Správná odpověď je zvýrazněna zeleně.';
      const correctBtn = optionsList.querySelector('button[data-option="' + correctKey + '"]');
      if (correctBtn) {
        correctBtn.style.backgroundColor = '#4caf50';
        correctBtn.style.borderColor = '#388e3c';
        correctBtn.style.color = '#fff';
      }
    }

    if (currentQuestion.explanation) {
      const expl = document.createElement('p');
      expl.style.marginTop = '10px';
      expl.textContent = currentQuestion.explanation;
      feedback.appendChild(expl);
    }

    nextBtn.style.display = 'inline-block';
  }

  nextBtn.addEventListener('click', loadRandomQuestion);
});
