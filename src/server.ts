import { createApp } from "./app.ts";

const server = createApp();
const port = process.env.PORT || 3333;

server.listen(port, () => {
  console.log(`Servidor Rodando em http://localhost:${port}`);
});