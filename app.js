const btnNav = document.getElementById("navegacion");
const sideBar = document.getElementById("sidebar");
const sidebarTitulo = document.getElementById("sidebarTitulo");
const sidebarTextos = document.querySelectorAll(".sidebar-text");
const SIDEBAR_STATE_KEY = "sidebarState";
const estadoBarra = localStorage.getItem(SIDEBAR_STATE_KEY);


if (estadoBarra === "collapsed") {
    toggleSidebar();
}

btnNav.addEventListener("click", () => {
    toggleSidebar();
});


function toggleSidebar() {
  sideBar.classList.toggle("w-64");
  sideBar.classList.toggle("w-20");

  sideBar.classList.toggle("p-6");
  sideBar.classList.toggle("p-3");

  sidebarTitulo.classList.toggle("hidden");

  sidebarTextos.forEach((texto) => {
    texto.classList.toggle("hidden");
  });

  if(sideBar.classList.contains("w-20")){
    localStorage.setItem(SIDEBAR_STATE_KEY, "collapsed");
  }else{
    localStorage.setItem(SIDEBAR_STATE_KEY, "expanded");
  }

}
