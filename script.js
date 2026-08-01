const livros = [
  {
    titulo: "O Hobbit",
    autor: "J.R.R. Tolkien",
  },

  {
    titulo: "1984",
    autor: "George Orwell",
  },

  {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
  },
];

const areaLivros = document.querySelector(".livros-card");

livros.forEach((livro) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
        <h2>${livro.titulo}</h2>
        <p>${livro.autor}</p>
    `;

  areaLivros.appendChild(card);
});
