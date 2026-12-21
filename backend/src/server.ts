import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import usuariosRoutes from "./routes/usuarios";
import chamadosRoutes from "./routes/chamados";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API HelpDesk Campus funcionando!",
  });
});

app.use("/usuarios", usuariosRoutes);
app.use("/chamados", chamadosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});