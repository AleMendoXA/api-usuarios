import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  findAll() {
    return this.usuariosService.findAll();
  }

  @Post()
  create(@Body() body: { nombre: string; correo: string; contrasena: string; rol?: string }) {
    return this.usuariosService.create(body);
  }

  @Post('login')
  async login(@Body() body: { correo: string; contrasena: string }) {
    const usuario = await this.usuariosService.login(body.correo, body.contrasena);
    if (!usuario) {
      throw new HttpException('Credenciales inválidas', HttpStatus.UNAUTHORIZED);
    }
    const { contrasena, ...resto } = usuario;
    return resto;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usuariosService.remove(Number(id));
  }

  @Post('recuperar')
  async recuperar(@Body() body: { correo: string; nuevaContrasena: string }) {
    const usuario = await this.usuariosService.cambiarContrasena(body.correo, body.nuevaContrasena);
    if (!usuario) {
      throw new HttpException('No existe una cuenta con ese correo', HttpStatus.NOT_FOUND);
    }
    return { ok: true };
  }
}