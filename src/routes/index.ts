import { Router, Request, Response } from "express";
import usuarioRoutes from "./usuarioRoutes";
import rolRoutes from "./rolRoutes";

const router = Router();

router.use("/usuarios", usuarioRoutes);
router.use("/roles", rolRoutes);

router.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Servidor funcionando correctamente",
    timestamp: new Date().toISOString,
  });
});

export default router;
