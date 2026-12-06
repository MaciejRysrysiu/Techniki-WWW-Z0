const KOLORY_KOTOW = {
    rudy: '#FFA300',
    czarny: '#242424',
    szary: '#929292',
    bialy: '#F0F0F0'
}
const LIMIT_W_RZEDZIE = 3;
const WYSOKOSC_RZEDU = 230;
const SZEROKOSC_CANVAS = 600;
const MIN_PROMIEN = 24;
const MAX_PROMIEN = 60;
const MAX_WASOW = 12;

let szkicKotow = function(p){
    let stanKotow = [];
    function danekota(kot){
        let waga = Number(kot.waga);
        let wiek = Number(kot.wiek);
        let kolor = kot.kolor;
        let posilki = Number(kot.posilki);
        let imie = (typeof kot.imie === 'string') ? kot.imie.trim() : 'Bezimienny';
        if(imie.length > 16){
            imie = imie.slice(0, 15) + '...';
        }
        if(waga < 0.5){
            waga = 0.5;
        }
        if(posilki !== 1 && posilki !== 2){
            posilki = 0;
        }
        return{
            imie, waga, wiek, kolor, posilki
        };
    }

    function przygotowanieDanych(suroweKoty){
        if(!Array.isArray(suroweKoty) || suroweKoty.length === 0){
            return;
        }
        const koty = suroweKoty.map(danekota);
        const liczbaRzedow = Math.ceil(koty.length / LIMIT_W_RZEDZIE);
        const nowaWysokosc = Math.max(WYSOKOSC_RZEDU, liczbaRzedow * WYSOKOSC_RZEDU);
        p.resizeCanvas(SZEROKOSC_CANVAS, nowaWysokosc);
        const kolumny = Math.min(koty.length, LIMIT_W_RZEDZIE);
        const szerokoscSlotu = p.width / kolumny;
        stanKotow = koty.map((kot, index) => {
            const rzad = Math.floor(index / LIMIT_W_RZEDZIE);
            const kolumna = index % LIMIT_W_RZEDZIE;
            const kotowWTymRzedzie = (rzad === liczbaRzedow - 1 && koty.length % LIMIT_W_RZEDZIE !== 0) ? koty.length % LIMIT_W_RZEDZIE : kolumny;
            const offsetRzeduX = ((kolumny - kotowWTymRzedzie) * szerokoscSlotu) / 2;
            const maxDozwolonyPromien = Math.min(MAX_PROMIEN, szerokoscSlotu * 0.36);
            const promien = p.constrain(20 + kot.waga *5, MIN_PROMIEN, maxDozwolonyPromien);
            return{
                ...kot,
                baseX: offsetRzeduX + kolumna * szerokoscSlotu + szerokoscSlotu /2,
                baseY: rzad * WYSOKOSC_RZEDU + 125,
                offsetX: 0,
                offsetY: 0,
                r: promien,
                animStart: null
            };
        });
    }
    p.setup = function() {
        const canvas = p.createCanvas(SZEROKOSC_CANVAS, WYSOKOSC_RZEDU);
        canvas.parent('canvas-container');
        p.loadJSON(
            'zrodlo/koty.json', 
            (dane) => przygotowanieDanych(dane.koty),
            (blad) => console.error("Blad pliku:", blad)
        );
    }


    p.draw = function() {
        const style = getComputedStyle(document.documentElement);
        const kolorTla = style.getPropertyValue('--bg-page');
        const kolorTekstu = style.getPropertyValue('--text-main');
        p.background(kolorTla);
        let nadKotem = false;
        const teraz = p.millis();
        const CZAS_ANIMACJI = 600;
        stanKotow.forEach((kot) => {
            if(kot.animStart !== null){
                const postep = Math.min((teraz - kot.animStart) / CZAS_ANIMACJI, 1);
                if(postep < 1){
                    if(kot.posilki === 1){
                        kot.offsetY = -p.sin(postep * Math.PI) * 35;
                        kot.offsetX = 0;
                    } else if(kot.posilki === 2){
                        kot.offsetX = p.sin(postep * Math.PI * 8) * 9 * (1 - postep);
                    }
                }else{
                    kot.offsetX = 0;
                    kot.offsetY = 0;
                    kot.animStart = null;
                }
            }
            const x = kot.baseX + kot.offsetX;
            const y = kot.baseY + kot.offsetY;
            if(p.dist(p.mouseX, p.mouseY, x, y) <= kot.r){
                nadKotem = true;
            }
            rysujKota(kot, x, y, kolorTekstu);
        });
        p.cursor(nadKotem ? p.HAND : p.ARROW);
    }


    function rysujKota(kot, x, y, KolorTekstu){
        const r = kot.r;
        const kolorkota = KOLORY_KOTOW[kot.kolor];
        p.fill(kolorkota);
        p.stroke('#111111');
        p.strokeWeight(2);
        p.triangle(
                x - r * 0.85, y - r * 0.35,
                x - r * 0.65, y - r * 1.35,
                x - r * 0.15, y - r * 0.85
            );
        p.triangle(
            x + r * 0.85, y - r * 0.35,
            x + r * 0.65, y - r * 1.35,
            x + r * 0.15, y - r * 0.85
        );
        p.circle(x, y, r * 2);
        const srednicaOka = r * 0.32;
        const okoX = r * 0.35;
        const okoY = r * 0.15;
        p.fill('#FFD700');
        p.circle(x - okoX, y - okoY, srednicaOka);
        p.circle(x + okoX, y - okoY, srednicaOka);
        p.stroke(KolorTekstu);
        p.strokeWeight(2);
        const odstepPionowy = Math.min(7, (r * 0.6) / Math.max(1, Math.ceil(kot.wiek / 2)));
        for(let i = 0 ; i < kot.wiek; i++){
            const strona = (i % 2 === 0) ? -1 : 1;
            const rzad = Math.floor(i / 2);
            const startX = x + strona * (r * 0.45);
            const startY = y + r * 0.12 + rzad * odstepPionowy;
            const koniecX = x + strona * (r * 1.25);
            const koniecY = startY + (rzad - 1) * 3;
            p.line(startX, startY, koniecX, koniecY);
        }
        p.noStroke();
        p.fill(KolorTekstu);
        p.textFont('Segoe UI');
        p.textSize(16);
        p.textAlign(p.CENTER, p.CENTER);
        p.text(kot.imie, kot.baseX, kot.baseY + MAX_PROMIEN + 20);
    }
    p.mousePressed = function() {
        stanKotow.forEach((kot) => {
            const x = kot.baseX + kot.offsetX;
            const y = kot.baseY + kot.offsetY;
            if(p.dist(p.mouseX, p.mouseY, x, y) <= kot.r) {
                if(kot.posilki === 1 || kot.posilki === 2) {
                    kot.animStart = p.millis();
                }
            }
        });
    };
}
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('canvas-container')) {
        console.log("rozpoczynanie tworzenia canvas z p5.js")
        new p5(szkicKotow);
    }
});

