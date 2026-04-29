
let name = prompt("Enter Pin:");
if(!name){ name = "User"; }

document.getElementById("welcome").innerText = "Welcome " + name + "!";

const items = document.querySelectorAll(".menu li");
const mainContent = document.getElementById("mainContent");


loadDashboard();

items.forEach(function(item){
  item.onclick = function(){

    document.querySelector(".active").classList.remove("active");
    this.classList.add("active");

    if(this.id === "dashboard"){
      loadDashboard();
    }
    else if(this.id === "analytics"){
      loadAnalytics();
    }
    else if(this.id === "wallet"){
      loadWallet();
    }
    else{
      mainContent.innerHTML = `<div class="card">No Data Available</div>`;
    }
  }
});

function loadDashboard(){
  mainContent.innerHTML = `
    <div class="card" id="accountCard">Accounts</div>
    <div class="card" id="equityCard">Equity</div>
    <div class="card" id="creditDet">Credit</div>
    <div class="card" id="Debits">Debit</div>
    <div class="card" id="saved">Savings</div>
  `;
}


function loadAnalytics(){
  mainContent.innerHTML = `
    <div class="graph">
      <canvas id="myGraph"></canvas>
    </div>
    <div class="graph">
      <canvas id="pieGraph"></canvas>
    </div>
  `;
  createCharts();
}

function loadWallet(){
  mainContent.innerHTML = `
    <div class="card">💳 Credit Card - ₹30,000</div>
    <div class="card">💳 Upi Wallet - ₹15,000</div>
    <div class="card">💰 Debit Card - ₹20,000</div>
  `;
}

document.addEventListener("click", function(e){

  if(e.target.id === "accountCard"){
    mainContent.innerHTML = `
      <div class="card">👤 Account Holder: ${name}</div>
      <div class="card">🏦 Bank: SBI</div>
      <div class="card">💰 Balance: ₹50,000</div>
    `;
  }

  if(e.target.id === "equityCard"){
    mainContent.innerHTML = `
      <div class="card">🏠 Assets: ₹3,800,000</div>
      <div class="card">🏦 Loan: ₹2,500,000</div>
      <div class="card">💰 Equity: ₹1,300,000</div>
    `;
  }else if(e.target.id==="creditDet"){
    let lastdigits= prompt("Enter Last Four Digits of Credit Card.");
 if(!lastdigits){
  alert("enter Correct Pin");
  return;
 }
    mainContent.innerHTML=`
    <div class="card">💳 Card Holder:${name}</div>
    <div class="card">💳 Card Details:
      XXXX XXXX XXXX ${lastdigits}</div>
      <div class="card">Balance :-₹56093</div>`;
  }else if(e.target.id==="Debits"){
    let Accno=prompt(Number("Enter First Four Digits of  Account No"));
if(!Accno){
      alert("You've Not entered");
  
    }
    mainContent.innerHTML=`
    <div class="card">💳 Card Holder:${name}</div>
    <div class="card">💳 Card Details:XXXX XXXX XXXX ${Accno}</div>
    <div class="card">Balance:52,000</div>`;
    }else if(e.target.id==="saved"){
      let Saves=Number(prompt("Enter Your Pin"));
      if(!Saves){
        alert("Enter Pin.")
      }
      mainContent.innerHTML=`
      <div class="card">Acc Holder:${name}</div>
      <div class="card">UPI Pin:${Saves}</div>
      <div class="card">Monthly Salary:₹XX,XXX</div>
      <div class="card">Expenditure:₹XX,XXX</div>
      <div class="card">Savings:₹XX,XXX</div>`;
    }

});

function createCharts(){

  new Chart(document.getElementById("myGraph"), {
    type: "line",
    data: {
      labels: ["Jan","Feb","Mar","Apr"],
      datasets: [
        { label:"Income", data:[50000,80000,60000,80000] },
        { label:"Expenses", data:[33000,24000,38000,41000] },
        { label:"Savings", data:[17000,26000,12000,9000] }
      ]
    }
  });

  new Chart(document.getElementById("pieGraph"), {
    type: "doughnut",
    data: {
      labels:["Credit","Debit","Savings"],
      datasets:[{ data:[50,30,20] }]
    }
  });

}

document.querySelector(".fa-bell").onclick = function(){
  alert("You have no notifications!");
};



