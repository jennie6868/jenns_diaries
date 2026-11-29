function filterCards(cat, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'flex' : 'none';
  });
}

function checkQuiz(correct) {
  const res = document.getElementById('quiz-result');
  if (correct) {
    res.style.color = '#16a34a';
    res.textContent = '✅ Correct! Since Python uses 0-based indexing, only indices 0, 1, and 2 exist.';
  } else {
    res.style.color = '#dc2626';
    res.textContent = '❌ Not quite — remember that lists in Python start at index 0!';
  }
}
