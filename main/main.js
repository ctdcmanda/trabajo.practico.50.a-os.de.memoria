//querySelector devuelve UN elemento: el primero que coincide con el selector (en la busqueda)//
document.querySelector(".testimonios");
console.log("querySelectorAll", items);
console.log("cantidad", items.length);

// A la lista entera NO se le pueden cambiar clases ni estilos directamente.//

// Para tocar cada elemento hay que RECORRER la lista.
// forEach ejecuta la funcion una vez por cada elemento de la lista.

const btnPrimer = document.getElementById("btn-primer-item");

btnPrimer.addEventListener("click", () => {
    document.querySelector(".item").classList.add("fw-bold", "text-danger");
});


const btnResaltar = document.getElementById("btn-resaltar");

btnResaltar.addEventListener("click", () => {
    items.forEach((item) => {
        item.classList.remove("text-danger");
        item.classList.add("fw-bold", "text-primary");
    });
});