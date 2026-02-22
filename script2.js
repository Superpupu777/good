alert("Вы на странице 2");

var number = +prompt("Введите число сумму чётных чисел которого вы хотите узнать");
var sum = 0;

for (var i = 1; i < number; i++) { 
    if (i % 2 === 0) {              
        sum += i;                   
    }
}

console.log(sum + " — сумма чётных чисел до " + number);


setTimeout(function () {
    alert("Вас перекинет на другую страницу");
    setTimeout(function () {
        window.open("./index3.html", "_blank");
    }, 5000);

}, 5000);