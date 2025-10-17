const form = document.getElementById("feedbackForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("responseMsg").textContent = "✅ Thank you for your feedback!";
    form.reset();
  });
}
