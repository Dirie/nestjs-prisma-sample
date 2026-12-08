import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from "class-validator";

export class CreateOrderDto {
  @IsUUID()
  tenantId!: string;

  @IsUUID()
  userId!: string;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsEnum(["PENDING", "PAID", "CANCELLED"])
  status?: "PENDING" | "PAID" | "CANCELLED";
}