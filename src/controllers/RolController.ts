import { Request, Response } from "express";
import { RolService } from "../services/RolService";

export class RolController {
  private readonly rolService: RolService;

  constructor() {
    this.rolService = new RolService();
  }

  crearRol = async (req: Request, res: Response): Promise<void> => {
    try {
      const rol = await this.rolService.crearRol(req.body);
      res.status(201).json({
        status: "SUCCESS",
        message: "Rol creado exitosamente",
        data: rol,
      });
    } catch (error) {
      res.status(400).json({
        status: "ERROR",
        message:
          error instanceof Error ? error.message : "Error al crear el rol",
        data: null,
      });
    }
  };
  obtenerTodoLosRoles = async (req: Request, res: Response): Promise<void> => {
    try {
      const roles = await this.rolService.obtenerTodosLosRoles();
      res.status(201).json({
        status: "SUCCESS",
        message: "Roles obtenidos exitosamente",
        data: roles,
      });
    } catch (error) {
      console.log("Error al obtener roles: ", error);
      res.status(500).json({
        status: "ERROR",
        message: "Error al obtener los roles",
        data: null,
      });
    }
  };
  obtenerRolPorId = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const rol = await this.rolService.obtenerRolPorId(id);
      if (!rol) {
        res.status(404).json({
          status: "ERROR",
          message: "No se ha encontrado el rol",
          data: null,
        });
        return;
      }
      res.status(200).json({
        status: "SUCCESS",
        message: "Rol obtenido exitosamente",
        data: rol,
      });
    } catch (error) {
      console.log("Error al obtener rol: ", error);
      res.status(500).json({
        status: "ERROR",
        message: "Error al obtener rol",
        data: null,
      });
    }
  };

  actualizarRol = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const rol = await this.rolService.actualizarRol(id, req.body);
      if (!rol) {
        res.status(404).json({
          status: "ERROR",
          message: "Rol no encontrado",
          data: null,
        });
        return;
      }
      res.status(200).json({
        status: "SUCCESS",
        message: "Rol actualizado exitosamente",
        data: rol,
      });
    } catch (error) {
      res.status(400).json({
        status: "ERROR",
        message:
          error instanceof Error ? error.message : "Error al actualizar el rol",
        data: null,
      });
    }
  };

  eliminarRol = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const eliminado = await this.rolService.eliminarRol(id);
      if (!eliminado) {
        res.status(404).json({
          status: "ERROR",
          message: "Rol no encontrado",
          data: null,
        });
        return;
      }
      res.status(200).json({
        status: "SUCCESS",
        message: "Rol eliminado exitosamente",
        data: eliminado,
      });
    } catch (error) {
      res.status(400).json({
        status: "ERROR",
        message:
          error instanceof Error ? error.message : "Error al eliminar el rol",
        data: null,
      });
    }
  };
  obtenerRolesActivos = async (req: Request, res: Response): Promise<void> => {
    try {
      const roles = await this.rolService.obtenerRolesActivos();
      res.status(200).json({
        status: "SUCCESS",
        message: "Rol activos obtenidos exitosamente",
        data: roles,
      });
    } catch (error) {
      console.log("Error al obtener roles activos: ", error);
      res.status(500).json({
        status: "ERROR",
        message: "Error al obtener roles activos",
        data: null,
      });
    }
  };
}
