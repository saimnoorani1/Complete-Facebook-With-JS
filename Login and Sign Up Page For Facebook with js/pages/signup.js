let username = document.getElementById("name");
let sirname = document.getElementById("surname");
let useryear = document.getElementById("year")
let usermonth = document.getElementById("month")
let userday = document.getElementById("day")
let gender = document.getElementsByName("Gender")
let useremail = document.getElementById("email");
let userpassword = document.getElementById("pass");

let allusers = []
let user = {}
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function submitform(e) {

    e.preventDefault()

    user.username = username.value
    user.sirname = sirname.value
    user.dob = `${userday.value}-${usermonth.value}-${useryear.value}`
    user.email = useremail.value
    user.password = userpassword.value


    for (let i = 0; i < gender.length; i++) {
        if (gender[i].checked) {
            user.gender = gender[i].value
        }
    }

    if (!user.username.trim() || !user.sirname.trim() || !user.dob.trim() || !user.email.trim() || !user.email.trim() || !user.password.trim() || !user.gender) {
        return myAlert("error" , "Wait" , "All Fields Are Mandatory!")
    }

    if (user.password.length < 8) {
        return myAlert("error" , "OOPS" , "Password Required Atleast 8 Characters!")
    }

    if (!emailRegex.test(user.email)) {
        return myAlert("error" , "OOPS" , "Your Email Is Incorrect!")
    }




    allusers.push(user)
    console.log(allusers)
    return myAlert("success" , "Welcome" , "Sign Up Successfully!")
    


}

function myAlert(icon , title , text){
    return Swal.fire({
        icon,
        title,
        text,
    });
}

























// let allusers = []
// let user = {}

// function submitform(e) {

//     e.preventDefault()



//     if (!username.value || !sirname.value || !useryear.value || !usermonth.value || !userday.value || (!genderfemale.checked && !gendermale.checked && !gendercustom.checked) || !useremail.value || !userpassword.value) {
//         return alert("All Fields Are Required Mandatory");
//     }
//     else {
//         alert("Submit Successfully")



//         let gender = "";

//         if (genderfemale.checked) {
//             gender = "Female";
//         }
//         else if (gendermale.checked) {
//             gender = "Male";
//         }
//         else if (gendercustom.checked) {
//             gender = "Custom";
//         }


//         console.log("First Name = ", username.value);
//         console.log("Surname = ", surname.value);
//         console.log("Year = ", useryear.value);
//         console.log("Month = ", usermonth.value);
//         console.log("Day = ", userday.value);
//         console.log("Gender = ", gender);
//         console.log("Email = ", useremail.value);
//         console.log("Password = ", userpassword.value);
//     }
// }
