const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const router = express.Router();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");
// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000";


// require the Item model
const Item = require('./models/models');

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Middleware to parse URL-encoded data from forms
app.use(express.urlencoded({ extended: false }));
// Middleware for using HTTP verbs such as PUT or DELETE
app.use(methodOverride("_method"));
// Morgan for logging HTTP requests
app.use(morgan('dev'));
// Root route

app.get("/", async (req, res) => {
    try {
  const foundItems = await Item.find({});
  res.render("landingpage.ejs", { items: foundItems });
} catch (error) {
  console.error("Error rendering landing page:", error);
  res.status(500).send("Internal Server Error");
}
});

app.get("/items", async (req, res) => {
res.render("newpage.ejs");
});

app.get("/items/edit", (req, res) => {
try {
  res.render("edit.ejs");
} catch (error) {
  console.error("Error rendering edit page:", error);
  res.status(500).send("Internal Server Error");
}
});

app.post("/items/", async (req, res) => {
  const newItem = await Item.create(req.body);
  res.redirect(`/items/${newItem._id}`);
});

app.post("/items/edit", async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(req.body.id, req.body, { new: true });
  res.redirect(`/items/${updatedItem._id}`);
});

app.get("/items/:id", async (req, res) => {
  const foundItem = await Item.findById(req.params.id);
  res.render("newitems.ejs", { item: foundItem });
});

app.post("/items/:id", async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.redirect(`/items/${updatedItem._id}`);
});

app.put("/items/:id", async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  updatedItem.set(req.body);
  await updatedItem.save();
  res.redirect(`/items/${updatedItem._id}`);
});


app.delete("/items/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (error) {
    console.error("Error deleting item:", error);
    res.status(500).send("Internal Server Error");
  }
});




// Start the server and listen on the specified port
app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});
