import { Router } from "express";
import prisma from "../prisma";

const router = Router();

// Abrir chamado
router.post("/", async (req, res) => {
  try {
    const {
      titulo,
      descricao,
      categoria,
      prioridade,
      usuarioId,
    } = req.body;

    if (!titulo || !descricao || !categoria || !usuarioId) {
      return res.status(400).json({
        erro: "Preencha os campos obrigatórios.",
      });
    }

    const chamado = await prisma.chamado.create({
      data: {
        titulo,
        descricao,
        categoria,
        prioridade: prioridade || "MEDIA",
        usuarioId: Number(usuarioId),
      },
    });

    return res.status(201).json({
      mensagem: "Chamado aberto com sucesso!",
      chamado,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      erro: "Erro ao abrir chamado.",
    });
  }
});

// Listar chamados
router.get("/", async (req, res) => {
  try {
    const chamados = await prisma.chamado.findMany({
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
      },
      orderBy: {
        criadoEm: "desc",
      },
    });

    return res.json(chamados);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao buscar chamados.",
    });
  }
});

// Atualizar status
router.patch("/:id/status", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    const statusPermitidos = [
      "ABERTO",
      "EM_ANDAMENTO",
      "CONCLUIDO",
    ];

    if (!Number.isInteger(id) || id <= 0 || !statusPermitidos.includes(status)) {
      return res.status(400).json({
        erro: "ID ou status inválido.",
      });
    }

    const chamado = await prisma.chamado.update({
      where: { id },
      data: { status },
    });

    return res.json({
      mensagem: "Status atualizado!",
      chamado,
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao atualizar chamado.",
    });
  }
});

export default router;