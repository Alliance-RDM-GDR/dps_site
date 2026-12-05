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
const activitiesRoutes = require("./routes/activities");
const resourcesRoutes = require("./routes/resources");
const primerRoutes = require("./routes/primers")
const formatsRoutes = require("./routes/formats")
const newsRoutes = require("./routes/news")

app.use("/", indexRoutes);
app.use("/about-us", aboutRoutes);
app.use("/services", servicesRoutes.router);
app.use("/policies", policiesRoutes.router);
app.use("/activities", activitiesRoutes.router);
app.use("/resources", resourcesRoutes);
app.use("/primers", primerRoutes)
app.use("/formats", formatsRoutes)
app.use("/news", newsRoutes)

if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;