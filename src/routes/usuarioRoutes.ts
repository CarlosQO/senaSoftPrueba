import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";

const router = Router();
const usuarioController = new UsuarioController();

router.post("/", usuarioController.crearUsuario);
router.get("/", usuarioController.obtenerTodoLosUsuarios);
router.get("/:id", usuarioController.obtenerUsuarioPorId);
router.put("/:id", usuarioController.actualizarUsuario);
router.delete("/:id", usuarioController.eliminarUsuario);
router.get("/rol/:id", usuarioController.obtenerUsuarioPorRol);

export default router;
