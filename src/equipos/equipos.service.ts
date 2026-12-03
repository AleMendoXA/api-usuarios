
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipo } from './equipo.entity.js';

@Injectable()
export class EquiposService {
  constructor(
    @InjectRepository(Equipo)
    private readonly equiposRepository: Repository<Equipo>,
  ) {}

  findAll() {
    return this.equiposRepository.find();
  }

  create(datos: {
    nombre: string;
    tipo: string;
    ubicacion?: string;
    ip?: string;
    estado?: string;
  }) {
    const nuevo = this.equiposRepository.create(datos);
    return this.equiposRepository.save(nuevo);
  }

  async update(
    id: number,
    datos: Partial<Pick<Equipo, 'nombre' | 'tipo' | 'ubicacion' | 'ip' | 'estado'>>,
  ) {
    const equipo = await this.equiposRepository.preload({
      id_equipo: id,
      ...datos,
    });

    if (!equipo) {
      throw new NotFoundException('Dispositivo no encontrado');
    }

    return this.equiposRepository.save(equipo);
  }

  async remove(id: number) {
    const resultado =await this.equiposRepository.delete(id);
    if(resultado.affected === 0){
      throw new NotFoundException('Dispositivo no encontrado');
    }
    return { ok: true, message: 'Dispositivo eliminado correctamente'};
  }
}
