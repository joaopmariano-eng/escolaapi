
import {
  Entity,
  PrimaryGeneratedColumn,
  Column
} from 'typeorm';

@Entity('disciplinas')
export class Disciplina {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nome!: string;

  @Column({ length: 200 })
  descricao!: string;

  @Column({ type: 'int' })
  cargaHoraria!: number;

  @Column({ default: true })
  ativa!: boolean;
}
