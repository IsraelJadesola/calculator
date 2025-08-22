
let calculation = '';
function calc() {
    calculation += '1';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc2() {
    calculation += '2';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc3() {
    calculation += '3';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc4() {
    calculation += '4';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc5() {
    calculation += '5';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc6() {
    calculation += '6';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc7() {
    calculation += '7';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc8() {
    calculation += '8';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc9() {
    calculation += '9';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calc0() {
    calculation += '0';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calcMinus() {
    calculation += ' - ';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calcPlus() {
    calculation += ' + ';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calcDivide() {
    calculation += ' / ';
    console.log(calculation)
    displayer.innerHTML= calculation
}

function calcMultiply() {
    calculation += ' * ';
    console.log(calculation);
    displayer.innerHTML= calculation

}

function calcPower2() {
    calculation += ' ** 2';
    console.log(calculation);
    displayer.innerHTML= calculation

}

function equal() {
    if (!calculation) {

    } else {
        calculation = eval(calculation);
        console.log(calculation)
        document.getElementById('display').value = calculation
    }
}

function clearer() {
    calculation = '';
    console.log(calculation);
    displayer.innerHTML= calculation
    document.getElementById('display').value = calculation

}       