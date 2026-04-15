export function setInvalid(input, message) {
  input.classList.remove("is-valid");
  input.classList.add("is-invalid");

  const feedback = getFeedbackElement(input);
  if (feedback) feedback.textContent = message;
}

export function setValid(input) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");

  const feedback = getFeedbackElement(input);
  if (feedback) feedback.textContent = "";
}

function getFeedbackElement(input) {
  return input.parentElement.querySelector(".invalid-feedback");
}
