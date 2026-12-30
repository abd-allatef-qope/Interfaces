let Dark = document.getElementById('Dark');

let title = document.querySelector('.bad h3');

let icon = document.querySelector('.bad button i');

let text = document.querySelector('.bad p');


Dark.addEventListener('click', function () {

    document.body.classList.toggle('dark');


if (title.textContent.trim() === 'Light Mode') {

       icon.classList.replace('fa-moon' ,'fa-sun')

       icon.classList.replace('fa-regular' ,'fa-solid');
       
       title.textContent = 'Dark Mode';

       text.textContent = 'The page is dark now.';
       
        Dark.innerHTML = '<i class="fa-sun fa-solid"></i> dark mode';


    }
    else{
        
        icon.classList.replace('fa-sun' , 'fa-moon');

        icon.classList.replace( 'fa-solid','fa-regular');
        
        Dark.innerHTML = '<i class="fa-moon fa-regular"></i> Light mode';

        title.textContent = 'Light Mode';

        text.textContent = 'The page is light now.';




    }


});