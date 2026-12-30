let nameInput  = document.getElementById('name');
let btn = document.getElementById('btn');
let message = document.getElementById('message');

btn.addEventListener('click', function(){
    message.value = 'HELLO,' + nameInput.value;
});
