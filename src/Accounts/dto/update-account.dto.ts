import { IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { AccountType } from '../account-type.enum';

export class UpdateAccountDto {
  @IsEnum(AccountType)
  @IsOptional()
  type?: AccountType;

  @IsString()
  @Length(1, 120)
  @IsOptional()
  name?: string;

  @IsString()
  @Length(3, 3)
  @IsOptional()
  currency?: string;

  @IsString()
  @IsOptional()
  openingBalance?: string;

  // Update bank fields if a bank account is linked
  @IsOptional()
  @IsString()
  @Length(10, 120)
  accountNumber?: string;

  @IsOptional()
  @IsString()
  institution?: string;

  @IsOptional()
  @IsString()
  accountType?: string;

  @IsOptional()
  @IsString()
  @Length(4, 4)
  last4?: string;

  @IsOptional()
  @IsString()
  @Length(11, 11)
  ifsc?: string;
}
