const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); // ajuste se precisar
app.use(express.json());

app.use("/api", routes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Servidor backend rodando na porta " + PORT);
});
