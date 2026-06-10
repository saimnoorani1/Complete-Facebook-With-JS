let email = document.getElementById("email")
let password = document.getElementById("password")
let passwordtoggle = document.getElementById("togglePassword")

let dummyusers = [

    {
        fullName: "Saim Noorani",
        email: "saimnoorani2007@gmail.com",
        passowrd: "12345678",
    },

    {
        fullName: "Zaki Noorani",
        email: "zakinoorani28@gmail.com",
        passowrd: "12345678",
    },

    {
        fullName: "Muhammad Talha",
        email: "talha12@gmail.com",
        passowrd: "12345678",
    },

    {
        fullName: "Sattar Rangonia",
        email: "sattargamerz@gmail.com",
        passowrd: "12345678",
    },

]

function loginHandler() {

    let emailExist = null;
    let currentuser = null;
    console.log("login handler chlaaa ==>")


    if (!email.value.trim() || !password.value.trim()) {
        return myAlert("error", "Oops", "All Fields Are Mandatory!")
    }

    for (let i = 0; i < dummyusers.length; i++) {
        if (dummyusers[i].email == email.value) {
            emailExist = true;

            if (emailExist && dummyusers[i].passowrd == password.value) {
                currentuser = dummyusers[i];
                // console.log(dummyusers[i])
                break;
            }
        }
    }



    if (!emailExist || !currentuser) {
        return myAlert("error", "Oops", "Invalid Credentials!")
    }

    if (currentuser) {
        console.log(currentuser);
        myAlert("success", "Welcome", "Login Successful!")
    }

}

console.log(email.value)
console.log(password.value)

function passwordhandler(){
     if(onclick("passwordtoggle")){
        password.type = text
     }
     else{
        password.type = password
     }
}


function myAlert(icon, title, text) {
    return Swal.fire({
        icon,
        title,
        text,
    });
}



