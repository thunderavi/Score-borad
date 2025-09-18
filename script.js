
const runsInput = document.querySelectorAll(".input input")[0];
const wicketsInput = document.querySelectorAll(".input input")[1];
const oversInput = document.querySelectorAll(".input input")[2];
const batsmanInput = document.querySelectorAll(".input input")[3];


const buttons = document.querySelectorAll(".btn");


const winPara = document.querySelector(".win");


let runs = 0;
let wickets = 0;
let overs = 0;
let batsmanRuns = 0;


function updateFields() {
  runsInput.value = runs;
  wicketsInput.value = wickets;
  oversInput.value = overs;
  batsmanInput.value = batsmanRuns;
}


function checkMilestone() {
  if (batsmanRuns >= 100) {
    alert("Batsman reached 100 runs! 🎉");
  } else if (batsmanRuns >= 50) {
    alert("Batsman reached 50 runs! 🏏");
  } else {
    alert("No milestone reached yet.");
  }
}


function predictWin() {
  
  let remainingOvers = Math.max(50 - overs, 0);
  let remainingRuns = Math.max(300 - runs, 0);
  
  let prob = 50 + (remainingOvers - remainingRuns / 6);
  prob = Math.max(0, Math.min(100, prob.toFixed(2))); 
  winPara.textContent = "Win Probability: " + prob + "%";
}


buttons.forEach(button => {
  button.addEventListener("click", () => {
    const text = button.textContent;

    if (text.includes("1 Runs")) { runs += 1; batsmanRuns += 1; }
    else if (text.includes("2 Runs")) { runs += 2; batsmanRuns += 2; }
    else if (text.includes("3 Runs")) { runs += 3; batsmanRuns += 3; }
    else if (text.includes("4 Runs")) { runs += 4; batsmanRuns += 4; }
    else if (text.includes("6 Runs")) { runs += 6; batsmanRuns += 6; }
    else if (text.includes("+ Ball")) { overs += 0.1; if (overs % 1 >= 0.6) overs = Math.floor(overs) + 1; }
    else if (text.includes("- Wicket")) { wickets += 1; batsmanRuns = 0; }
    else if (text.includes("Check Miltestone")) { checkMilestone(); }
    else if (text.includes("Predict Win Probability")) { predictWin(); }

    updateFields();
  });
});


updateFields();
