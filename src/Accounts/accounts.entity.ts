import { User } from 'src/users/users.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  Index,
  DeleteDateColumn,
  OneToOne,
} from 'typeorm';
import { AccountType } from './account-type.enum';
import { BankAccount } from './bank-account/bank-account.entity';

@Entity({ name: 'accounts' })
@Index('idx_accounts_user', ['user'])
@Index('uniq_one_cash_per_user', ['user', 'type'], {
  unique: true,
  where: `"type" = 'cash'`,
})
export class Account {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (u) => u.accounts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'enum', enum: AccountType })
  type: AccountType;

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'char', length: 3, default: 'INR' })
  currency: string;

  @Column({ type: 'numeric', precision: 16, scale: 2, default: 0 })
  openingBalance: string;

  @OneToOne(() => BankAccount, (b) => b.account, { cascade: true })
  bank?: BankAccount;
  //   @OneToOne(() => CashAccount, (c) => c.account) cash?: CashAccount;
  //   @OneToOne(() => CreditCardAccount, (c) => c.account)
  //   creditCard?: CreditCardAccount;
  //   @OneToOne(() => InvestmentAccount, (i) => i.account)
  //   investment?: InvestmentAccount;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deletedAt?: Date;
}
