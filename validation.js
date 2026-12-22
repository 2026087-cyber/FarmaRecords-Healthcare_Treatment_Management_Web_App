// ===== CONTACT FORM ======
// This function is called when the user submits the contact form.
// It validates all fields and returns false if only check fails.
// Which prevents the form from being submitted.
function validateForm() {
    // get values entered by the user
    var fullName = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var type = document.getElementById("type").value;
    var message = document.getElementById("message").value;

    // ==== FULL NAME ====
    // must not be empty
    if (fullName == "") {
        alert("Name must be filled out.");
        return false;
    }
    // === EMAIL ===
    // [a-zA-Z0-9,_.-] only letters, digits or simbols (before '@')
    // @  -> required '@' symbol
    // [a-zA-Z] domain name (letter only)
    // \.  -> required dot
    // [a-zA-Z]{2,6}  extension between 2 and 6 letters
    var emailpattern = /^[a-zA-Z0-9,_.-]+@[a-zA-Z]+\.[a-zA-Z]{2,6}$/;
    if (email == "" || !emailpattern.test(email)) {
        alert("Valid Email address is required.");
        return false;
    }

    // ==== PHONE NUMBER ====
    var validPhone = /^[0-9]$/;
    // must not be empty
    if (phone == "") {
        alert("Phone number is required.");
        return false;
    }
    // must be numeric
    if (validPhone.test(phone)) {
        alert("Phone number must contain only numbers. ¬¬");
        return false;
    }
    // length must be 9-10 digits
    if (phone.length < 9 || phone.length > 10) {
        alert("Must contain between 9 and 10 digits.");
        return false;
    }

    // ==== TYPE OF CONSULT ====
    // must select a type from the dropdown
    if (type == "") {
        alert("You must select a type of consult.");
        return false;
    }

    // ===== MESSAGE =====
    // must not be empty
    if (message == "") {
        alert("Message cannot be empty.");
        return false;
    }
    // if all validation pass, show success and reset the form
    alert("Form submitted successfully");
    document.getElementById("contactForm").reset();
    return false;
}

// ==== SIGN IN TAB ======
// called when the user submits the 'Sign In' page
// validates fields and redirects the user based on the username
function signIn() {

    var hospital = document.getElementById("hospital").value;
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value;

    // ==== HOSPITAL ====
    // hospital must be selected
    if (hospital == "") {
        alert("You must select your Medical Institution.");
        return false;
    }

    // ===== USERNAME =====
    // must not be empty
    if (username == "") {
        alert("You must type your 'Username'.");
        return false;
    }

    // ===== PASSWORD =====
    // must not be empty
    if (password == "") {
        alert("You must enter your 'password'.");
        return false;
    }

    // === DOCTOR/PATIENT/GUEST ===
    // username determines which page to open
    if (username == "doctor") {
        window.location.href = "demoProfessional.html";
    } else if (username == "patient") {
        window.location.href = "demoPatient.html";
    } else {
        window.location.href = "home.html";
    }
    return false;
}


// === ADDITIONAL FUNCTIONS ====
// Tab Switching
// Shows the tab content whose id matches the clicked button.
function showTab(tabId, button) {
    // hide all tab contents
    var content = document.getElementsByClassName('tab-content');
    for (var i = 0; i < content.length; i++) {
        content[i].classList.remove("active");
    }
    // desactivate all tab buttons
    var btn = document.getElementsByClassName("tab-btn");
    for (var j = 0; j < btn.length; j++) {
        btn[j].classList.remove('active');
    }
    // show the selected tab 
    document.getElementById(tabId).classList.add('active');
    // mark its button as active
    if (button) {
        button.classList.add('active');
    }
}

// Calendar Button
// highlights whichever button the user clicks
function showClick(button) {
    //desactivate button 
    var btn = document.getElementsByClassName("btn-cal");
    for (var i = 0; i < btn.length; i++) {
        btn[i].classList.remove('active');
    }

    button.classList.add('active');
}

// Graph Switching
// hide all graph images and shows the one whose id matches imgId.
function showGraph(imgId, button) {
    document.getElementById("daily").style.display = "none";
    document.getElementById("weekly").style.display = "none";
    document.getElementById("monthly").style.display = "none";
    document.getElementById("yearly").style.display = "none";
    // update the active button highlight
    document.getElementById(imgId).style.display = "block";
    // desactivate button
    var btn = document.getElementsByClassName("btn-graph");
    for (var i = 0; i < btn.length; i++) {
        btn[i].classList.remove('active');
    }

    button.classList.add('active');
}

// Comment Toggle
// shows or hides the comment when the user click the button
function toggleHide(id) {
    var txt = document.getElementById(id);

    if (txt.style.display == 'none') {
        txt.style.display = 'block';
    } else {
        txt.style.display = 'none';
    }
}