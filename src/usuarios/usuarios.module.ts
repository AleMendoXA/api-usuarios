import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './usuarios.service.js';
import { UsuariosController } from './usuarios.controller.js';
import { Usuario } from '../entities/usuario.entity.js';
import { rolpersonal } from '../entities/rol-personal.entity.js';
@Module({
  imports: [TypeOrmModule.forFeature([Usuario, rolpersonal])],
  controllers: [UsuariosController],
  providers: [UsuariosService],
})
export class UsuariosModule {}