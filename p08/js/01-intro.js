const buy = document.getElementById('buy');
 
buy.addEventListener('click', () => {
    console.log('клик по кнопке «Купить»');
});
 
console.log('скрипт закончился');
buy.onclick = () => console.log('onclick 1');
buy.onclick = () => console.log('onclick 2');  
 

buy.setAttribute('onclick', "console.log('атрибут onclick')");
