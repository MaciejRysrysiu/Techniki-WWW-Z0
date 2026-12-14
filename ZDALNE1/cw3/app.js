const stan = {
    elementy: [
        {nazwa: 'Catan', gracz: 4, wypozyczenia: 12},
        {nazwa: 'Dixit', gracz: 6, wypozyczenia: 7},
        {nazwa: 'Azul', gracz: 4, wypozyczenia: 15},
        {nazwa: 'Carcassonne', gracz: 5, wypozyczenia: 9},
        {nazwa: 'Splendor', gracz: 4, wypozyczenia: 4},
        {nazwa: 'Codenames', gracz: 8, wypozyczenia: 11},
        {nazwa: 'Wsiąść do pociągu', gracz: 5, wypozyczenia: 6},
        {nazwa: 'Patchwork', gracz: 2, wypozyczenia: 3},
    ],
    odwrocone: false
};
const lista = document.querySelector('#lista')
const licznik = document.querySelector('#licznik')
const odwroc = document.querySelector('#odwroc')

licznik.textContent = "Elementów: " + stan.elementy.length

odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone
    render()
})


function render(){
    const widok = [...stan.elementy]
    widok.sort((a, b) => b.wypozyczenia - a.wypozyczenia)
    if(stan.odwrocone){
        widok.reverse()
    }
    lista.replaceChildren()
    for(const p of widok){
        const li = document.createElement('li')
        const strong = document.createElement('strong')
        strong.textContent = p.nazwa
        li.append(strong)
        const span = document.createElement('span')
        span.classList.add('meta')
        span.textContent = " " + p.gracz + ", " + p.wypozyczenia
        li.append(span)
        lista.append(li)
    }
}
render()