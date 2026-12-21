import { Router } from "express";
import prisma from "../prisma";
import bcrypt from "bcryptjs";

const router = Router();

// Cadastro de usuário
router.post("/cadastro", async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({
        erro: "Preencha todos os campos.",
      });
    }

    if (senha.length < 6) {
      return res.status(400).json({
        erro: "A senha precisa ter pelo menos 6 caracteres.",
      });
    }

    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      return res.status(409).json({
        erro: "Este e-mail já está cadastrado.",
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        tipo: true,
      },
    });

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!",
      usuario,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      erro: "Erro ao cadastrar usuário.",
    });
  }
});

// Listar usuários
router.get("/", async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        tipo: true,
      },
    });

    return res.json(usuarios);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao buscar usuários.",
    });
  }
});

// Login de usuário
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        erro: "Informe o e-mail e a senha.",
      });
    }

    const usuario = await prisma.usuario.findUnique({
      where: { email },
    });

    if (!usuario) {
      return res.status(401).json({
        erro: "E-mail ou senha incorretos.",
      });
    }

    const senhaValida = await bcrypt.compare(
      senha,
      usuario.senha
    );

    if (!senhaValida) {
      return res.status(401).json({
        erro: "E-mail ou senha incorretos.",
      });
    }

    const { senha: _, ...usuarioSemSenha } = usuario;

    return res.json({
      mensagem: "Login realizado com sucesso!",
      usuario: usuarioSemSenha,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      erro: "Erro ao realizar login.",
    });
  }
});

export default router;