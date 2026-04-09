const nameInput = document.getElementById("name");
const numberInput = document.getElementById("number");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const cvcInput = document.getElementById("cvc");

nameInput.addEventListener("input", () => {
  document.getElementById("card-name").innerText =
    nameInput.value || "JANE APPLESEED";
});

numberInput.addEventListener("input", () => {
  let value = numberInput.value.replace(/\D/g, "").slice(0, 16);
  value = value.replace(/(.{4})/g, "$1 ").trim();
  document.getElementById("card-number").innerText =
    value || "0000 0000 0000 0000";
});

monthInput.addEventListener("input", updateDate);
yearInput.addEventListener("input", updateDate);

function updateDate() {
  const month = monthInput.value || "00";
  const year = yearInput.value || "00";
  document.getElementById("card-date").innerText = `${month}/${year}`;
}

cvcInput.addEventListener("input", () => {
  document.getElementById("card-cvc").innerText =
    cvcInput.value || "000";
});