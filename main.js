//? get elements

const amountInput = document.querySelector("#amount");
const firstOption = document.querySelector("#firstCurrencyOption");
const secondOption = document.querySelector("#secondCurrencyOption");
const resultInput = document.querySelector("#result");

//nesne türeterek currency.js icindeki methodlara erisim
const currency = new Currency();

runEvents();

function runEvents(){
    amountInput.addEventListener("input" , exchange);
}

function exchange(){
    const amount = Number(amountInput.value.trim())
   //  index no
    const firstOptionValue = firstOption.options[firstOption.selectedIndex]
    .textContent;
    const secondOptionValue = secondOption.options[secondOption.selectedIndex]
    .textContent;


    currency.exchange(amount, firstOptionValue , secondOptionValue)
    .then((result)=>{
        resultInput.value = result.toFixed(3) // to fixed "." sonrasi basamak sayisi
    })

    
}

