let products = {
  data: [
    {
      productName: "Regular White T-Shirt",
      category: "Topwear",
      price: "30",
      image: "image/white-tshirt.jpg",
    },
    {
      productName: "Beige Short Skirt",
      category: "Bottomwear",
      price: "49",
      image: "image/short-skirt.jpg",
    },
    {
      productName: "Sporty SmartWatch",
      category: "Watch",
      price: "99",
      image: "image/sporty-smartwatch.jpg",
    },
    {
      productName: "Basic Knitted Top",
      category: "Topwear",
      price: "29",
      image: "image/knitted-top.jpg",
    },
    {
      productName: "Black Leather Jacket",
      category: "Jacket",
      price: "129",
      image: "image/black-leather-jacket.jpg",
    },
    {
      productName: "Stylish Pink Trousers",
      category: "Bottomwear",
      price: "89",
      image: "image/pink-trousers.jpg",
    },
    {
      productName: "Brown Men's Jacket",
      category: "Jacket",
      price: "189",
      image: "image/brown-jacket.jpg",
    },
    {
      productName: "Comfy Gray Pants",
      category: "Bottomwear",
      price: "49",
      image: "image/comfy-gray-pants.jpg",
    },
  ],
};

for (let i of products.data) {
    let card = document.createElement("div");
    card.classList.add("card", i.category, "hide");

    let imageContainer = document.createElement("div");
    imageContainer.classList.add("image-container");

    let image = document.createElement("img");
    image.setAttribute('src', i.image);
    imageContainer.appendChild(image);
    card.appendChild(imageContainer);

    let container = document.createElement("div");
    container.classList.add('container');

    let name = document.createElement('h5');
    name.classList.add("product-name");
    name.innerText = i.productName.toUpperCase();
    container.appendChild(name);

    let price = document.createElement('h6');
    price.innerText = '$' + i.price;
    container.appendChild(price);

    card.appendChild(container);
    document.getElementById('product').appendChild(card);
}

function filterProduct(value) {
    let buttons = document.querySelectorAll('.button-value');
    buttons.forEach((button) => {
        if (value.toUpperCase() == button.innerText.toUpperCase()) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    let element = document.querySelectorAll('.card');

    element.forEach((element) => {
        if (value == "all") {
            element.classList.remove('hide');
        } else {
            if (element.classList.contains(value)) {
                element.classList.remove("hide");
            } else {
                element.classList.add('hide');
            }
        }
    });
}

document.getElementById("search").addEventListener('click', () => {
    let searchInput = document.getElementById('search-input').value;
    let elements = document.querySelectorAll(".product-name");
    let cards = document.querySelectorAll('.card');

    elements.forEach((element, index) => {
        if (element.innerText.includes(searchInput.toUpperCase())) {
            cards[index].classList.remove('hide');
        } else {
            cards[index].classList.add('hide');
        }
    });
});

window.onload = () => {
    filterProduct('all');
}