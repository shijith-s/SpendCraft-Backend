import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from './accounts.entity';
import { BankAccount } from './bank-account/bank-account.entity';
import { AccountsService } from './accounts.service';
import { AccountsController } from './accounts.controller';
import { User } from 'src/users/users.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Account, BankAccount, User])],
  controllers: [AccountsController],
  providers: [AccountsService],
})
export class AccountsModule {}
