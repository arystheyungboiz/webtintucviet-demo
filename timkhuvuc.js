function filterRegion(region) {
  let news = document.querySelectorAll(".news-item");

  news.forEach(function(item) {
    let itemRegion = item.getAttribute("data-region");

    if (itemRegion === region) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}
function toggleRegion() {
  let menu = document.getElementById("regionMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}


window.onclick = function(e) {
  if (!e.target.matches('.dropbtn')) {
    let dropdown = document.getElementById("regionMenu");
    if (dropdown) dropdown.style.display = "none";
  }
};