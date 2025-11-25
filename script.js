
const data = {
  "Purpose of Faith": {
    100: {q:"What is the main purpose of faith?", a:"To know & keep God's will and enter heaven"},
    200: {q:"What must we correctly understand to enter heaven?", a:"God’s will"},
    300: {q:"What book reveals God’s final covenant?", a:"Revelation"},
    400: {q:"Why must we know the will of God?", a:"So we can act according to it"},
    500: {q:"What happens if we don't keep God's will?", a:"We cannot enter heaven"}
  },
  "Danger: Arrogance": {
    100: {q:"What danger comes after knowing the word?", a:"Arrogance"},
    200: {q:"What makes people stand against God?", a:"Exalting themselves"},
    300: {q:"Why does Satan want people to exalt themselves?", a:"So they oppose God"},
    400: {q:"Complete: \"Whoever exalts himself will be ___\"", a:"Humbled"},
    500: {q:"What spirit do arrogant people follow?", a:"The spirit of the devil"}
  },
  "David’s Journey": {
    100: {q:"Who anointed David?", a:"Samuel"},
    200: {q:"How old was David when he became king?", a:"30"},
    300: {q:"What did David endure before becoming king?", a:"Suffering and trials"},
    400: {q:"Why did God train David?", a:"To humble him and prepare him"},
    500: {q:"What does David’s journey teach leaders?", a:"Position requires suffering, training, humility"}
  },
  "Doing Faith Before God": {
    100: {q:"Faith is done before whom?", a:"God"},
    200: {q:"Why is human praise dangerous?", a:"It can shake and mislead faith"},
    300: {q:"Who did Moses persevere as seeing?", a:"Him who is invisible (God)"},
    400: {q:"What happens if people become our standard?", a:"We stumble or get confused"},
    500: {q:"God rewards according to what?", a:"Our deeds"}
  },
  "Promises & Covenant": {
    100: {q:"Who made a battlefield covenant?", a:"Chairman Lee"},
    200: {q:"What did he promise with his life?", a:"To devote his life entirely to God’s work"},
    300: {q:"What shares 'life & death' together?", a:"The flesh and the spirit"},
    400: {q:"Why do people break covenants?", a:"They love physical things more"},
    500: {q:"What must we not do to the words of Revelation?", a:"Add to or take away from them"}
  },
  "God & The Devil": {
    100: {q:"Why must we know God and the devil correctly?", a:"So we can act according to God's will and not be deceived"},
    200: {q:"Who desires that people exalt themselves?", a:"The devil"},
    300: {q:"What happens if one exalts himself through what he knows?", a:"He becomes an enemy of God"},
    400: {q:"Why does the devil plant pride in people?", a:"To separate them from God"},
    500: {q:"What shows the difference between God's spirit and the devil's?", a:"Humility vs. arrogance"}
  },
  "Flesh vs Spirit": {
    100: {q:"Fill in: God is __ and man is __.", a:"Spirit, flesh"},
    200: {q:"What is true faith?", a:"When the spirit and flesh become one"},
    300: {q:"Why do people today fail like Adam?", a:"They choose physical desires over God's promise"},
    400: {q:"What caused wars and divisions among nations?", a:"Desire for food, power, and the physical"},
    500: {q:"Why is Revelation called the new covenant?", a:"It is the promise we must keep in this era to be one with God"}
  },
  "Covenant Failures": {
    100: {q:"Since Adam, what did people fail to keep?", a:"God’s covenant"},
    200: {q:"What did people love more than the promise?", a:"Physical food"},
    300: {q:"What causes people to fall into sin?", a:"Fleshly desires"},
    400: {q:"What happens if one adds or takes away from Revelation?", a:"They will not enter heaven and receive plagues"},
    500: {q:"Why is the covenant with God everlasting and unchanging?", a:"Because it is made between spirit and flesh with life and death together"}
  }
};

const categories = Object.keys(data);
const values = [100,200,300,400,500];

let dailyDoubleMode = false;
let finalMode = false;
let timerInterval = null;
let currentCell = null;

function buildBoard() {
  const board = document.getElementById('board');
  board.innerHTML = "";
  // header row
  categories.forEach(cat => {
    const div = document.createElement('div');
    div.className = 'cell category';
    div.textContent = cat;
    board.appendChild(div);
  });
  // value rows
  values.forEach(val => {
    categories.forEach(cat => {
      const div = document.createElement('div');
      div.className = 'cell value';
      div.dataset.cat = cat;
      div.dataset.val = val;
      div.textContent = val;
      div.onclick = () => openQuestion(div);
      board.appendChild(div);
    });
  });
}

function openQuestion(cell){
  if(cell.classList.contains('used')) return;
  currentCell = cell;
  const cat = cell.dataset.cat;
  const val = cell.dataset.val;
  const qa = data[cat][val];
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  const buttons = document.getElementById('modal-buttons');
  let header = `<h2>${cat} – ${val}</h2>`;
  if(dailyDoubleMode){
    header += `<h3 style="color:#d4af37;">DAILY DOUBLE!</h3>`;
  }
  body.innerHTML = header + `<p style="font-size:22px;">${qa.q}</p>`;
  buttons.innerHTML = `
    <button class="btn-primary" onclick="revealAnswer('${cat}',${val})">Reveal Answer</button>
    <button class="btn-secondary" onclick="closeModal()">Close</button>
  `;
  modal.style.display = 'flex';
}

function revealAnswer(cat,val){
  const qa = data[cat][val];
  const body = document.getElementById('modal-body');
  body.innerHTML += `<hr><p style="font-size:20px;"><strong>Answer:</strong> ${qa.a}</p>`;
}

function closeModal(){
  document.getElementById('modal').style.display='none';
  if(currentCell){
    currentCell.classList.add('used');
  }
  dailyDoubleMode = false;
  updateModeIndicator();
}

function startDailyDouble(){
  dailyDoubleMode = true;
  finalMode = false;
  updateModeIndicator();
  alert("Next selected question will be a DAILY DOUBLE.\nLet the team wager up to their total points before answering.");
}

function enterFinalMode(){
  finalMode = true;
  dailyDoubleMode = false;
  updateModeIndicator();
  showFinalJeopardyIntro();
}

function updateModeIndicator(){
  const el = document.getElementById('mode-indicator');
  if(finalMode){
    el.textContent = "Final Jeopardy Mode";
  } else if(dailyDoubleMode){
    el.textContent = "Daily Double Active – next question";
  } else {
    el.textContent = "Normal Mode";
  }
}

function showFinalJeopardyIntro(){
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  const buttons = document.getElementById('modal-buttons');
  body.innerHTML = `
    <h2>Final Jeopardy – Wagers</h2>
    <p style="font-size:20px;">
      1. Each team writes down their total points.<br>
      2. Secretly decide how much to wager.<br>
      3. Write the wager on paper/phone.<br>
      4. When all are ready, click "Show Final Question".
    </p>
  `;
  buttons.innerHTML = `
    <button class="btn-primary" onclick="showFinalQuestion()">Show Final Question</button>
    <button class="btn-secondary" onclick="closeModal()">Cancel</button>
  `;
  modal.style.display = 'flex';
}

function showFinalQuestion(){
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  const buttons = document.getElementById('modal-buttons');
  body.innerHTML = `
    <h2>Final Jeopardy – Question</h2>
    <p style="font-size:22px;">
      In one sentence: What does it mean to "know more and become lower"?
    </p>
    <div id="fj-timer" style="font-size:40px;color:#d4af37;margin-top:10px;">30</div>
  `;
  buttons.innerHTML = `
    <button class="btn-primary" onclick="startTimer()">Start 30s Timer</button>
    <button class="btn-secondary" onclick="revealFinalAnswer()">Reveal Answer</button>
    <button class="btn-secondary" onclick="closeModal()">Close</button>
  `;
}

function startTimer(){
  let time = 30;
  const display = document.getElementById('fj-timer');
  if(timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(()=>{
    time--;
    display.textContent = time;
    if(time<=0){
      clearInterval(timerInterval);
    }
  },1000);
}

function revealFinalAnswer(){
  const body = document.getElementById('modal-body');
  body.innerHTML += `
    <hr>
    <p style="font-size:20px;">
      <strong>Key idea:</strong> The more we learn God's Word, the more humble we must become so that arrogance never separates us from God or His will.
    </p>
  `;
}

buildBoard();
