const btnNav = document.getElementById('navegacion');
const sideBar = document.getElementById('sidebar');
const sidebarTitulo = document.getElementById("sidebarTitulo");
const sidebarTextos = document.querySelectorAll(".sidebar-text");

btnNav.addEventListener("click",() =>{
    sideBar.classList.toggle("w-64");
    sideBar.classList.toggle("W-20");

    sideBar.classList.toggle("p-6");
    sideBar.classList.toggle("p-3");

    sidebarTitulo.classList.toggle("hidden");

    sidebarTextos.forEach((texto) =>{
        texto.classList.toggle("hidden");
    })
});