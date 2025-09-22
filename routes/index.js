const myController = require("../controllers");
const routes = require("express").Router();

routes.get("/", myController.homePage);

module.exports = routes;
