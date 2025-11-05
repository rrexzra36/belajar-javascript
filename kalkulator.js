const prompt = require('prompt-sync')();

console.log("========================================");
console.log("\t Kalkulator Sederhana \t");
console.log("========================================");
console.log("Pilih menu dibawah ini: ");
console.log("1. Penjumlahan");
console.log("2. Pengurangan");
console.log("3. Pembagian");
console.log("4. Perkalian");
const menu = parseInt(prompt("Pilih : ")); //user memilih menu

switch(menu) {
    case 1:
        console.log("Ini penjumlahan");
        handleOperation(calcAdd);
        break;
    case 2:
        console.log("Ini pengurangan");
        handleOperation(calcSubs);
        break;
    case 3:
        console.log("Ini pembagian");
        handleOperation(calcDivision);
        break;
    case 4:
        console.log("Ini Perkalian");
        handleOperation(calcMulti);
        break;
    default:
        console.log("Masukkan input sesuai menu!")
        break;
}

function handleOperation(operationFunc){
    const iterate = parseInt(prompt("Jumlah angka yang akan dioperasi: "));
    const numbers = iteration(iterate);
    if (numbers.length > 1 && typeof(iterate) == 'number'){
        console.log("Hasilnya: " + operationFunc(numbers));
    } else {
        console.log("Input tidak valid, masukan angka!");
    }
}

function iteration(iterate){
    const numbers = [];
    if(iterate > 1){
        for (let i = 0; i < iterate; i++){
            const num = parseFloat(prompt("Angka ke-" + (i+1) + ": "));
            numbers.push(num);
        }
    } else {
            console.log("Minimal memasukan 2 angka!");
        }
    return numbers;
}

function calcAdd(numbers){
    return numbers.reduce((a, b) => a + b, 0);
}

function calcSubs(numbers){
    return numbers.reduce((a, b) => a - b);
}

function calcMulti(numbers){
    return numbers.reduce((a, b) => a * b, 1);
}

function calcDivision(numbers){
    return numbers.reduce((a, b) => a / b);
}