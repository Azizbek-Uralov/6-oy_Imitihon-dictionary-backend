import { IsInt, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateExampleDto {
  @IsInt()
  meaningId: number;

  @IsString() @MinLength(1) @MaxLength(2000)
  value: string;                   

  @IsString() @MinLength(1) @MaxLength(2000)
  usage: string;                    
}