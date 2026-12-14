
const animals = [
    { name: "Thor", description: "Carinhoso e brincalhão.", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=700" },
    { name: "Luna", description: "Dócil e muito companheira.", image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=700" },
    { name: "Mimi", description: "Curiosa e cheia de personalidade.", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=700" },
    { name: "Rex", description: "Amigável e cheio de energia.", image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=700" },
    { name: "Mel", description: "Tranquila e muito amorosa.", image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=700" },
    { name: "Luke", description: "Adora brincar e passear.", image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=700" },
    { name: "Nina", description: "Companheira e delicada.", image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=700" },
    { name: "Pipoca", description: "Pequena e muito divertida.", image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=700" },
    { name: "Snow", description: "Calmo e muito carinhoso.", image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=700" },
    { name: "Bob", description: "Leal e pronto para uma família.", image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=700" }
];

const grid = document.getElementById("animalsGrid");
const modal = document.getElementById("adoptionModal");
const selectedAnimal = document.getElementById("selectedAnimal");

animals.forEach(animal => {
    const card = document.createElement("article");

    card.className = "animal-card";

    card.innerHTML = `
        <img src="${animal.image}" alt="${animal.name}" loading="lazy">

        <div class="animal-info">
            <h3>${animal.name}</h3>
            <p>${animal.description}</p>

            <div class="animal-actions">
                <button class="adopt-button">Quero adotar</button>
                <button class="favorite" aria-label="Favoritar ${animal.name}" aria-pressed="false">♡</button>
            </div>
        </div>
    `;

    card.querySelector(".favorite").addEventListener("click", event => {
        const button = event.currentTarget;
        button.classList.toggle("active");
        const active = button.classList.contains("active");
        button.textContent = active ? "♥" : "♡";
        button.setAttribute("aria-pressed", String(active));
    });

    card.querySelector(".adopt-button").addEventListener("click", () => {
        selectedAnimal.textContent = `Você demonstrou interesse em adotar ${animal.name}!`;
        modal.classList.add("show");
    });

    grid.appendChild(card);
});

document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.getElementById("adoptionForm").addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Interesse registrado nesta demonstração! Obrigado por apoiar a adoção.";

    event.target.reset();
});
