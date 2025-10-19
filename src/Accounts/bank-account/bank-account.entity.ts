import { Entity, PrimaryColumn, OneToOne, JoinColumn, Column } from 'typeorm';
import { Account } from '../accounts.entity';

@Entity({ name: 'bank_accounts' })
export class BankAccount {
  @PrimaryColumn('uuid')
  id: string;

  @OneToOne(() => Account, (a) => a.bank)
  @JoinColumn({ name: 'id' })
  account: Account;

  @Column({ length: 80 })
  institution: string;

  @Column({ length: 20, nullable: true })
  accountType?: string;

  @Column({ length: 11, nullable: true })
  ifsc?: string;

  @Column({ length: 4, nullable: true })
  last4?: string;

  @Column({ length: 64, nullable: true, select: false })
  accountNumberHash?: string;
}
