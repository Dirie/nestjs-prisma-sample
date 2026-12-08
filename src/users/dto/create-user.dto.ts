import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from "class-validator";

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(1)
  firstName!: string;

  @IsString()
  @MinLength(1)
  lastName!: string;

  @IsUUID()
  tenantId!: string;

  @IsOptional()
  @IsEnum(["OWNER", "ADMIN", "MEMBER"])
  role?: "OWNER" | "ADMIN" | "MEMBER";
}