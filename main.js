//? elemenleri seçiyoruz

const amountInput = document.querySelector("#amount");
const firstOption = document.querySelector("#firstCurrencyOption");
const secondOption = document.querySelector("#secondCurrencyOption");
const resultInput = document.querySelector("#result");

//nesne türeterek currency.js icindeki methodlara erismis oldk
const currency = new Currency();

runEvents();

function runEvents(){
    // input eventi tetiklenirse yani inputun icine bir deger yazilirsa
    amountInput.addEventListener("input" , exchange);
}

function exchange(){
    const amount = Number(amountInput.value.trim())
    // yukaridaki seçtigimiz first optionun ,optionslarindan o anki seçilen indexin text contentini ver demek
    const firstOptionValue = firstOption.options[firstOption.selectedIndex]
    .textContent;
    const secondOptionValue = secondOption.options[secondOption.selectedIndex]
    .textContent;


    currency.exchange(amount, firstOptionValue , secondOptionValue)
    .then((result)=>{
        resultInput.value = result.toFixed(3) // to fixed noktadan sonra kac basamak görünmesini istiyorsaniz ayarlamak icin
    })

    
}
