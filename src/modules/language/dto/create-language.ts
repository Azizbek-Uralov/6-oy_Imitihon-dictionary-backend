import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateLanguageDto {
    @MaxLength(64)
    @IsString()
    @IsNotEmpty()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: title', example: 'O‘zbekcha lug‘at', maxLength: 64 })
    title: string;

    @MaxLength(64)
    @IsString()
    @IsNotEmpty()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: nativeTitle', example: 'O‘zbek', maxLength: 64 })
    nativeTitle: string;

    @MaxLength(8)
    @IsString()
    @IsNotEmpty()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: shortCode', example: 'uz', maxLength: 8 })
    shortCode: string;

    @IsBoolean()
    @IsNotEmpty()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: isRtl', example: false })
    isRtl?: boolean;
}