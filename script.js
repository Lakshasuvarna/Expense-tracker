let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

updateUI();

function addTransaction() {
    let text = document.getElementById("text").value.trim();
    let amount = parseFloat(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (text === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    transactions.push({ text, amount, type });

    saveTransactions();
    updateUI();

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";
}

function updateUI() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((transaction, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${transaction.text} - ₹${transaction.amount}
            <button onclick="deleteTransaction(${index})">Delete</button>
        `;

        list.appendChild(li);

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    document.getElementById("income").innerText = "₹" + income;
    document.getElementById("expense").innerText = "₹" + expense;
    document.getElementById("balance").innerText = "₹" + (income - expense);
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    updateUI();
}

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}