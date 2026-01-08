const btn=document.querySelector(".link");
const input=Array.from(document.querySelectorAll(".form-control"))


const validname=()=>{
    const regexname = /^[A-Za-z]+([ '-][A-Za-z]+)*$/;

    if (regexname.test(input[0].value)) {
        input[0].classList.remove("is-valid");
        input[0].classList.add("is-invalid");
        return false;
    } else {
        input[0].classList.remove("is-invalid");
        input[0].classList.add("is-valid");
        return true;
    }
};

input[0].addEventListener("input",validname);


const validemail=()=>{
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 if (regexEmail.test(input[1].value)) {
        input[1].classList.remove("is-valid");
        input[1].classList.add("is-invalid");
        return false;
    } else {
        input[1].classList.remove("is-invalid");
        input[1].classList.add("is-valid");
        return true;
    }
};

input[1].addEventListener("input",validemail);


const validgit=()=>{
   const regexgithub = /^(?!-)(?!.*--)[A-Za-z0-9-]{1,39}(?<!-)$/;


    if (regexgithub.test(input[2].value)) {
        input[2].classList.add("is-invalid");
        input[2].classList.remove("is-valid");
    } else {
        input[2].classList.add("is-valid");
        input[2].classList.remove("is-invalid");
    }
};


input[2].addEventListener("input",validgit);




btn.addEventListener("click",(e)=>{
    e.preventDefault();

    let valid=true;

    if(!valid){
        valid=false
    }
})


