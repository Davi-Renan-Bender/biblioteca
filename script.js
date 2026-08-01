"use strict";

/*
  Quando você criar o backend, coloque aqui o endereço da API.

  Exemplo:
  const API_URL = "http://localhost:3000/api/livros";

  Enquanto estiver como null, o projeto usará os livros locais.
*/
const API_URL = null;

const livrosLocais = [
  {
    id: 1,
    titulo: "O Hobbit",
    autor: "J.R.R. Tolkien",
    categoria: "Fantasia",
    anoPublicacao: 1937,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://livrariascuritiba.vteximg.com.br/arquivos/ids/1916508-1000-1000/LV449170.jpg",
  },
  {
    id: 2,
    titulo: "1984",
    autor: "George Orwell",
    categoria: "Ficção distópica",
    anoPublicacao: 1949,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem: "https://plenitudedistribuidora.com.br/cdn/shop/files/274637-9.jpg",
  },
  {
    id: 3,
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    categoria: "Romance",
    anoPublicacao: 1899,
    disponivel: false,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://cdn.awsli.com.br/2500x2500/2873/2873876/produto/399737969/9081d9a5d6035e744769a25dd709354e-6m22tmcx8r.jpg",
  },
  {
    id: 4,
    titulo: "O Pequeno Príncipe",
    autor: "Antoine de Saint-Exupéry",
    categoria: "Literatura",
    anoPublicacao: 1943,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://livrariascuritiba.vteximg.com.br/arquivos/ids/2197294-1000-1000/LV526509.jpg",
  },
  {
    id: 5,
    titulo: "Harry Potter e a Pedra Filosofal",
    autor: "J.K. Rowling",
    categoria: "Fantasia",
    anoPublicacao: 1997,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://rocco.com.br/wp-content/uploads/2023/03/9786555321234_vi_02.jpg",
  },
  {
    id: 6,
    titulo: "A Revolução dos Bichos",
    autor: "George Orwell",
    categoria: "Sátira política",
    anoPublicacao: 1945,
    disponivel: false,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://cdn.awsli.com.br/800x800/2088/2088593/produto/232854566/a-reolucaobichoscd-vliagsqrdx.jpg",
  },
  {
    id: 7,
    titulo: "O Senhor dos Anéis",
    autor: "J.R.R. Tolkien",
    categoria: "Fantasia",
    anoPublicacao: 1954,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://cdn.dooca.store/81243/products/8ukulemkofhd5rmngtgrruucjyp8ynkdybwq_640x640+fill_ffffff.jpg",
  },
  {
    id: 8,
    titulo: "Percy Jackson e o Ladrão de Raios",
    autor: "Rick Riordan",
    categoria: "Fantasia",
    anoPublicacao: 2005,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://m.media-amazon.com/images/I/61JenSx3wKL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 9,
    titulo: "Capitães da Areia",
    autor: "Jorge Amado",
    categoria: "Romance",
    anoPublicacao: 1937,
    disponivel: false,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem: "https://i.zst.com.br/thumbs/12/1e/17/1455678181.jpg",
  },
  {
    id: 10,
    titulo: "Memórias Póstumas de Brás Cubas",
    autor: "Machado de Assis",
    categoria: "Romance",
    anoPublicacao: 1881,
    disponivel: true,

    // TROQUE SOMENTE O CAMINHO DA IMAGEM:
    imagem:
      "https://cdn.awsli.com.br/1304/1304678/produto/149023674/b5460e1824.jpg",
  },
];

const elementos = {
  areaLivros: document.querySelector(".livros-card"),
  campoPesquisa: document.querySelector("#caixa-pesquisa"),
  botaoPesquisa: document.querySelector(".lupa"),
};

let livros = [];

/**
 * Busca os livros.
 *
 * Por enquanto, retorna os dados locais.
 * Quando API_URL receber um endereço, buscará os dados do backend.
 */
async function buscarLivros() {
  if (!API_URL) {
    return livrosLocais;
  }

  const resposta = await fetch(API_URL);

  if (!resposta.ok) {
    throw new Error(`Erro ao buscar livros. Código HTTP: ${resposta.status}`);
  }

  return await resposta.json();
}

/**
 * Cria a imagem da capa.
 */
function criarImagemLivro(livro) {
  const imagem = document.createElement("img");

  imagem.classList.add("card-imagem");
  imagem.src = livro.imagem;
  imagem.alt = `Capa do livro ${livro.titulo}`;
  imagem.loading = "lazy";

  imagem.addEventListener("error", () => {
    imagem.src = "imagens/capa-padrao.jpg";
    imagem.alt = "Capa não disponível";
  });

  return imagem;
}

/**
 * Cria um elemento de texto com segurança.
 */
function criarElementoTexto(tag, classe, texto) {
  const elemento = document.createElement(tag);

  elemento.classList.add(classe);
  elemento.textContent = texto;

  return elemento;
}

/**
 * Cria o card de um único livro.
 */
function criarCardLivro(livro) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.id = livro.id;

  const imagem = criarImagemLivro(livro);

  const conteudo = document.createElement("div");
  conteudo.classList.add("card-conteudo");

  const titulo = criarElementoTexto("h2", "card-titulo", livro.titulo);

  const autor = criarElementoTexto("p", "card-autor", `Autor: ${livro.autor}`);

  const categoria = criarElementoTexto(
    "p",
    "card-categoria",
    `Categoria: ${livro.categoria}`,
  );

  const ano = criarElementoTexto(
    "p",
    "card-ano",
    `Publicado em: ${livro.anoPublicacao}`,
  );

  const disponibilidade = criarElementoTexto(
    "span",
    "card-disponibilidade",
    livro.disponivel ? "Disponível" : "Indisponível",
  );

  disponibilidade.classList.add(
    livro.disponivel ? "disponivel" : "indisponivel",
  );

  conteudo.append(titulo, autor, categoria, ano, disponibilidade);

  card.append(imagem, conteudo);

  return card;
}

/**
 * Mostra uma mensagem dentro da área dos livros.
 */
function mostrarMensagem(mensagem) {
  elementos.areaLivros.replaceChildren();

  const texto = criarElementoTexto("p", "mensagem-lista", mensagem);

  elementos.areaLivros.appendChild(texto);
}

/**
 * Renderiza uma lista de livros na página.
 */
function renderizarLivros(listaLivros) {
  elementos.areaLivros.replaceChildren();

  if (listaLivros.length === 0) {
    mostrarMensagem("Nenhum livro encontrado.");
    return;
  }

  const fragmento = document.createDocumentFragment();

  listaLivros.forEach((livro) => {
    const card = criarCardLivro(livro);
    fragmento.appendChild(card);
  });

  elementos.areaLivros.appendChild(fragmento);
}

/**
 * Filtra os livros de acordo com o texto pesquisado.
 */
function pesquisarLivros() {
  const pesquisa = elementos.campoPesquisa.value
    .trim()
    .toLocaleLowerCase("pt-BR");

  if (!pesquisa) {
    renderizarLivros(livros);
    return;
  }

  const livrosEncontrados = livros.filter((livro) => {
    const titulo = livro.titulo.toLocaleLowerCase("pt-BR");
    const autor = livro.autor.toLocaleLowerCase("pt-BR");
    const categoria = livro.categoria.toLocaleLowerCase("pt-BR");

    return (
      titulo.includes(pesquisa) ||
      autor.includes(pesquisa) ||
      categoria.includes(pesquisa)
    );
  });

  renderizarLivros(livrosEncontrados);
}

/**
 * Configura os eventos da página.
 */
function configurarEventos() {
  elementos.campoPesquisa.addEventListener("input", pesquisarLivros);

  elementos.botaoPesquisa.addEventListener("click", pesquisarLivros);
}

/**
 * Inicia o sistema.
 */
async function iniciarBiblioteca() {
  try {
    mostrarMensagem("Carregando livros...");

    livros = await buscarLivros();

    renderizarLivros(livros);
    configurarEventos();
  } catch (erro) {
    console.error(erro);

    mostrarMensagem("Não foi possível carregar os livros.");
  }
}

iniciarBiblioteca();
