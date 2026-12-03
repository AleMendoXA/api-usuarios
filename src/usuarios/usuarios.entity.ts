import * as typeorm from 'typeorm';
import { rolpersonal } from '../entities/rol-personal.entity.js';

@typeorm.Entity('Usuarios')
export class Usuario {
  @typeorm.PrimaryGeneratedColumn()
  id_usuario: number;

  @typeorm.Column({ length: 150 })
  nombre: string;

  @typeorm.Column({ length: 150, unique: true })
  correo: string;

  @typeorm.Column({ name: 'contraseña', length: 255 })
  contrasena: string;

  @typeorm.OneToMany(() => rolpersonal, (rol) => rol.usuario)
  roles: typeorm.Relation<rolpersonal[]>; 
}