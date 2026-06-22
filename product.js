const products = {

    Laptop: {
        image: "https://img.freepik.com/premium-photo/laptop-mockup-office-table-product-photography-wallpaper_1230902-13099.jpg?w=2000",
        price: "₹50,000",
        description: "Powerful laptop for coding, gaming and productivity."
    },

    Phone: {
        image: "https://tse1.mm.bing.net/th/id/OIP.48ZFLluOZ-sE9u2KjUumXAHaHa?pid=Api&h=220&P=0",
        price: "₹20,000",
        description: "Modern smartphone with excellent performance and camera."
    },

    Headphones: {
        image: "https://tse3.mm.bing.net/th/id/OIP.UOHEztQ3bZK2A4lJ5NYJFQHaHa?pid=Api&h=220&P=0",
        price: "₹2,000",
        description: "Wireless headphones with crystal clear sound."
    },

    SmartWatch: {
        image: "https://tse2.mm.bing.net/th/id/OIP.VfDq7WmJ2p8K-OOP1NsLEQHaH6?pid=Api&h=220&P=0",
        price: "₹4,000",
        description: "Smart watch with fitness and health tracking."
    },

    Keyboard: {
        image: "https://cdn.arstechnica.net/wp-content/uploads/2022/09/listing.jpeg",
        price: "₹1,500",
        description: "Mechanical keyboard suitable for gaming and coding."
    },

    Mouse: {
        image: "https://tse2.mm.bing.net/th/id/OIP.0-KIptBohQtxzXbKAKqUFAHaFM?pid=Api&h=220&P=0",
        price: "₹800",
        description: "Comfortable wireless mouse with smooth tracking."
    },

    Speaker: {
        image: "https://tse1.mm.bing.net/th/id/OIP.Kcrud_fq-tSZEV0RV6FCNAHaHa?pid=Api&h=220&P=0",
        price: "₹3,000",
        description: "Portable Bluetooth speaker with powerful sound."
    },

    Tablet: {
        image: "https://tse2.mm.bing.net/th/id/OIP.QvNBJvPxNZU0qa_RfwPbIAHaFP?pid=Api&h=220&P=0",
        price: "₹15,000",
        description: "Large-screen tablet for study, entertainment and work."
    }

};
const params = new URLSearchParams(window.location.search);

const productName = params.get("name");

if(products[productName]){

    document.getElementById("productName").innerText =
    productName;

    document.getElementById("productImage").src =
    products[productName].image;

    document.getElementById("productPrice").innerText =
    products[productName].price;

    document.getElementById("productDescription").innerText =
    products[productName].description;

}
else{

    document.getElementById("productName").innerText =
    "Product Not Found";

}