// Academic practice project: expense tracker starter logic
const transactions = [
  { title: "Salary", amount: 30000, category: "income", type: "income" },
  { title: "Groceries", amount: 2500, category: "food", type: "expense" },
  { title: "Metro card", amount: 800, category: "travel", type: "expense" },
  { title: "Rent", amount: 9000, category: "rent", type: "expense" },
];

function totalByType(type) {
  return transactions.filter(t => t.type === type).reduce((sum, t) => sum + t.amount, 0);
}

function totalByCategory() {
  const totals = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return totals;
}

const income = totalByType("income");
const expenses = totalByType("expense");
console.log({ income, expenses, balance: income - expenses });
console.log("By category:", totalByCategory());
