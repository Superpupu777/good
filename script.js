var banana = +prompt("Введите количество бананов");


for (var i = 1; i <= banana; i++) {
    if (i === 1) {
        console.log(i + (" banana"));
    } else {
        console.log(i + (" bananas"));
    }
}



setTimeout(function () {
    alert("Вас перекинет на другую страницу");
    setTimeout(function () {
        window.open("./index2.html", "_blank");
    }, 5000);

}, 5000);




