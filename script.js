document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-secondary");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      alert("This is a demo JOD checkout button. Replace it later with your real payment flow.");
    });
  });
});
