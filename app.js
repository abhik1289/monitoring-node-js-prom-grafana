const express = require("express");
const client = require('prom-client');
const collectDefaultMetrics = client.collectDefaultMetrics;
const Registry = client.Registry;

const register = new Registry();
collectDefaultMetrics({ register });

const app = express();

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/metrics", async (req, res) => {
    // console.log(register)
    res.set('Content-Type', register.contentType);
    res.send(await register.metrics());
});


app.listen(8080, () => {
    console.log("Server is running on port 3000");
});