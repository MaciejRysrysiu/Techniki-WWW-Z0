import { stan } from "./stan.js"
import render from "./widok.js"
import { pobierzDane } from "./api.js"
import { czekaj } from "./pomoc.js"

const OPOZNIENIE = 1000 

async function wczytaj() {
    stan.status = 'ladowanie'
    render()
    try{
        await czekaj(OPOZNIENIE)
        stan.ksiazki = await pobierzDane(stan.adres)
        stan.status = 'gotowe'
    }catch(err){
        stan.status = 'blad'
        stan.blad = err.message
    }
    render()
}
const zrodlo = document.querySelector('#zrodlo')
zrodlo.addEventListener('change', () => {
    stan.adres = zrodlo.value
    wczytaj()
})

const odwroc = document.querySelector('#odwroc')
odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone
    render()
})
wczytaj()
