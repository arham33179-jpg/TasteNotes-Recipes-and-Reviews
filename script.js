// Runs when the review form is submitted
const form = document.getElementById("reviewForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const dish = document.getElementById("dish").value;
  const rating = Number(document.getElementById("rating").value);
  const comment = document.getElementById("comment").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let error = "";
  if (name === "") error = "Please enter your name.";
  else if (!emailPattern.test(email)) error = "Please enter a valid email address.";
  else if (dish === "") error = "Please choose a recipe.";
  else if (!Number.isInteger(rating) || rating < 1 || rating > 5) error = "Please give a whole number rating from 1 to 5.";
  else if (comment === "") error = "Please write your review.";

  if (error) {
    message.className = "error";
    message.textContent = error;
  } else {
    message.className = "success";
    message.textContent = "Thank you, " + name + "! You rated " + dish + " " + rating + " out of 5.";
    form.reset();
  }
});
