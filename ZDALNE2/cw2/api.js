export async function pobierzDane(address) {
    const odp = await fetch(address)
    if(!odp.ok){
        throw new Error("błąd pobierania danych", odp.status)
    }
    const dane = odp.json()
    return dane
}