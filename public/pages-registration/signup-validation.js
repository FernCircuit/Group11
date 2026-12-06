//IST 256 GROUP 11 FALL 2026 PROJECT
//Last Verified: 12/6/2026 - everything works/no errors
//----------script.js file----------
// This page validates signup form entries
//----------------------------------
// FORM VALIDATION
// ----------------------------------------
// Check for illegal characters: Look for anything NOT (^) A-Z, a-z, space (\s), or hypen (-)
function validateInput(input, uniqueMsg){ 
  const invalid = /[^A-Za-z\s-]/;
  let errorMsg = input.nextElementSibling;
  if(input.value === ""){
    errorMsg.textContent = "This field is required.";
  }else if (invalid.test(input.value)){
    errorMsg.textContent = uniqueMsg;
  }else {
    errorMsg.textContent = "";
  }
}
// Verify email is valid
function validateEmail(input, uniqueMsg){
  let errorMsg = input.nextElementSibling;
  if(input.value === ""){
    errorMsg.textContent = "Email is required";
  }else if(!input.value.includes("@")){
    errorMsg.textContent = uniqueMsg;
  }else{
    errorMsg.textContent = "";
  }
}
// Verify phone number is valid
function validatePhone(input, uniqueMsg){
  let errorMsg = input.nextElementSibling;
  if (input.value === ""){
    errorMsg.textContent = "Phone number is required.";
  } else if (input.value.length < 10){
    errorMsg.textContent = uniqueMsg;
  } else{
    errorMsg.textContent = "";
  }
}
// Verify number of attendees
function validateNumber(input, uniqueMsg) {
  let errorMsg = input.nextElementSibling;
  const val = input.value.trim();
  if (input.validity && input.validity.badInput) {
    errorMsg.textContent = uniqueMsg;
  } else if (val === "") {
    errorMsg.textContent = "This field is required.";
  } else if (!Number.isInteger(Number(val)) || Number(val) <= 0) {
    errorMsg.textContent = uniqueMsg;
  } else {
    errorMsg.textContent = "";
  }
}
function validateRequired(input, uniqueMsg){
  let errorMsg = input.nextElementSibling;
  if(input.value.trim() === ""){
    errorMsg.textContent = uniqueMsg;
  }else{
    errorMsg.textContent = "";
  }
}
  function getTodayDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

// ------------------------------------
// GET ALL INPUTS FROM THE FORM
// ------------------------------------
let fName = document.getElementById('poc-firstname'); //Store POC First Name
let lName = document.getElementById('poc-lastname'); //Store POC Last Name
let email = document.getElementById('poc-email'); //Store POC Email
let phone = document.getElementById('poc-phone'); //Store POC Phone
let radioBtns = document.getElementsByName('poc-method'); //Get radio buttons from form
let maxAttendees = document.getElementById('max-attendees'); // Get the dropdown
let orgName = document.getElementById('org-name'); //Store Organization Name
let industryOptions = document.getElementById('org-industry'); //Get the dropdown
let startDate = document.getElementById('org-date-start');
let endDate = document.getElementById('org-date-end');
startDate.min = getTodayDate();
endDate.min = getTodayDate();
let specReqs = document.getElementById('org-requests');
let signupForm = document.getElementById('sign-up');
//---------------------------------
// VALIDATE THE INPUTS & LISTENER
//---------------------------------
// add event listener to wait for user submits
signupForm.addEventListener("submit", async function(event){
  event.preventDefault(); //prevents the page from clearing out
  let resetErrors = document.querySelectorAll('.errorMsg'); // clear out any error messages from before:
  resetErrors.forEach(span => span.textContent="");
  const today = getTodayDate();
  startDate.min = today;
  endDate.min = today;
  validateInput(fName, "Please enter valid first name.");
  validateInput(lName, "Please enter valid last name.");
  validateEmail(email, "Email address must include an @ symbol.");
  validatePhone(phone, "Please enter a valid 10-digit phone number.");
  validateNumber(maxAttendees, "Please enter more than zero attendees");
  validateRequired(orgName, "Organization is required.");
  validateRequired(industryOptions, "Please select an industry.");
  validateRequired(startDate, "Start date is required.");
  validateRequired(endDate, "End date is required.");

  // check for any errors that exist
  let foundError = false;
  for (let span of resetErrors){
    if(span.textContent !== ""){
      foundError = true;
      break;
    }
  }
  if (foundError){
    return;
  }
  // Get the preferred contact setting
  let contactMethod = "email"; // Set a default contact method
  // (extract value from the radio buttons if checked):
  for(let radio of radioBtns){ // Loop through ratio buttons
    if(radio.checked){ // Find checked radios and store value
      contactMethod = radio.value;
      break;
    }
  }
  // START JSON---------------------
  let userObj = {
    fullname: fName.value + " " + lName.value,
    email: email.value,
    phone: phone.value,
    preferredContact: contactMethod,
    organization: orgName.value,
    maxAttendeesRequested: maxAttendees.value,
    organizationIndustry: industryOptions.value,
    startDate: startDate.value,
    endDate: endDate.value,
    specialRequests: specReqs.value
  };
  const submitButton = signupForm.querySelector('input[type="submit"]');
  submitButton.disabled = true;
  try {
    const response = await fetch("/api/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userObj)
    });
    if (!response.ok) {
      throw new Error(`The server could not save your registration (HTTP ${response.status}).`);
    }
    await response.json();
    signupForm.reset();
    alert("Registration saved successfully! We'll be in touch soon!");
  } catch (error) {
    console.error("Could not save registration:", error);
    alert(`Unable to save your registration. ${error.message}`);
  } finally {
    submitButton.disabled = false;
  }
});





    

