let bookname = document.querySelector('#bookname')
let searchbtn = document.querySelector('#searchbutton')
let bookResults = document.querySelector("#bookResults")
let msg = searchbtn.nextElementSibling

// encodeURIComponent() -> encode a text string as valid component of the url
searchbtn.addEventListener('click', function(){
    if(!bookname.value.trim()){
        alert("Enter the Book Name please")
        return
    }
    msg.innerHTML = "Loading..."
    fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(bookname.value.trim())}`)
    .then(function(response){
            return response.json()
    })
    .then(function(data){
        bookResults.innerHTML = ""
        msg.innerHTML = ""
        if(!data.items || data.items.length === 0){
            msg.innerHTML = "No Book found."
            return
        }
        data.items.forEach(book => {
            const info = book.volumeInfo
            const card = document.createElement("div")
            card.classList.add("card")
            card.innerHTML = `
                <h3>${info.title}</h3>
                <p><strong>Author(s): </strong> ${info.authors?.join(", ")|| "Unknown"}</p>
                <img src="${info.imageLinks?.thumbnail || ''}" alt="Book cover"/>
                <p>${info.description?.slice(0, 200) ||"No description available."}</p>
                <a href="${info.previewLink}" target="_blank">Preview Book</a>
            `
            bookResults.appendChild(card)
        });
    })
    .catch(function(error){
        msg.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`
    })
})