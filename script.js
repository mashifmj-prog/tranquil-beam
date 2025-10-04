// -------------------- TranquilBeam JS --------------------

// ----- User Name -----
let userName = localStorage.getItem("userName") || "";
document.getElementById("nameInput").value = userName;

// ----- Track Background -----
let currentBackground = "";

// ----- Comfort Verses & Quotes -----
const versesMorning = [
  "Psalm 5:3 - 'In the morning, Lord, you hear my voice.'",
  "Lamentations 3:22-23 - 'The Lord’s mercies are new every morning.'",
  "Psalm 59:16 - 'I will sing of your strength in the morning.'"
];
const versesDay = [
  "Psalm 118:24 - 'This is the day the Lord has made; rejoice and be glad.'",
  "Colossians 3:23 - 'Whatever you do, work heartily.'",
  "Proverbs 16:3 - 'Commit your work to the Lord.'"
];
const versesAfternoon = [
  "Isaiah 40:31 - 'Those who hope in the Lord will renew their strength.'",
  "Psalm 27:14 - 'Wait for the Lord; be strong.'"
];
const versesEvening = [
  "Psalm 141:2 - 'May my prayer be set before you like incense.'",
  "Psalm 119:148 - 'My eyes stay open through the watches of the night.'"
];
const versesNight = [
  "Psalm 4:8 - 'In peace I will lie down and sleep.'",
  "Psalm 127:2 - 'It is vain for you to rise up early.'"
];
const dailyQuotes = [
  "Trust in the Lord with all your heart. – Proverbs 3:5",
  "Do not be anxious about anything. – Philippians 4:6",
  "I can do all things through Christ. – Philippians 4:13",
  "The Lord is my shepherd; I shall not want. – Psalm 23:1",
  "Be strong and courageous. – Joshua 1:9"
];

// ----- Helpers -----
function getRandomVerse(array){ return array[Math.floor(Math.random()*array.length)]; }
function getDailyQuote(){ return dailyQuotes[new Date().getDate() % dailyQuotes.length]; }

// ----- Update Greeting -----
function updateGreeting() {
  const hour = new Date().getHours();
  let greeting, icon, verseArray, newBackground;

  if(hour>=5 && hour<12){ greeting="Good Morning"; icon="🌅"; verseArray=versesMorning; newBackground="morning";}
  else if(hour>=12 && hour<15){ greeting="Good Day"; icon="☀️"; verseArray=versesDay; newBackground="day";}
  else if(hour>=15 && hour<18){ greeting="Good Afternoon"; icon="🌤️"; verseArray=versesAfternoon; newBackground="afternoon";}
  else if(hour>=18 && hour<22){ greeting="Good Evening"; icon="🌇"; verseArray=versesEvening; newBackground="evening";}
  else{ greeting="Good Night"; icon="🌙"; verseArray=versesNight; newBackground="night";}

  if(currentBackground!==newBackground){ document.body.className=newBackground; currentBackground=newBackground; }

  const displayGreeting = userName ? `${greeting}, ${userName}!` : greeting;
  document.getElementById("icon").innerText=icon;
  document.getElementById("text").innerText=displayGreeting;
  document.getElementById("comfortVerse").innerText=getRandomVerse(verseArray);
  document.getElementById("encouragementQuote").innerText="Daily Quote: "+getDailyQuote();
}

// ----- Clock & Date -----
function updateClock(){ document.getElementById("clock").innerText=new Date().toLocaleTimeString(); }
function updateDate(){ document.getElementById("date").innerText=new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}); }

// ----- Name Input Listeners -----
document.getElementById("nameInput").addEventListener("input", e=>{
  userName=e.target.value.trim(); localStorage.setItem("userName", userName); updateGreeting();
});
document.getElementById("resetButton").addEventListener("click",()=>{
  localStorage.removeItem("userName"); userName=""; document.getElementById("nameInput").value=""; updateGreeting();
});

// ----- Prayer Mode -----
const prayerOverlay=document.getElementById("prayerOverlay");
const prayerText=document.getElementById("prayerText");
const reflectionText=document.getElementById("reflectionText");
const ambientMusic=document.getElementById("ambientMusic");
document.getElementById("prayerModeButton").addEventListener("click",()=>{
  prayerOverlay.classList.remove("hidden");
  prayerText.innerText=getRandomVerse([...versesMorning,...versesDay,...versesAfternoon,...versesEvening,...versesNight]);
  reflectionText.innerText="Take a deep breath, reflect, and find peace.";
});
document.getElementById("exitPrayerButton").addEventListener("click",()=>{
  prayerOverlay.classList.add("hidden"); ambientMusic.pause(); ambientMusic.currentTime=0;
});
document.getElementById("musicToggle").addEventListener("change",e=>e.target.checked?ambientMusic.play():ambientMusic.pause());

// ----- Journal -----
const journalOverlay=document.getElementById("journalOverlay");
const journalInput=document.getElementById("journalInput");
const journalEntriesDiv=document.getElementById("journalEntries");
const privateModeToggle=document.getElementById("privateModeToggle");
const setPinInput=document.getElementById("setPinInput");
const unlockSection=document.getElementById("unlockSection");
let journalEntries=JSON.parse(localStorage.getItem("journalEntries")||"[]");
let journalPin=localStorage.getItem("journalPin")||"";

function renderJournal(){
  journalEntriesDiv.innerHTML="";
  journalEntries.forEach(entry=>{
    const div=document.createElement("div");
    div.className="journal-entry"; div.innerText=`[${entry.date}] ${entry.text}`;
    journalEntriesDiv.appendChild(div);
  });
  journalEntriesDiv.classList.remove("hidden");
}

document.getElementById("journalButton").addEventListener("click",()=>{
  journalOverlay.classList.remove("hidden");
  if(privateModeToggle.checked && journalPin){ unlockSection.classList.remove("hidden"); journalEntriesDiv.classList.add("locked"); }
  else{ renderJournal(); unlockSection.classList.add("hidden"); journalEntriesDiv.classList.remove("locked"); }
});

document.getElementById("saveJournalButton").addEventListener("click",()=>{
  if(journalInput.value.trim()==="") return;
  journalEntries.push({text:journalInput.value,date:new Date().toLocaleDateString()});
  localStorage.setItem("journalEntries",JSON.stringify(journalEntries)); journalInput.value=""; renderJournal();
});

document.getElementById("closeJournalButton").addEventListener("click",()=>{journalOverlay.classList.add("hidden");});

// ----- Private Mode -----
privateModeToggle.addEventListener("change",()=>{
  if(privateModeToggle.checked && setPinInput.value.trim()!==""){ journalPin=setPinInput.value; localStorage.setItem("journalPin",journalPin);}
});
document.getElementById("unlockButton").addEventListener("click",()=>{
  const pin=document.getElementById("unlockInput").value;
  if(pin===journalPin){ renderJournal(); unlockSection.classList.add("hidden"); journalEntriesDiv.classList.remove("locked"); }
  else alert("Incorrect PIN 🔒");
});

// ----- Export PDF -----
document.getElementById("exportPdfButton").addEventListener("click",()=>{
  if(journalEntries.length===0){ alert("No entries to export."); return;}
  const { jsPDF } = window.jspdf; const doc=new jsPDF();
  journalEntries.forEach((entry,i)=>{ doc.text(`[${entry.date}] ${entry.text}`,10,10+i*10); });
  doc.save("TranquilBeam_Journal.pdf");
});

// ----- Weekly Reflection Chart -----
const chartData=Array.from({length:7},(_,i)=>{
  const today=new Date(); today.setDate(today.getDate()-i);
  const count=journalEntries.filter(e=>e.date===today.toLocaleDateString()).length;
  return {day:today.toLocaleDateString().slice(0,5),entries:count};
}).reverse();

const {ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip} = Recharts;
function renderChart(){
  const ChartRoot=ReactDOM.createRoot(document.getElementById("chartRoot"));
  ChartRoot.render(
    React.createElement(ResponsiveContainer,{width:"100%",height:300},
      React.createElement(LineChart,{data:chartData},
        React.createElement(XAxis,{dataKey:"day"}),
        React.createElement(YAxis,null),
        React.createElement(Tooltip,null),
        React.createElement(Line,{type:"monotone",dataKey:"entries",stroke:"#C6B5E5",strokeWidth:3})
      )
    )
  );
}

// ----- Initialize -----
