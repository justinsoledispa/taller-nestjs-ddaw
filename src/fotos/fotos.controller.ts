import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Patch,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { Public, Roles, UsuarioActual } from '../auth/decorators.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';
import { FotosService } from './fotos.service.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';

@Controller('fotos')
@ApiTags('fotos')
export class FotosController {
  constructor(private readonly fotosService: FotosService) {}

  @Public()
  @Get()
  findAll(@Query() filtro: QueryFotosDto) {
    return this.fotosService.findAll(filtro);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.findOne(id);
  }

  @ApiBearerAuth()
  @Post()
  create(
    @Body() datos: CreateFotoDto,
    @UsuarioActual() usuario: { sub: number },
  ) {
    return this.fotosService.create(datos, usuario.sub);
  }

  @ApiBearerAuth()
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdateFotoDto,
    @UsuarioActual() usuario: { sub: number },
  ) {
    return this.fotosService.update(id, datos, usuario.sub);
  }

  @Roles(Rol.ADMIN)
  @ApiBearerAuth()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.remove(id);
  }
}
