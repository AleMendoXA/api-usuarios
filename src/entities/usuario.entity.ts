import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { rolpersonal } from './rol-personal.entity.js';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ length: 150, unique: true })
  correo: string;

  @Column({ name: 'contrasena', length: 255 })
  contrasena: string;

  @Column({ name: 'rol', type: 'varchar'})
  rol: string;

  @OneToMany(() => rolpersonal, (rol) => rol.usuario)
  roles: rolpersonal[];
}