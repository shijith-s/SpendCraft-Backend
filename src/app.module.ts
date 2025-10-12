import { Module } from '@nestjs/common';
import { BankAccountModule } from './accounts/bank-account/bank-account.module';
import { CashModule } from './accounts/cash/cash.module';
import { UsersModule } from './users/users.module';
import { InvestmentModule } from './accounts/investment/investment.module';
import { CreditcardModule } from './accounts/creditcard/creditcard.module';
import { CreditCardModule } from './accounts/credit-card/credit-card.module';

@Module({
  imports: [BankAccountModule, CashModule, UsersModule, InvestmentModule, CreditcardModule, CreditCardModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
