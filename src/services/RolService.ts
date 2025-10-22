import { Repository } from "typeorm";
import { AppDataSource } from "../config/database";
import { Rol } from "../entities/Rol";

export class RolService {
  private readonly rolRepository: Repository<Rol>;

  constructor() {
    this.rolRepository = AppDataSource.getRepository(Rol);
  }

  async crearRol(rolData: Partial<Rol>): Promise<Rol> {
    const rolExitente = await this.rolRepository.findOne({
      where: { nombre: rolData.nombre },
    });
    if (rolExitente) {
      throw new Error("El nombre del rol ya esta en uso");
    }

    const rol = this.rolRepository.create(rolData);
    return await this.rolRepository.save(rol);
  }

  async obtenerTodosLosRoles(): Promise<Rol[]> {
    return await this.rolRepository.find({
      order: { fechaCreacion: "DESC" },
    });
  }

  async obtenerRolPorId(id: number): Promise<Rol | null> {
    return await this.rolRepository.findOne({
      where: { id },
    });
  }

  async actualizarRol(id: number, rolData: Partial<Rol>): Promise<Rol | null> {
    const rol = await this.rolRepository.findOne({
      where: { id },
    });
    if (!rol) {
      return null;
    }
    if (rolData.nombre && rolData.nombre !== rol.nombre) {
      const rolExitente = await this.rolRepository.findOne({
        where: { nombre: rolData.nombre },
      });
      if (rolExitente) {
        throw new Error("El nombre del rol ya esta en uso");
      }
    }
    await this.rolRepository.update(id, rolData);
    return await this.obtenerRolPorId(id);
  }

  async eliminarRol(id: number): Promise<boolean> {
    const usuariosConRol = await AppDataSource.getRepository("Usuario").count({
      where: { rolId: id },
    });

    if (usuariosConRol > 0) {
      throw new Error(
        "No se puede eliminar el rol porque tiene usuarios asociados"
      );
    }
    const resultado = await this.rolRepository.delete(id);
    return resultado.affected !== 0;
  }

  async obtenerRolesActivos(): Promise<Rol[]> {
    return await this.rolRepository.find({
      where: { activo: true },
      order: { nombre: "ASC" },
    });
  }
}
