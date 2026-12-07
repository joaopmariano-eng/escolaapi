
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Aluno } from './alunos/aluno.entity.js';
import { Professor } from './professor/professor.entity.js';
import { Turma } from './turmas/turma.entity.js';
import { Curso } from './curso/cursos.entity.js';
import { Disciplina } from './disciplinas/disciplina.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '12345678',
      database: 'escola_db',
      entities: [
        Aluno,
        Professor,
        Turma,
        Curso,
        Disciplina
      ],
      synchronize: true,
      logging: true,
    }),
  ],
})
export class AppModule {}
