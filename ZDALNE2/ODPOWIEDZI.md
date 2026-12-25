### odpowiedzi ###
cw1:<br> 
1. po wpisaniu do konsoli "stan" przegladarka wyswietli blad i przekaze ze stan is not defined<br>
2. poniewaz w przegladarce korzystamy z module a nie recznie podpietego skrytpu <br>
3. widok.js musi importowac stan poniewaz wtedy nie widzi obiektu stan, bez tego importu wyswietli sie blad <br>
cw2:<br>
1. Netwrok pokaz blad 404 czyli nie znaleziono<br>
2. Bez tego warunku, fetch nie zgłasza błedu<br>
3. warunek zglaszajacy blad jest po to aby blad nie eskalował w dalsze warstwy systemu, a uzytkownik wiedział co konkretnie sie zepsuło<br>
cw3:<br>
1. W czasie opoznienie uzytkownik nie widzi zadnego komunikatu i nie wie czy jego działanie (zmiana pliku) zadziałała<br>
2. W main.js catch() łapie blad i zapisujemy komunikat bledu do stanu, nastepnie render() ktory nastepuje zaraz po catch(), odczytuje stan.status i wypisuje bład, wczesniej zapisany blad na strone