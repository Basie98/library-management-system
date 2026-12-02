import { IsEnum } from "class-validator";
import { BorrowStatus } from "../../../generated/prisma";

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status!: BorrowStatus;
}