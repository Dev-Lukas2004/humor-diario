import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // Criar usuário
  async create(data: { email: string; password: string }) {
    return this.prisma.user.create({ data });
  }

  // Buscar todos os usuários
  async findAll() {
    return this.prisma.user.findMany();
  }

  // Buscar usuário pelo e-mail
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  // Buscar usuário pelo ID
  async findById(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }
}
