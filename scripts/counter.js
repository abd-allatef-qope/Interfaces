let plusBtn = document.getElementById('plus');
let minBtn = document.getElementById('min');
let ResetBtn = document.getElementById('Reset');
let bt = document.getElementById('count');
var counter =0 ;
//  var بدا مسح اذا ماستخدمنا اول وحدة

plusBtn.addEventListener('click', function (){
    bt.textContent = ++counter ;
    // bt.textContent = Number(bt.textContent)+1 ;  طريقة ثانية

});

minBtn.addEventListener('click', function () {
   bt.textContent = --counter;
    // bt.textContent = Number(bt.textContent)-1 ;  طريقة ثانية
});

ResetBtn.addEventListener('click', function(){
    bt.textContent = counter=0;
    // bt.textContent = 0;  طريقة ثانية
});