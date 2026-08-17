let string1 = "";
let string2 = "";
let string3 = "";
let string4 = "";

function ulozit() {
    string1 = document.getElementById("vstupni_str").value;
}

function vyhodnotit2() {
    let string2 = document.getElementById("vystupni2_str").value;
    if (string1 !== ""){
        if (string1 === string2) {
            document.getElementById("obrazek1").style.display = "block";
        } 
        else {
            document.getElementById("obrazek1").style.display = "none";
        }
    }
}

function vyhodnotit1(){
    let string3 = document.getElementById("vystupni1_str").value;
    if (string3 === "Dnes je venku velmi hezky. Myslím že půjdu ven s kamarády." ){
        document.getElementById("obrazek2").style.display = "block";
    }
    else {
        document.getElementById("obrazek2").style.display = "none";
    }
}

function vyhodnotit3(){
    let string4 = document.getElementById("vystupni3_str").value;
    if (string4 === "Myslím že půjdu ven s kamarády."){
        document.getElementById("obrazek3").style.display = "block";
    }
    else {
        document.getElementById("obrazek3").style.display = "none";
    }
}