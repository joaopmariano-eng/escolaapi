
import {
  Entity,
  PrimaryGeneratedColumn,
  Column
} from 'typeorm';

@Entity('cursos')
export class Curso {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nome!: string;

  @Column({ length: 200 })
  descricao!: string;

  @Column({ type: 'int' })
  cargaHoraria!: number;

  @Column({ default: true })
  ativo!: boolean;
}
