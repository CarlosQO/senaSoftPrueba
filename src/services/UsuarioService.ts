import { Repository } from "typeorm";
import { AppDataSource } from "../config/database";
import { Usuario } from "../entities/Usuario";
import { Rol } from "../entities/Rol";

export class UsuarioService {
  private readonly usuarioRepository: Repository<Usuario>;
  private readonly rolRepository: Repository<Rol>;

  constructor() {
    this.usuarioRepository = AppDataSource.getRepository(Usuario);
    this.rolRepository = AppDataSource.getRepository(Rol);
  }

  async crearUsuario(usuarioData: Partial<Usuario>): Promise<Usuario[]> {
    const rol = await this.rolRepository.findOne({
      where: { id: usuarioData.rolId },
    });
    if (!rol) {
      throw new Error("El rol especificado o existe");
    }

    const usuarioExistente = await this.usuarioRepository.findOne({
      where: { email: usuarioData.email },
    });
    if (usuarioData) {
      throw new Error("El email ya esta en uso");
    }

    const usuario = this.usuarioRepository.create(usuarioData);
    return await this.usuarioRepository.save(usuario);
  }

  async obtenerTodosLosUsuarios(): Promise<Usuario[]> {
    return await this.usuarioRepository.find({
      relations: ["rol"],
      order: { fechaCreacion: "DESC" },
    });
  }
  async obtenerUsuarioPorId(id: number): Promise<Usuario | null> {
    return await this.usuarioRepository.findOne({
      where: { id },
      relations: ["rol"],
    });
  }
  async actualizarUsuario(
    id: number,
    usuarioData: Partial<Usuario>
  ): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    if (!usuario) {
      return null;
    }

    if (usuarioData.rolId && usuarioData.rolId !== usuario.rolId) {
      const rol = await this.rolRepository.findOne({
        where: { id: usuarioData.rolId },
      });
      if (!rol) {
        throw new Error("El rol especificado no existe");
      }
    }
    if (usuarioData.email && usuarioData.email !== usuario.email) {
      const usuarioExistente = await this.usuarioRepository.findOne({
        where: { email: usuarioData.email },
      });
      if (usuarioExistente) {
        throw new Error("El email ya esta en uso");
      }
    }
    await this.usuarioRepository.update(id, usuarioData);
    return await this.obtenerUsuarioPorId(id);
  }
  async eliminarUsuario(id: number): Promise<boolean> {
    const resultado = await this.usuarioRepository.delete(id);
    return resultado.affected !== 0;
  }

  async obtenerUsuarioPorRol(rolId: number): Promise<Usuario[]> {
    return await this.usuarioRepository.find({
      where: { rolId },
      relations: ["rol"],
      order: { fechaCreacion: "DESC" },
    });
  }
}
