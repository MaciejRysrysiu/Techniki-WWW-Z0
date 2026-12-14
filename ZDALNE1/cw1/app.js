const KROK = 5;
const MAX = KROK * 10;
const stan = {licznik: 0}
const wartosc = document.querySelector('#wartosc')

plus = document.querySelector('#plus')
minus = document.querySelector('#minus')
zeruj = document.querySelector('#zeruj')
info = document.querySelector('#info')

plus.addEventListener('click', () => {
    stan.licznik += 5
    wartosc.textContent = stan.licznik
    render()
})

minus.addEventListener('click', () => {
    stan.licznik -= 5
    wartosc.textContent = stan.licznik
    render()
})

zeruj.addEventListener('click', () => {
    stan.licznik = 0
    wartosc.textContent = stan.licznik
    render()
})

function render(){
    wartosc.classList.toggle("max", stan.licznik === MAX)
    if(stan.licznik === MAX){
        plus.disabled = true
    } else {
        plus.disabled = false
    }
    if(stan.licznik === 0){
        zeruj.disabled = true
    }
    if(stan.licznik <= 0){
        minus.disabled = true
        zeruj.disabled = true
    } else {
        minus.disabled = false
        zeruj.disabled = false
    }
}
render()