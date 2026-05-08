function calculate(operator){

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let result;

    if(operator === "+"){
        result = num1 + num2;
    }

    else if(operator === "-"){
        result = num1 - num2;
    }

    else if(operator === "*"){
        result = num1 * num2;
    }

    else if(operator === "/"){

        if(num2 === 0){
            result = "0-ზე გაყოფა არ შეიძლება";
        }

        else{
            result = num1 / num2;
        }
    }

    else if(operator === "1^"){
        result = num1 * num1;
    }

    else if(operator === "2^"){
        result = num2 * num2;
    }

    

    document.getElementById("result").innerHTML = "შედეგი: " + result;
}

function clearAll(){

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";

    document.getElementById("result").innerHTML = "შედეგი:";
}