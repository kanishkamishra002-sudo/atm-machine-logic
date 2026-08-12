let balance = 10000;
let atmcash = 50000;
let dailylimit = 20000;
let withdrawnToday = 0;

let validCard = "1234567890123456";
let correctPin = "1234";


function login() {

    let card = document.getElementById("cardNumber").value;
    let pin = document.getElementById("pin").value;

    if (card === validCard && pin === correctPin) {

        document.getElementById("message").innerText =
            "Login successful!";

        showMenu();

    } else {

        document.getElementById("message").innerText =
            "Invalid card number or PIN.";
    }
}


function showMenu() {

    document.getElementById("message").innerHTML =
        '<button onclick="checkBalance()">Check Balance</button>' +
        '<button onclick="withdrawMoney()">Withdraw Money</button>' +
        '<button onclick="depositMoney()">Deposit Money</button>' +
        '<button onclick="exitATM()">EXIT</button>';
}


function withdrawMoney() {

    let amount = Number(prompt("Enter Amount to Withdraw:"));

    if (amount > balance) {

        document.getElementById("message").innerText =
            "Insufficient Balance.";

    } else if (withdrawnToday + amount > dailylimit) {

        document.getElementById("message").innerText =
            "Daily Limit Exceeded.";

    } else if (amount > atmcash) {

        document.getElementById("message").innerText =
            "ATM has insufficient cash.";

    } else {

        balance = balance - amount;
        atmcash = atmcash - amount;
        withdrawnToday = withdrawnToday + amount;

        document.getElementById("message").innerText =
            "Withdrawal successful! Remaining balance: ₹" + balance;
    }
}


function depositMoney() {

    let amount = Number(prompt("Enter amount to deposit:"));

    if (amount > 0) {

        balance = balance + amount;

        document.getElementById("message").innerText =
            "Deposit successful! New balance: ₹" + balance;

    } else {

        document.getElementById("message").innerText =
            "Please enter a valid amount.";
    }
}


function exitATM() {

    document.getElementById("message").innerText =
        "Thank you for using the ATM.";
}


function checkBalance() {

    document.getElementById("message").innerText =
        "Your balance is ₹" + balance;
}


/* =========================
   TEST THE LOGIC
========================= */

function checkLogic() {

    let P = document.getElementById("conditionP").checked;
    let Q = document.getElementById("conditionQ").checked;
    let R = document.getElementById("conditionR").checked;
    let S = document.getElementById("conditionS").checked;
    let T = document.getElementById("conditionT").checked;

    let result = P && Q && R && S && T;

    let logicResult = document.getElementById("logicResult");

    if (result) {

        logicResult.innerText =
            "✅ TRUE — All conditions are satisfied. Cash can be dispensed.";

    } else {

        logicResult.innerText =
            "❌ FALSE — One or more conditions are not satisfied. Cash cannot be dispensed.";
    }
}


/* =========================
   CREATE 32-ROW TRUTH TABLE
========================= */

function createTruthTable() {

    let tableBody = document.getElementById("truthTableBody");

    for (let p = 0; p <= 1; p++) {

        for (let q = 0; q <= 1; q++) {

            for (let r = 0; r <= 1; r++) {

                for (let s = 0; s <= 1; s++) {

                    for (let t = 0; t <= 1; t++) {

                        let result = p && q && r && s && t;

                        let row = document.createElement("tr");

                        row.innerHTML =
                            "<td>" + p + "</td>" +
                            "<td>" + q + "</td>" +
                            "<td>" + r + "</td>" +
                            "<td>" + s + "</td>" +
                            "<td>" + t + "</td>" +
                            "<td>" + (result ? 1 : 0) + "</td>";

                        tableBody.appendChild(row);
                    }
                }
            }
        }
    }
}

createTruthTable();