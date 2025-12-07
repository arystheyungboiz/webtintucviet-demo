function filterNews() {
  let input = document.getElementById("button1").value.toLowerCase().trim();
  let news = document.getElementsByClassName("news-item");

  for (let i = 0; i < news.length; i++) {
    let title = news[i].innerText.toLowerCase();
    let cate = news[i].getAttribute("data-category");

    if (title.includes(input) || cate.includes(input)) {
      news[i].style.display = "inline";
    } else {
      news[i].style.display = "none";
    }
  }
}
