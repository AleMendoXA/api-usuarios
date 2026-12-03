import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepository: Repository<Usuario>,
  ) {}

  findAll() {
    return this.usuariosRepository.find();
  }

  async create(datos: { nombre: string; correo: string; contrasena: string; rol?: string }) {
    const hash = await bcrypt.hash(datos.contrasena, 10);
    const nuevo = this.usuariosRepository.create({ ...datos, contrasena: hash });
    return this.usuariosRepository.save(nuevo);
  }

  async login(correo: string, contrasena: string) {
    const usuario = await this.usuariosRepository.findOne({ where: { correo } });
    if (!usuario) {
      return null;
    }
    const coincide = await bcrypt.compare(contrasena, usuario.contrasena);
    return coincide ? usuario : null;
  }

  async remove(id: number) {
    await this.usuariosRepository.delete(id);
    return { ok: true };
  }

  async cambiarContrasena(correo: string, nuevaContrasena: string) {
    const usuario = await this.usuariosRepository.findOne({ where: { correo } });
    if (!usuario) {
      return null;
    }
    usuario.contrasena = await bcrypt.hash(nuevaContrasena, 10);
    return this.usuariosRepository.save(usuario);
  }
}