const express = require("express");
const { engine } = require("express-handlebars");

const app = express();
// -------------------------
// Handlebars
// -------------------------

app.engine(
    "handlebars",
    engine({
        defaultLayout: "main"
    })
);

app.set("view engine", "handlebars");
app.set("views", "./views");


// -------------------------
// Middleware
// -------------------------

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));


// -------------------------
// Routes
// -------------------------

const indexRoutes = require("./routes/index");
const mandateRoutes = require("./routes/about-us");
const servicesRoutes = require("./routes/services");
const policiesRoutes = require("./routes/policies");
const activitiesRoutes = require("./routes/activities");
const resourcesRoutes = require("./routes/resources");


app.use("/", indexRoutes);
app.use("/about-us", mandateRoutes);
app.use("/services", servicesRoutes);
app.use("/policies", policiesRoutes);
app.use("/activities", activitiesRoutes);
app.use("/resources", resourcesRoutes);


// -------------------------
// Server
// -------------------------

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
