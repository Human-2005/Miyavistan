const yanMenu = document.getElementById("Yan_menü");
const menuButonu = document.getElementById("button");

if (yanMenu && menuButonu) {
    menuButonu.onclick = function () {
        yanMenu.classList.toggle("open");
    };

    const menuLinkleri = yanMenu.getElementsByTagName("a");

    for (let i = 0; i < menuLinkleri.length; i++) {
        menuLinkleri[i].onclick = function () {
            yanMenu.classList.remove("open");
        };
    }
}
