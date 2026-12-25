import { stan } from "./stan.js"
import render from "./widok.js"
import { pobierzDane } from "./api.js"
stan.ksiazki = await pobierzDane('dane.json')

const odwroc = document.querySelector('#odwroc')
odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone
    render()
})
render()