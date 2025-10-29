const ratings = document.querySelectorAll('.rating');
const sendBtn = document.querySelector('#send');
const resetBtn = document.querySelector('#reset');
const panel = document.querySelector('#panel');
const feedbackText = document.querySelector('#feedbackText');
let selectedRating = 'Satisfied';

let feedbackCounts = {
  Unhappy: 0,
  Neutral: 0,
  Satisfied: 0,
};

ratings.forEach((rating) => {
  rating.addEventListener('click', () => {
    removeActive();
    rating.classList.add('active');
    selectedRating = rating.querySelector('small').innerText;
  });
});

sendBtn.addEventListener('click', () => {
  feedbackCounts[selectedRating]++;
  const message = feedbackText.value
    ? `<p>"${feedbackText.value}"</p>`
    : '';

  panel.innerHTML = `
    <i class="fas fa-heart"></i>
    <h2>Thank You!</h2>
    <p><strong>Feedback:</strong> ${selectedRating}</p>
    ${message}
    <p>We appreciate your input 💬</p>
    <hr style="width:80%; border:0.5px solid rgba(255,255,255,0.4); margin:15px auto;">
    <h3>Feedback Summary</h3>
    <ul style="list-style:none; padding:0; color:#fff; font-weight:500;">
      <li>😞 Unhappy: ${feedbackCounts.Unhappy}</li>
      <li>😐 Neutral: ${feedbackCounts.Neutral}</li>
      <li>😊 Satisfied: ${feedbackCounts.Satisfied}</li>
    </ul>
    <button class="btn" id="goBack">Give Again</button>
  `;

  document.querySelector('#goBack').addEventListener('click', () => {
    location.reload();
  });
});

resetBtn.addEventListener('click', () => {
  removeActive();
  feedbackText.value = '';
  selectedRating = 'Satisfied';
  ratings[2].classList.add('active');
});

function removeActive() {
  ratings.forEach((rating) => rating.classList.remove('active'));
}
