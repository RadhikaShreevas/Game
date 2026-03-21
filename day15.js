let myFrom = document.querySelector("#r-form");
let nameError = document.querySelector("#name-error");
let emailError = document.querySelector("#email-error");
let contactError = document.querySelector("#contact-error");
let addressError = document.querySelector("#address-error");
let passwordError = document.querySelector("#password-error");

myFrom.addEventListener("submit", (e) => {
    e.preventDefault();
    //console.log(e);
    // console.log(e.target);



    let uName = document.querySelector("#u-name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let Contact = document.querySelector("#contact-no").value.trim();
    let address = document.querySelector("#address").value.trim();
    let password = document.querySelector("#password").value.trim();

    if (nameValidation(uName)) {

        alert("Form Submitted Successfully");
    }
}
);

let nameValidation = (input) => {
    if (input.length < 2) {
        nameError.innerHTML == "Name Must be 2 Character Long";
        return false;
    }
    const isValidName = /^[a-zA-Z ]*$/;
    if (!isValidName.test(input)) {
        nameError.innerHTML = "Invalid Name";
        return false;

    }
    return true;

};

let emailValidration = (input)=> {
    const isValiEmail = /^\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!isValiEmail.test(input)){
        emailError.innerHTML = "Invalid Email";
        return false;

    }
    return true;
};

let contactValidration = (input)=> {
    const isValidphone = /^?:(?:\+|0{0,2}91(\s*|[\-])?|?[0]?)?([6789]\d{2}([ -]?)\d{4})$/;

    if (!isValidphone.test(input)){
        contactError.innerHTML = "Invalid Contact Number";
        return false;

    }
    return true;
};

let addressValidration = (input)=> {
    const isValidphone = /^?:(?:\+|0{0,2}91(\s*|[\-])?|?[0]?)?([6789]\d{2}([ -]?)\d{4})$/;

    if (!isValidphone.test(input)){
        contactError.innerHTML = "Invalid Contact Number";
        return false;

    }
    return true;
};
