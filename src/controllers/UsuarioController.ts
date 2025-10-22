import { Request, Response } from "express";
import { UsuarioService } from "../services/UsuarioService";

export class UsuarioController {
  private readonly usuarioService: UsuarioService;

  constructor() {
    this.usuarioService = new UsuarioService();
  }

  crearUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const usuario = await this.usuarioService.crearUsuario(req.body);
      res.status(201).json({
        status: "SUCCESS",
        message: "Usuario creado exitosamente",
        data: usuario,
      });
    } catch (error) {
      res.status(400).json({
        status: "ERROR",
        message:
          error instanceof Error ? error.message : "Error al crear el usuario",
        data: null,
      });
    }
  };
  obtenerTodoLosUsuarios = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const usuarios = await this.usuarioService.obtenerTodosLosUsuarios();
      res.status(201).json({
        status: "SUCCESS",
        message: "Usuarios obtenidos exitosamente",
        data: usuarios,
      });
    } catch (error) {
      console.log("Error al obtener usuarios: ", error);
      res.status(500).json({
        status: "ERROR",
        message: "Error al obtener los usuarios",
        data: null,
      });
    }
  };
  obtenerUsuarioPorId = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const usuario = await this.usuarioService.obtenerUsuarioPorId(id);
      if (!usuario) {
        res.status(404).json({
          status: "ERROR",
          message: "No se ha encontrado el usuario",
          data: null,
        });
        return;
      }
      res.status(200).json({
        status: "SUCCESS",
        message: "Usuario obtenido exitosamente",
        data: usuario,
      });
    } catch (error) {
      console.log("Error al obtener usuario: ", error);
      res.status(500).json({
        status: "ERROR",
        message: "Error al obtener usuario",
        data: null,
      });
    }
  };

  actualizarUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const usuario = await this.usuarioService.actualizarUsuario(id, req.body);
      if (!usuario) {
        res.status(404).json({
          status: "ERROR",
          message: "usuario no encontrado",
          data: null,
        });
        return;
      }
      res.status(200).json({
        status: "SUCCESS",
        message: "Usuario actualizado exitosamente",
        data: usuario,
      });
    } catch (error) {
      res.status(400).json({
        status: "ERROR",
        message:
          error instanceof Error
            ? error.message
            : "Error al actualizar el usuario",
        data: null,
      });
    }
  };

  eliminarUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const eliminado = await this.usuarioService.eliminarUsuario(id);
      if (!eliminado) {
        res.status(404).json({
          status: "ERROR",
          message: "Usuario no encontrado",
          data: null,
        });
        return;
      }
      res.status(200).json({
        status: "SUCCESS",
        message: "Usuario eliminado exitosamente",
        data: eliminado,
      });
    } catch (error) {
      res.status(400).json({
        status: "ERROR",
        message:
          error instanceof Error
            ? error.message
            : "Error al eliminar el usuario",
        data: null,
      });
    }
  };

  obtenerUsuarioPorRol = async (req: Request, res: Response): Promise<void> => {
    try {
      const rolId = parseInt(req.params.rolId);
      const usuarios = await this.usuarioService.obtenerUsuarioPorRol(rolId);
      res.status(200).json({
        status: "SUCCESS",
        message: "Usuario obtenidos exitosamente",
        data: usuarios,
      });
    } catch (error) {
      console.log("Error al obtener usuarios por rol: ", error);
      res.status(500).json({
        status: "ERROR",
        message:
          error instanceof Error
            ? error.message
            : "Error al obtener usuarios por rol",
        data: null,
      });
    }
  };
}
