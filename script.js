function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};
const myLibrary = [];

function bookObject(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  display();
}

function display() {
  const container = document.querySelector("#library");
  container.innerHTML = "";
  for (let book of myLibrary) {
    const card = document.createElement("div");
    card.classList.add("bookCard");
    const title = document.createElement("p");
    const author = document.createElement("p");
    const pages = document.createElement("p");
    const read = document.createElement("p");

    title.textContent = "Title: " + book.title;
    author.textContent = "Author: " + book.author;
    pages.textContent = "Pages: " + book.pages;
    read.textContent = "Read Status: " + (book.read ? "Read" : "Not Read");

    const removeBtn = document.createElement("button");
    const toggleBtn = document.createElement("button");

    removeBtn.classList.add("removeBtn");
    toggleBtn.classList.add("toggleBtn");
    removeBtn.textContent = "Remove";
    toggleBtn.textContent = "Toggle Read";

    removeBtn.addEventListener("click", () => {
      const index = myLibrary.indexOf(book);
      myLibrary.splice(index, 1);
      display();
    });
    toggleBtn.addEventListener("click", () => {
      book.toggleRead();
      display();
    });
    card.dataset.id = book.id;
    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    card.appendChild(read);
    card.appendChild(removeBtn);
    card.appendChild(toggleBtn);

    container.appendChild(card);
  }
}
const newBtn = document.querySelector("#btn");
const newDiv = document.querySelector(".newBook");
const submitBtn = document.querySelector("#submit");
const form=document.querySelector("#newBookForm");
newBtn.addEventListener("click", () => {
  newDiv.style.display = "block";
  newBtn.style.display = "none";
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const pages = document.querySelector("#pages").value;
  const read = document.querySelector("#status").checked;

  bookObject(title, author, pages, read);
  form.reset();
  newDiv.style.display="none";
  newBtn.style.display = "block";
});
