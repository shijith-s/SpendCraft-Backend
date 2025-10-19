import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Length,
} from 'class-validator';
import { AccountType } from '../account-type.enum';

export class CreateAccountDto {
  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @IsEnum(AccountType)
  type: AccountType;

  @IsString()
  @Length(1, 120)
  name: string;

  @IsString()
  @Length(3, 3)
  @IsOptional()
  currency?: string = 'INR';

  // Opening balance stored as numeric string per entity
  @IsString()
  @IsOptional()
  openingBalance?: string;

  // Optional bank-specific fields to create a linked BankAccount row

  @IsString()
  @Length(10, 120)
  @IsOptional()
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
