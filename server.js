const express = require("express");
const dotenv = require("dotenv").config();

const app = express();

app.use("/api/contacts", require("./routes/contactRoutes.js"));

const port = process.env.PORT || 3000;

app.listen(3000, () => {
    console.log(`Server running on port ${port}`);
});
