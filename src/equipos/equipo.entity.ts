import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('equipos')
export class Equipo {
  @PrimaryGeneratedColumn()
  id_equipo: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 30 })
  tipo: string;

  @Column({ length: 150, nullable: true })
  ubicacion: string;

  @Column({ length: 45, nullable: true })
  ip: string;

  @Column({ length: 20, default: 'ACTIVO' })
  estado: string;
}