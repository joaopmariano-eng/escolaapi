
import {
  Entity,
  PrimaryGeneratedColumn,
  Column
} from 'typeorm';

@Entity('turmas')
export class Turma {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nome!: string;

  @Column({ length: 50 })
  periodo!: string;

  @Column({ type: 'int' })
  capacidade!: number;

  @Column({ default: true })
  ativa!: boolean;
}
