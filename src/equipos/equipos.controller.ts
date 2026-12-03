
import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EquiposService } from './equipos.service.js';

@Controller('equipos')
export class EquiposController {
  constructor(private readonly equiposService: EquiposService) {}

  @Get()
  findAll() {
    return this.equiposService.findAll();
  }

  @Post()
  create(@Body() body: {
    nombre: string;
    tipo: string;
    ubicacion?: string;
    ip?: string;
    estado?: string;
  }) {
    return this.equiposService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: {
      nombre?: string;
      tipo?: string;
      ubicacion?: string;
      ip?: string;
      estado?: string;
    },
  ) {
    return this.equiposService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.equiposService.remove(Number(id));
  }
}
