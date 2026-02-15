function Value(){
    let bill = Number(document.getElementById("bill").value);
    let tip = Number(document.getElementById("tip").value);
    let tipAmount= bill*(tip/100);
    let total = bill + tipAmount
    document.getElementById("total").innerText = total;
}