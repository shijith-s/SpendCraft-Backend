import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from './accounts.entity';
import { BankAccount } from './bank-account/bank-account.entity';
import { User } from 'src/users/users.entity';
import { AccountType } from './account-type.enum';
import { CreateAccountDto, UpdateAccountDto } from './dto/index.dto';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account)
    private readonly accountRepo: Repository<Account>,
    @InjectRepository(BankAccount)
    private readonly bankRepo: Repository<BankAccount>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  findAll() {
    return this.accountRepo.find({ relations: { bank: true, user: true } });
  }

  async findOne(id: string) {
    const account = await this.accountRepo.findOne({
      where: { id },
      relations: { bank: true, user: true },
    });
    if (!account) throw new NotFoundException('Account not found');
    return account;
  }

  async create(dto: CreateAccountDto) {
    const user = await this.userRepo.findOne({ where: { id: dto.userId } });
    if (!user) throw new NotFoundException('User not found');

    const account = this.accountRepo.create({
      user,
      type: dto.type,
      name: dto.name,
      currency: dto.currency ?? 'INR',
      openingBalance: dto.openingBalance ?? '0',
    });
    const saved = await this.accountRepo.save(account);

    if (dto.type === AccountType.BANK_ACCOUNT) {
      const bank = this.bankRepo.create({
        id: saved.id,
        account: saved,
        accountNumber: dto.accountNumber,
        institution: dto.institution ?? '',
        accountType: dto.accountType,
        ifsc: dto.ifsc,
        last4: dto.last4,
      });
      await this.bankRepo.save(bank);
      saved.bank = bank;
    }

    return saved;
  }

  async update(id: string, dto: UpdateAccountDto) {
    const account = await this.findOne(id);
    Object.assign(account, {
      type: dto.type ?? account.type,
      name: dto.name ?? account.name,
      currency: dto.currency ?? account.currency,
      openingBalance: dto.openingBalance ?? account.openingBalance,
    });

    // If bank account exists or type is bank, upsert bank details
    if (
      dto.type === AccountType.BANK_ACCOUNT ||
      account.type === AccountType.BANK_ACCOUNT
    ) {
      let bank = await this.bankRepo.findOne({ where: { id: account.id } });
      if (!bank) {
        bank = this.bankRepo.create({ id: account.id, account });
      }
      bank.institution = dto.institution ?? bank.institution;
      bank.accountType = dto.accountType ?? bank.accountType;
      bank.ifsc = dto.ifsc ?? bank.ifsc;
      bank.last4 = dto.last4 ?? bank.last4;
      await this.bankRepo.save(bank);
      account.bank = bank;
    }

    return this.accountRepo.save(account);
  }

  async delete(id: string) {
    const account = await this.accountRepo.findOne({
      where: { id },
      relations: { bank: true },
    });
    if (!account) throw new NotFoundException('Account not found');
    return this.accountRepo.delete(id);
  }

  async deleteAll() {
    return this.accountRepo.delete({});
  }

  async findByUserId(userId: string) {
    return this.accountRepo.find({
      where: { user: { id: userId } },
      relations: { bank: true },
    });
  }
}
