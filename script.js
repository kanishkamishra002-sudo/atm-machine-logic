let balance = 10000;
let atmcash = 50000;
let dailylimit = 20000;
let withdrawnToday = 0;
let validCard = "1234567890123456";
let correctPin = "1234";

function login(){
    let card = document.getElementById("cardNumber").value;
    let pin = document.getElementById("pin").value;

    if(card === validCard && pin === correctPin) {
        document.getElementById("message").innerText = "Login successful!";
        showMenu();
    } else {
        document.getElementById("message").innerText = "Invalid card number or PIN.";
    }
} //

function showMenu(){
    document.getElementById("message").innerHTML = 
       '<button onclick="checkBalance()">Check Balance</button>' +
       '<button onclick="withdrawMoney()">Withdraw Money </button>' +
       '<button onclick="depositMoney()">Deposit Money </button>' +
       '<button onclick="exitATM()">EXIT </button>';
    }

function CheckBalance() {
    alert("check Balance is working!");
}

    

function withdrawMoney()
{
    let amount = prompt("Enter Amount to Withdraw:");
    amount = Number(amount);

    if(amount > balance) {
        document.getElementById("message").innerText = "Insufficient Balance.";
    } else if ( withdrawnToday + Number(amount) > dailylimit) {
        document.getElementById("message").innerText = "Daily Limit Exceeded.";
    } else if (amount > atmcash) {
        document.getElementById("message").innerText = "ATM has insufficient cash.";
    } else {
        balance = balance - amount;
        atmcash = atmcash - amount;
        withdrawnToday = withdrawnToday + Number(amount);

        document.getElementById("message").innerText = "Withdrawn succesful! Remaining balance: ₹" + balance;

    }
}

function depositMoney(){
    let amount = prompt("Enter amount to deposit:");

    balance = balance + Number(amount);

    document.getElementById("message").innerText = "Deposit successful! New balance: ₹" + balance;
}

function exitATM() {
    document.getElementById("message").innerText = "Thank you for using the ATM.";
}

function checkBalance() {
    document.getElementById("message").innerText = 
       "Your balance is ₹" + balance;
}