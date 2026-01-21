import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CommnetDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(1000)
  content: string;
}
