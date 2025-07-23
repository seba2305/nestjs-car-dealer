import { IsString } from 'class-validator';

export class CreatecarDto {
  @IsString()
  readonly brand: string;

  @IsString()
  readonly model: string;
}
