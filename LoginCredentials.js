usernames = ['randomaccount375', 'redblueyellow286', 'ripdlsufw123', 'Juan Dela Cruz', 'browncow21'];
emails = ['randomaccount@gmail.com', 'redblueyellow@gmail.com', 'ripdlsufw@gmail.com', 'jdc123@gmail.com', 'ilikebrowncows@gmail.com'];
passwords = ['IAmRandom000', 'ILikeColors!!!', 'ARCHERS123?', 'BasicFilipinoName123!', 'CowsAreCool789'];

function getAccountIndex(email){
    return emails.indexOf(email); 
}

function areInputsBlank(email, password){
    return email === "" || password === "";
}

function isLoginSuccessful(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let emailIndex = getAccountIndex(email);

    console.log(`email is [${email}] and password is [${password}]`);

    if (areInputsBlank(email, password)){
       window.alert("Please fill out all fields");
    } 
    else if (emailIndex !== -1){
        if (password === passwords[emailIndex]){
            window.location.href = "profile.html";
        }
        else {
            window.alert("Incorrect password");
        }
    }
    else {
        window.alert("Account not found");
    }
}

function isSignUpSuccessful(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let emailIndex = getAccountIndex(email);

    if (areInputsBlank(email, password)){
        window.alert("Please fill out all fields");
    } 
    else if (emailIndex !== -1){
        window.alert("Account with email already exists.");
    }
    else {
        emails.push(email);
        passwords.push(password);
        window.location.href = "profile.html";  
    }
}

loginBtnExists = document.getElementById("loginBtn");

if (loginBtnExists){
    loginBtnExists.addEventListener("click", isLoginSuccessful);
}

signUpBtnExists = document.getElementById("signupBtn");

if (signUpBtnExists){
    signUpBtnExists.addEventListener("click", isSignUpSuccessful);
}
