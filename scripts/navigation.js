const hambutton = document.querySelector('#hamburger')
const mainnav = document.querySelector('#navbar')

hambutton.addEventListener('click', () =>{
    mainnav.classList.toggle('show')
    hambutton.classList.toggle('show')

    
})