const products = [
  {
    id: 1,
    title: "Curso de JS",
    description: "Aprende js desde 0",
    image: "asset/img/1.jpg",
    features: ["20 horas de contenido", "Certificado", "Acceso de por vida"],
    link: ["#ver", "#compra"],
  },
  {
    id: 2,
    title: "Curso de HTML",
    description: "Aprende HTML desde 0",
    image: "asset/img/1.jpg",
    features: ["10 horas de contenido", "Certificado", "Acceso de por vida"],
    link: ["#ver", "#compra"],
  },
  {
    id: 3,
    title: "Curso de CSS",
    description: "Aprende CSS desde 0",
    image: "asset/img/1.jpg",
    features: ["15 horas de contenido", "Certificado", "Acceso de por vida"],
    link: ["#ver", "#compra"],
  },
  {
    id: 4,
    title: "Curso de React",
    description: "Aprende React desde 0",
    image: "asset/img/1.jpg",
    features: ["25 horas de contenido", "Certificado", "Acceso de por vida"],
    link: ["#ver", "#compra"],
  },
  {
    id: 5,
    title: "Curso de Node.js",
    description: "Aprende Node.js desde 0",
    image: "asset/img/1.jpg",
    features: ["30 horas de contenido", "Certificado", "Acceso de por vida"],
    link: ["#ver", "#compra"],
  },
  {
    id: 6,
    title: "Curso de Python",
    description: "Aprende Python desde 0",
    image: "asset/img/1.jpg",
    features: ["40 horas de contenido", "Certificado", "Acceso de por vida"],
    link: ["#ver", "#compra"],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("product-list");
  products.forEach((product) => {
    const card = createProductCard(product);
    container.appendChild(card);
  });
});

function createProductCard(product) {
  const col = document.createElement("div");
  col.className = "col-sm-6 col-md-4";

  col.innerHTML = `
        <div class="card h-100 shadow-sm">
            <img src="${product.image}" class="card-img-top" alt="${product.title}">
            <div class="card-body">
             <h5 class="card-title">${product.title}</h5>
             <p class="card-text">${product.description}</p>
            </div>
            <ul class="list-group list-group-flush">
              ${product.features
                .map(
                  (feature) => `<li class="list-group-item">${feature}</li>`
                )
                .join("")}
            </ul>
            <div class="card-body d-flex justify-content-between">
              <a href="${product.link[0]}" class="btn btn-primary">Ver más</a>
              <a href="${product.link[1]}" class="btn btn-success">Comprar</a>
            </div>
        </div>
    `;
    return col;
}
