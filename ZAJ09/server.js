import express from 'express';
const app = express()
const PORT = 3000

app.get('/', (req, res) => {
    res.send('Serwer działa');
});

app.listen(PORT, (err) => {
    if(err) throw err
    console.log(`Serwer: https://localhost:${PORT}`)
})

app.get('/api/ping', (req, res) => {
    res.json({ok: true, "czas":new Date().toISOString()})
})

app.get('/api/autor', (req, res) => {
    res.json({imie: "Maciej", nazwisko: "Ryś", kierunek: "Informatyka Stosowana"})
})

let ksiazki = [
    {id: 1, tytul: 'Solaris', rok: 1961},
    {id: 2, tytul: 'Lalka', rok: 1890},
    {id: 3, tytul: 'Diuna', rok: 1965},
    {id: 4, tytul: 'Bieguni', rok: 2007}
];

app.get('/api/ksiazki', (req, res) => {
    res.json(ksiazki)
})

app.get('/api/ksiazki/:id', (req, res) => {
    id = Number(req.params.id)
    if(ksiazki.find((k) => k.id === id)){
        return res.status(404).json({blad: "Nie znaleziono ksiazki o takim id"})
    }
})