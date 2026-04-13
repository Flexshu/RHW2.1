let selectedOp = null;

document.querySelectorAll(".btn.op").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn.op").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedOp = btn.dataset.op;
  });
});

document.getElementById("eq").addEventListener("click", async () => {
  const a = document.getElementById("a").value;
  const b = document.getElementById("b").value;
  const result = document.getElementById("result");

  if (a === "" || b === "") {
    result.textContent = "Уведіть обидва числа";
    return;
  }

  if (!selectedOp) {
    result.textContent = "Оберіть операцію";
    return;
  }

  const res = await fetch(`/calculate?a=${a}&op=${encodeURIComponent(selectedOp)}&b=${b}`);
  const data = await res.json();

  if (data.error) {
    result.textContent = data.error;
  } else {
    result.textContent = data.result;
  }
});