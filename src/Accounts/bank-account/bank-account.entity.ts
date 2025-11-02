import { Entity, PrimaryColumn, OneToOne, JoinColumn, Column } from 'typeorm';
import { Account } from '../accounts.entity';

@Entity({ name: 'bank_accounts' })
export class BankAccount {
  @PrimaryColumn('uuid')
  id: string;

  @OneToOne(() => Account, (a) => a.bank, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id' })
  account: Account;

  @Column({ unique: true, length: 120, nullable: true })
  accountNumber: string;

  @Column({ length: 20, nullable: true })
  accountType?: string;
}
