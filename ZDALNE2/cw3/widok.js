import { stan } from "./stan.js"
export const lista = document.querySelector('#lista')
export const licznik = document.querySelector('#licznik')
export const komunikat = document.querySelector('#komunikat')
export const ponow = document.querySelector('#ponow')
export const odwroc = document.querySelector('#odwroc')
export default function render(){
    if(stan.status === 'ladowanie'){
        komunikat.textContent = "Wczytywanie..."
        odwroc.disabled = true
        document.querySelector('#zrodlo').disabled = true
        licznik.textContent = ''
        lista.textContent = ''
    } else if(stan.status === 'blad'){
        komunikat.textContent = `Błąd: ${stan.blad}`
        ponow.hidden = false
        odwroc.disabled = true
        document.querySelector('#zrodlo').disabled = false
        licznik.textContent = ''
        lista.textContent = ''
    } else if(stan.status === 'gotowe'){
        komunikat.textContent = ''
        const widok = [...stan.ksiazki].sort((a, b) => a.tytul.localeCompare(b.tytul, "pl"))
        document.querySelector('#zrodlo').disabled = false
        odwroc.disabled = false
        if(stan.odwrocone){
            widok.reverse()
        }
        lista.replaceChildren()
        for(const k of widok){
            const li = document.createElement('li')
            const tytul = document.createElement('strong')
            tytul.textContent = k.tytul
            const meta = document.createElement('span')
            meta.textContent = ` - ${k.autor} - ${k.rok}`
            li.append(tytul, meta)
            lista.append(li)
        }
        licznik.textContent = `Wczytano ${widok.length} pozycji z dane.json`
    }
}