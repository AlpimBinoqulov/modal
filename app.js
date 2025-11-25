const showBtn = document.getElementById('show-btn');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('close-btn');
const overlay = document.getElementById('overlay');


const addHeaddin = () =>{
     modal.classList.add('headdin');
        overlay.classList.add('headdin');
}

showBtn.addEventListener('click', () => {
    modal.classList.remove('headdin');
    overlay.classList.remove('headdin')
})
closeBtn.addEventListener('click', () => {
    addHeaddin();
})
overlay.addEventListener('click', () => {
    addHeaddin();
})

document.addEventListener('keydown', (a) =>{
    if(a.key == 'Escape'){
       addHeaddin();
    }
})
