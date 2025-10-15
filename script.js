const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelectorAll("button");
const historyBtn = document.getElementById("historyBtn");
const historyPopup = document.getElementById("historyPopup");
const closeHistory = document.getElementById("closeHistory");
const historyList = document.getElementById("historyList");

let current = "";
let previous = "";
let operator = null;
let history = [];

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const value = btn.textContent;

    if (!action) {
      if (current === "0") current = value;
      else current += value;
      updateDisplay();
    } else {
      handleAction(action);
    }
  });
});

function handleAction(action) {
  switch (action) {
    case "clear":
      current = "";
      previous = "";
      operator = null;
      updateDisplay();
      break;

    case "back":
      current = current.slice(0, -1);
      updateDisplay();
      break;

    case "percent":
      current = (parseFloat(current) / 100).toString();
      updateDisplay();
      break;

    case "toggleSign":
      current = current.startsWith("-") ? current.slice(1) : "-" + current;
      updateDisplay();
      break;

    case "=":
      if (previous && current && operator) {
        const expression = `${previous} ${operator} ${current}`;
        const result = eval(expression);
        current = result.toString();
        addToHistory(expression, result);
        previous = "";
        operator = null;
        updateDisplay();
      }
      break;

    default:
      if (current) {
        previous = current;
        current = "";
        operator = action;
        updateDisplay();
      }
  }
}

function updateDisplay() {
  currentDisplay.textContent = current || "0";
  previousDisplay.textContent = previous ? `${previous} ${operator || ""}` : "";
}

function addToHistory(expr, result) {
  const entry = `${expr} = ${result}`;
  history.push(entry);
  const li = document.createElement("li");
  li.textContent = entry;
  historyList.appendChild(li);
}

historyBtn.addEventListener("click", () => {
  historyPopup.style.display = "flex";
});

closeHistory.addEventListener("click", () => {
  historyPopup.style.display = "none";
});
