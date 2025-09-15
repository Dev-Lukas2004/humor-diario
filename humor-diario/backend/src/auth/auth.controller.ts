// no arquivo backend/src/auth/auth.controller.ts
import { Controller, Post, Body, HttpCode } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('signup')
  @HttpCode(201) // Retorna o status 201 Created em caso de sucesso
  signUp(@Body() body: any) {
    console.log('--- NOVO CADASTRO RECEBIDO ---');
    console.log('Email:', body.email);
    console.log('Senha:', body.password);
    console.log('---------------------------------');

    // Em um projeto real, aqui você salvaria os dados em um banco de dados
    // usando Prisma, por exemplo.

    return {
      message: 'Usuário cadastrado com sucesso!',
      userId: Math.floor(Math.random() * 1000), // Retornando um ID de usuário falso
    };
  }
}