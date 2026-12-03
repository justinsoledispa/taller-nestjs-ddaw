import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Foto } from '../../fotos/entities/foto.entity.js';

export enum Rol {
  ADMIN = 'admin',
  USUARIO = 'usuario',
}

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 80 })
  nombre: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false }) // oculto
  password: string;

  @Column({ type: 'enum', enum: Rol, default: Rol.USUARIO })
  rol: Rol;

  @CreateDateColumn()
  creadoEn: Date;

  @OneToMany(() => Foto, (foto) => foto.usuario)
  fotos: Foto[];
}