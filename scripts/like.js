let like = document.getElementById('like');
let likee = document.getElementById('likee');

let heart = like.querySelector('i');

let liked = false;
let count = 0;

like.addEventListener('click', function(){

    if (liked === false) {

        liked = true;
        count++;

        heart.className = 'fa-solid fa-heart';
        like.style.color = '#E5484D';
        like.style.backgroundColor = '#FDE8E8';

        likee.textContent = count + ' Likes';

    } else {

        liked = false;
        count--;

        heart.className = 'fa-regular fa-heart';
        like.style.color = '';
        like.style.backgroundColor = '';

        likee.textContent = count + ' Likes';
    }

});