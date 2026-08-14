// No imports needed!

// 1. Initialize Flatpickr
const picker = flatpickr("#birthdate", {
  dateFormat: "d/m/Y",
});

// 2. Icon trigger
const calenderIcon = document.getElementById("icon");
calenderIcon.addEventListener("click", () => {
  picker.open();
});

// 3. Elements selection
const calculateBtn = document.querySelector(".cal-btn");
const resultElement = document.getElementById("result");

// 4. Calculate Logic
calculateBtn.addEventListener("click", () => {
  if (picker.selectedDates.length === 0) {
    resultElement.textContent = "Please select a birth date first!";
    return;
  }

  // Use luxon.DateTime from the CDN script
  const birthDate = luxon.DateTime.fromJSDate(picker.selectedDates[0]);
  const now = luxon.DateTime.now();

  if (birthDate > now) {
    resultElement.textContent = "Birth date cannot be in the future!";
    return;
  }

  const age = now.diff(birthDate, ["years", "months"]).toObject();

  resultElement.innerHTML = `You are <b>${Math.floor(age.years)} years ${Math.floor(age.months)} months</b> old`;
});
