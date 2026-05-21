const questions = [

{
  question:
  "What do I love most about you?✨",

  options:
  [
    "Your smile",
    "Your heart",
    "Your patience",
    "Everything"
  ],

  answer:
  "Everything"
},

{
  question:
  "Who overthinks more? 😭",

  options:
  [
    "You",
    "Me",
    "Both equally",
    "The moon"
  ],

  answer:
  "Me"
},

{
  question:
  "Which thing feels most like us?🌧️",

  options:
  [
    "Rainy evenings",
    "Random songs",
    "Long conversations",
    "All of them"
  ],

  answer:
  "All of them"
},

{
  question:
  "What's one thing I secretly love about you?✨",

  options:
  [
    "Your smile",
    "Your voice",
    "Your patience",
    "The way you care"
  ],

  answer:
  "The way you care"
},

{
  question:
  "What moment changed everything for me?🌙",

  options:
  [
    "That one conversation",
    "The first late night call",
    "When you understood me",
    "When you hold me"
  ],

  answer:
  "When you hole me"
},

{
  question:
  "If our story had a soundtrack, it would feel like...🎧",

  options:
  [
    "Soft chaos",
    "Late night rain",
    "A comfort song",
    "An unplanned incident"
  ],

  answer:
  "An unplanned incident"
},

{
  question:
  "What scares me the most?🫀",

  options:
  [
    "Losing you",
    "Bad WiFi",
    "Awkward silence",
    "Cold coffee"
  ],

  answer:
  "Losing you"
},

{
  question:
  "What do I want most with you?🌌",

  options:
  [
    "More memories",
    "Peace",
    "A future",
    "All of it"
  ],

  answer:
  "All of it"
}

];

let currentQuestion = 0;
let score = 0;

const questionEl =
document.getElementById('question');

const optionsEl =
document.getElementById('options');

const scoreEl =
document.getElementById('score');

const popup =
document.getElementById('resultPopup');

const finalMessage =
document.getElementById('finalMessage');

function loadQuestion(){

  const q = questions[currentQuestion];

  questionEl.innerHTML =
  q.question;

  optionsEl.innerHTML = '';

  q.options.forEach(option => {

    const button =
    document.createElement('button');

    button.innerHTML = option;

    button.onclick = () => {

      if(option === q.answer){
        score++;
        scoreEl.innerHTML = score;
      }

      currentQuestion++;

      if(currentQuestion < questions.length){

        loadQuestion();

      } else {

        showResult();
      }
    };

    optionsEl.appendChild(button);

  });
}

function showResult(){

  popup.style.display = 'flex';

  if(score === questions.length){

    finalMessage.innerHTML =
    "you know us frighteningly well 🫶";

  } else if(score >= 2){

    finalMessage.innerHTML =
    "okayyyy you actually pay attention 😭";

  } else {

    finalMessage.innerHTML =
    "illegal levels of distraction detected ✨";
  }
}

function restartQuiz(){

  currentQuestion = 0;
  score = 0;

  scoreEl.innerHTML = 0;

  popup.style.display = 'none';

  loadQuestion();
}

loadQuestion();