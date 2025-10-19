import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from './accounts.entity';
import { BankAccount } from './bank-account/bank-account.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Account, BankAccount])],
})
export class AccountsModule {}
