let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const table = document.getElementById("expenseTable");
const form = document.getElementById("expenseForm");

function displayExpenses() {
  // Clear previous rows (but keep table header)
  table.innerHTML = `
    <tr>
      <th>Amount</th>
      <th>Category</th>
      <th>Date</th>
      <th>Note</th>
      <th>Delete</th>
    </tr>`;

  expenses.forEach((exp, index) => {
    const row = table.insertRow();
    row.innerHTML = `
      <td>₹${exp.amount}</td>
      <td>${exp.category}</td>
      <td>${exp.date}</td>
      <td>${exp.note}</td>
      <td><button onclick="deleteExpense(${index})">❌</button></td>
    `;
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault(); // stops form from refreshing page

  const expense = {
    amount: document.getElementById("amount").value,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
    note: document.getElementById("note").value
  };

  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  displayExpenses();
  form.reset(); // Clear form after submit
});

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
}

displayExpenses(); // show saved expenses on load