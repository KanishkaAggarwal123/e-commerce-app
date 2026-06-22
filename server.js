const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/techstore")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// User Schema
const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);
const orderSchema = new mongoose.Schema({

    customerName: String,

    items: Array,

    orderDate: {
        type: Date,
        default: Date.now
    }

});

const Order = mongoose.model(
    "Order",
    orderSchema
);
const productSchema = new mongoose.Schema({

    name: String,

    price: Number

});

const Product = mongoose.model(
    "Product",
    productSchema
);


// Orders Array
const orders = [];

// Home Route
app.get("/", (req, res) => {
    res.send("My Tech Store Backend is Running");
});

// Products Route
app.get("/products", async (req, res) => {

    const products =
    await Product.find();

    res.json(products);

});

// Orders Route
app.get("/orders", async (req, res) => {

    const orders =
    await Order.find();

    res.json(orders);

});

app.post("/orders", async (req, res) => {

    try {

        await Order.create(req.body);

        res.json({
            message: "Order placed successfully"
        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({
            message: "Error Saving Order"
        });

    }

});

// Stats Route
app.get("/stats", (req, res) => {

    res.json({
        products: products.length,
        orders: orders.length
    });

});

// Register Route
app.post("/register", async (req, res) => {

    try {

        await User.create(req.body);

        res.json({
            message: "Registration Successful"
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error Registering User"
        });

    }

});

// Login Route
app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email: email,
            password: password
        });

        if (user) {

            res.json({
                message: "Login Successful"
            });

        } else {

            res.json({
                message: "Invalid Email or Password"
            });

        }

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
app.get("/add-products", async (req, res) => {

    await Product.insertMany([

        {
            name: "Laptop",
            price: 50000
        },

        {
            name: "Phone",
            price: 20000
        },

        {
            name: "Headphones",
            price: 2000
        },

        {
            name: "Smart Watch",
            price: 4000
        },

        {
            name: "Keyboard",
            price: 1500
        },

        {
            name: "Mouse",
            price: 800
        },

        {
            name: "Speaker",
            price: 3000
        },

        {
            name: "Tablet",
            price: 15000
        }

    ]);

    res.send("Products Added");

});

// Server Start
app.listen(5000, () => {
    console.log("Server started on port 5000");
});