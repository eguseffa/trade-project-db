require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

const corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize
  .sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to trade-app application." });
});

require("./app/routes/product-group.routes.js")(app);
require("./app/routes/brand.routes.js")(app);
require("./app/routes/product-model.routes.js")(app);
require("./app/routes/product-sku.routes.js")(app);
require("./app/routes/client.routes.js")(app);
require("./app/routes/employee.routes.js")(app);
require("./app/routes/sale.routes.js")(app);
require("./app/routes/sale-item.routes.js")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Trade-APP API",
      version: "1.0.0",
      description: "API documentation for trade-app"
    },
    servers: [
      {
        url: "http://localhost:6868",
        description: "Docker host port"
      },
      {
        url: `http://localhost:${PORT}`,
        description: "App port"
      }
    ]
  },
  apis: ["./app/routes/*.routes.js"]
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});