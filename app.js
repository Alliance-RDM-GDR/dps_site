const express = require("express");
const { engine } = require("express-handlebars");
const app = express();

app.engine("handlebars", engine({ defaultLayout: "main" }));
app.set("view engine", "handlebars");
app.set("views", "./views");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

const indexRoutes = require("./routes/index");
const aboutRoutes = require("./routes/about-us");
const servicesRoutes = require("./routes/services");
const policiesRoutes = require("./routes/policies");
const practicesRoutes = require("./routes/activities");
const resourcesRoutes = require("./routes/resources");
// const newsRoutes = require("./routes/news");
// const primerRoutes = require("./routes/primers");
// const formatsRoutes = require("./routes/formats");


app.use("/", indexRoutes);
app.use("/about-us", aboutRoutes);
app.use("/services", servicesRoutes);
app.use("/policies", policiesRoutes);
app.use("/practices", practicesRoutes);
app.use("/activities", (req, res) => res.redirect(301, "/practices"));
app.use("/resources", resourcesRoutes);
// app.use("/news", newsRoutes);
// app.use("/primers", primerRoutes);
// app.use("/formats", formatsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
