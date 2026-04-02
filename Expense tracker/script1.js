// getting saved data from browser storage, if nothing saved then start with empty
var expenseList = JSON.parse(localStorage.getItem("expenses")) || [];
var reminderList = JSON.parse(localStorage.getItem("reminders")) || [];
var myBudget = JSON.parse(localStorage.getItem("budget")) || 0;
 
// this function is used to switch between pages
function showPage(id) {
    // first hide all pages
    var allPages = document.querySelectorAll(".page");
    for(var i = 0; i < allPages.length; i++){
        allPages[i].classList.add("hidden");
    }
    // then show only the one we want
    document.getElementById(id).classList.remove("hidden");
}
 
// when user clicks save budget button
document.getElementById("budgetForm").addEventListener("submit", function(e) {
    e.preventDefault();
 
    var inputVal = document.getElementById("monthlyBudget").value;
    myBudget = parseFloat(inputVal);
 
    // save to local storage so it stays even after refresh
    localStorage.setItem("budget", JSON.stringify(myBudget));
 
    updateSummary();
    alert("Budget has been saved!");
});
 
// adding a new expense when form is submitted
document.getElementById("expenseForm").addEventListener("submit", function(e) {
    e.preventDefault();
 
    // read values from input fields
    var expTitle = document.getElementById("title").value;
    var expAmount = parseFloat(document.getElementById("amount").value);
    var expCategory = document.getElementById("category").value;
 
    // make an object to store expense details
    var newExpense = {
        title: expTitle,
        amount: expAmount,
        category: expCategory
    };
 
    // push to array and save
    expenseList.push(newExpense);
    localStorage.setItem("expenses", JSON.stringify(expenseList));
 
    // clear the form fields
    this.reset();
 
    // refresh the table and summary
    showExpenses();
    updateSummary();
});
 
// this function shows all expenses in the table
function showExpenses() {
    var tbody = document.getElementById("expenseTable");
    tbody.innerHTML = ""; // clear old rows first
 
    for(var i = 0; i < expenseList.length; i++){
        var e = expenseList[i];
        var row = "<tr>"
            + "<td>" + e.title + "</td>"
            + "<td>₹ " + e.amount + "</td>"
            + "<td>" + e.category + "</td>"
            + "<td><button onclick='removeExpense(" + i + ")'>Delete</button></td>"
            + "</tr>";
        tbody.innerHTML += row;
    }
}
 
// delete a particular expense by index
function removeExpense(i) {
    expenseList.splice(i, 1);
    localStorage.setItem("expenses", JSON.stringify(expenseList));
    showExpenses();
    updateSummary();
}
 
// adding reminder from form
document.getElementById("reminderForm").addEventListener("submit", function(e) {
    e.preventDefault();
 
    var rTitle = document.getElementById("reminderTitle").value;
    var rDate = document.getElementById("reminderDate").value;
 
    var newReminder = {
        title: rTitle,
        date: rDate
    };
 
    reminderList.push(newReminder);
    localStorage.setItem("reminders", JSON.stringify(reminderList));
 
    this.reset();
    showReminders();
});
 
// display all reminders as list items
function showReminders() {
    var ul = document.getElementById("reminderList");
    ul.innerHTML = "";
 
    for(var i = 0; i < reminderList.length; i++){
        var item = document.createElement("li");
        item.innerHTML = reminderList[i].title + " - " + reminderList[i].date
            + " <button onclick='removeReminder(" + i + ")'>Delete</button>";
        ul.appendChild(item);
    }
}
 
// remove reminder by index
function removeReminder(i) {
    reminderList.splice(i, 1);
    localStorage.setItem("reminders", JSON.stringify(reminderList));
    showReminders();
}
 
// calculate and show budget summary on home page
function updateSummary() {
    var total = 0;
    for(var i = 0; i < expenseList.length; i++){
        total = total + expenseList[i].amount;
    }
 
    var balance = myBudget - total;
    var used = 0;
    if(myBudget > 0){
        used = ((total / myBudget) * 100).toFixed(2);
    }
 
    document.getElementById("totalSpent").textContent = total;
    document.getElementById("remainingAmount").textContent = balance;
    document.getElementById("percentageUsed").textContent = used;
}
 
// run these when page first loads
showExpenses();
showReminders();
updateSummary();