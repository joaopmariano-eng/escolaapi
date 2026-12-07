
import {
  Entity,
  PrimaryGeneratedColumn,
  Column
} from 'typeorm';

@Entity('professores')
export class Professor {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nome!: string;

  @Column({ length: 150, unique: true })
  email!: string;

  @Column({ length: 100 })
  especialidade!: string;

  @Column({ type: 'int' })
  idade!: number;
}
