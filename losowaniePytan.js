function losowyNumer0do19() {
  return Math.floor(Math.random() * 20);
}



function wylosujNowePytania(){
    let nowaBazaPytan = JSON.parse(localStorage.getItem("bazaPytan"));// LOCALSTORAGE PRZECHOWUJE TYLKO STRINGA DALTEGO PARSE ZEBY PRZEROBIC NA TABLICE Z KTOREJ MOZNA KORZYSTAC
    let wylosowanaBazaPytan = [];
    for(i=0;i<10;i++){
        let losowyNumer = losowyNumer0do19();

        if(nowaBazaPytan[losowyNumer] === undefined){
            i--
        }else{
            let pytanie = nowaBazaPytan[losowyNumer]
            
            for(let j = 3;j>0;j--){
                let losowyIndex = Math.floor(Math.random() * (j + 1));

                [pytanie.odpowiedzi[j], pytanie.odpowiedzi[losowyIndex]] = [pytanie.odpowiedzi[losowyIndex], pytanie.odpowiedzi[j]];
            }

            wylosowanaBazaPytan.push(pytanie)
            nowaBazaPytan.splice(losowyNumer,1);
        }
    }
    return wylosowanaBazaPytan;

}