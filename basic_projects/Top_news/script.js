const btn = document.querySelector("#getnews");
const countrySelector = document.querySelector("#country");
const newslist = document.querySelector("#newslist");
const heading = document.querySelector("#news-heading");

btn.addEventListener("click", function () {
const country = countrySelector.value;
const category = document.querySelector("#category").value;
heading.textContent = `Top News - ${country.toUpperCase()}`;
newslist.innerHTML=`<div style="text-align: center;">Loading...</div>`
fetch(
    `https://newsapi.org/v2/top-headlines?country=${country}${
    category ? "&category=" + category : ""
    }&apiKey=dc95b543f86c4736863d16c7b4236534`
)
    .then((response) => {
    if (!response.ok) throw new Error("Failed to fetch news");
    return response.json();
    })
    .then((data) => {
    newslist.innerHTML = "";
    if (data.articles.length === 0) {
        newslist.innerHTML = `<p style="color: red;">No articles found for ${country.toUpperCase()}.</p>`;
        return;
    }

    data.articles.forEach((article) => {
        const card = document.createElement("div");
        card.className = "news-card";
        card.innerHTML = `
        ${
            article.urlToImage
            ? `<img src="${article.urlToImage}" alt="News Image" style="max-width:100%;border-radius:10px;margin-bottom:1rem;">`
            : ""
        }
        <h3>${article.title}</h3>
        <p><strong>Source:</strong> ${article.source.name}</p>
        <p>${article.description || "No description available."}</p>
        <a href="${article.url}" target="_blank">Read more</a>
        `;
        newslist.appendChild(card);
    });
    })
    .catch((error) => {
    newslist.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    });
});