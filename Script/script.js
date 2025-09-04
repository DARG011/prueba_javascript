var preciohtml = document.querySelector("#precio");
var cantidadhtml = document.querySelector("#cantidad");
var totalhtml = document.querySelector("#total");

var cantidad = 2
var precio = 7

function refresh_total(){
    preciohtml.innerHTML = precio
    cantidadhtml.innerHTML = cantidad
    totalhtml.innerHTML = precio * cantidad;
}
function suma(){
    cantidad++
    refresh_total();
}


function resta(){
    cantidad--
    if (cantidad < 0)
        (alert ("No sea pendejo, Como la cantidad va a ser negativa xd"))
        (cantidad = 0);

    refresh_total();
}