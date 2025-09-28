document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Show success message
  document.getElementById("successMessage").style.display = "block";

  // Reset form after submission
  this.reset();

  // Hide success message after 3 sec
  setTimeout(() => {
    document.getElementById("successMessage").style.display = "none";
  }, 3000);
});
