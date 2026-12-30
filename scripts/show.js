let password = document.getElementById('password');

let btns = document.getElementById('btns');

btns.addEventListener('click', function () {

    if(password.type === 'text'){
        password.type = 'password';
        btns.innerHTML = '<i class="fa-solid fa-eye"></i> Show';
    }
    else{
        password.type = 'text';
        btns.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Hide';
    }
})  