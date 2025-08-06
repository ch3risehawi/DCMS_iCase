// This file will contain basic frontend form validation

document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      const inputs = form.querySelectorAll("input[required], textarea[required], select[required]");
      let hasError = false;

      inputs.forEach((input) => {
        if (!input.value.trim()) {
          input.classList.add("error-border");
          hasError = true;
        } else {
          input.classList.remove("error-border");
        }
      });

      if (hasError) {
        e.preventDefault();
        alert("Please fill in all required fields.");
      }
    });
  });
});
