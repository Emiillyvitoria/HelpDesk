import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NovoChamado from "./pages/NovoChamado";

interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo: string;
}

type Pagina = "login" | "cadastro" | "dashboard" | "novo-chamado";

function App() {
  const [pagina, setPagina] = useState<Pagina>("login");
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  if (pagina === "cadastro") {
    return (
      <Register
        onRegister={() => setPagina("login")}
        onBack={() => setPagina("login")}
      />
    );
  }

  if (pagina === "novo-chamado" && usuario) {
    return (
      <NovoChamado
        usuarioId={usuario.id}
        onVoltar={() => setPagina("dashboard")}
        onSucesso={() => setPagina("dashboard")}
      />
    );
  }

  if (pagina === "dashboard" && usuario) {
    return (
      <Dashboard
        usuarioId={usuario.id}
        nomeUsuario={usuario.nome}
        tipoUsuario={usuario.tipo}
        onNovoChamado={() => setPagina("novo-chamado")}
        onLogout={() => {
          setUsuario(null);
          setPagina("login");
        }}
      />
    );
  }

  return (
    <Login
      onLogin={(usuarioAutenticado) => {
        setUsuario(usuarioAutenticado);
        setPagina("dashboard");
      }}
      onRegister={() => setPagina("cadastro")}
    />
  );
}

export default App;