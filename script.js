const form = document.getElementById("interestForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const foods = [];
  const colours = [];

  document.querySelectorAll('input[name="food"]:checked')
    .forEach(item => foods.push(item.value));

  document.querySelectorAll('input[name="colour"]:checked')
    .forEach(item => colours.push(item.value));

  if (foods.length === 0 || colours.length === 0) {
    alert("Please select at least one option from both questions ❗");
    return;
  }

  alert(
    "Form Submitted Successfully \n\n" +
    "Food Preferences: " + foods.join(", ") + "\n" +
    "Colour Preferences: " + colours.join(", ")
  );

  form.reset();
});
