// DIGITAL IDENTITY - SCRIPT.JS

// Function 1: Online Personality Quiz
function checkQuiz() {
  let q1 = document.querySelector('input[name="q1"]:checked');
  let q2 = document.querySelector('input[name="q2"]:checked');
  let q3 = document.querySelector('input[name="q3"]:checked');
  let q4 = document.querySelector('input[name="q4"]:checked');
  let box = document.getElementById('result');

  // If user did not answer all, show warning
  if (!q1 || !q2 || !q3 || !q4) {
    box.style.display = 'block';
    box.innerHTML = "⚠️ Please answer all 4 questions first!";
    return;
  }

  // Count how many "good" answers (value = a)
  let score = 0;
  if (q1.value === 'a') score++;
  if (q2.value === 'a') score++;
  if (q3.value === 'a') score++;
  if (q4.value === 'a') score++;

  box.style.display = 'block';

  if (score === 4) {
    box.innerHTML = "🌟 <b>Balanced Digital Identity!</b><br>You show your real self, but you manage it well. You think before posting.";
  } else if (score >= 2) {
    box.innerHTML = "🙂 <b>Curated Self!</b><br>You show your best version online. Normal! Just check your footprint sometimes.";
  } else {
    box.innerHTML = "⚠️ <b>Split Identity!</b><br>Your online self is very different from real you. Ask yourself — why? Try to make them closer.";
  }
}

// Function 2: Digital Footprint Checker (Demo - does NOT search real internet)
function checkFootprint() {
  let name = document.getElementById('username').value.trim();
  let box = document.getElementById('footprintResult');

  box.style.display = 'block';

  if (name === "") {
    box.innerHTML = "Please type a fictional username first.";
    return;
  }

  box.innerHTML = "👣 <b>Footprint for '" + name + "'</b><br>" +
    "If you use this name everywhere, people could find:<br>" +
    "• Your old posts & comments<br>" +
    "• Photos tagged by friends<br>" +
    "• School / city from bios<br>" +
    "• Interests from likes<br><br>" +
    "<b>Safe Tips:</b> Use different usernames, don't put full name + school + location together, Google yourself once a month, turn off location tags.";
}