const produits = [
    { id: 1, nom: "ps5", prix: 5000, categorie: "consoles", image: "ps5.jpg" },
    { id: 2, nom: "wolvorine", prix: 800, categorie: "games", image: "wolverine-PS5.webp" },
    { id: 3, nom: "game cube controller", prix: 70, categorie: "controllers", image: "gameC.avif" },
    { id: 4, nom: "onimusha", prix: 700, categorie: "games", image: "onimusha-way-of-the-sword-premium-deluxe-edition-multilanguage-933491.7.webp" },
    { id: 5, nom: "xbox one controller", prix: 300, categorie: "controllers", image: "Microsoft-Xbox-One-Bluetooth-Wireless-Controller-Black_b30e1557-556d-4638-a692-7b42cb425b52_1.3d21d0fb85ffc29ebc3435b2d1bd3d75.avif" },
    { id: 6, nom: "joy-cons", prix: 400, categorie: "controllers", image: "joy-con.webp" },
    { id: 7, nom: "xbox series s", prix: 3500, categorie: "consoles", image: "series.png" },
    { id: 8, nom: "control resonant", prix: 700, categorie: "games", image: "requiem_FINAL.webp" },
    { id: 9, nom: "The Steam Controller", prix: 1000, categorie: "controllers", image: "images.jpg" }
];


let cart = JSON.parse(localStorage.getItem("panier")) || [];//

function afficher(liste) {
    const pro = document.getElementById("cata");
    pro.innerHTML = "";
    
    if (liste.length === 0) {
        pro.innerHTML = `<h3 class="message-vide">Aucun produit ne correspond à votre filtre.</h3>`;
        return; 
    }
    
    liste.forEach(e => {
        pro.innerHTML += `
        <div class="proC">
            <h3>${e.nom}</h3>
            <img class="image" src="${e.image}" alt="${e.nom}">
            <h4>prix: ${e.prix} DH</h4>
            <button onclick="addToCart(${e.id})" id="ajouter">Ajouter au panier</button>
        </div>`;
    });
}

function filtrer() {
    const catsel = document.getElementById("sel").value;
    const prixInput = document.getElementById("prix").value;
    const maxPrix = prixInput !== "" ? Number(prixInput) : 10000;//?= else

    let produitsfil = produits.filter(e => {
        const matchCategorie = (catsel === "tous" || e.categorie === catsel);
        const matchPrix = e.prix <= maxPrix;
        return matchCategorie && matchPrix;
    });

    afficher(produitsfil);
}

function addToCart(productId) {

    const product = produits.find(e => e.id === productId);
    const existingItem = cart.find(e => e.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });//...product copie all product and add quantity 1
    }

    localStorage.setItem("panier", JSON.stringify(cart));
    let pan=document.getElementById("pan");
    pan.innerHTML="votre panier❗"
}

afficher(produits);