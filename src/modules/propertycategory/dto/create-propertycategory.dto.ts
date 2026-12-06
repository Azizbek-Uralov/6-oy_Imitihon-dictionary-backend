import { IsBoolean, IsInt, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreatePropertycategoryDto {
    @IsInt()
    languageId: number;

    @IsString()
    @MaxLength(64)
    @MinLength(1)
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsBoolean()
    isMutuallyExclusive?: boolean;

    @IsOptional()
    @IsInt()
    @MinLength(1)
    position?: number;
}