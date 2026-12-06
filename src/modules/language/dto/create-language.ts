import { IsBoolean, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateLanguageDto {
    @MaxLength(64)
    @IsString()
    @IsNotEmpty()
    title: string;

    @MaxLength(64)
    @IsString()
    @IsNotEmpty()
    nativeTitle: string;

    @MaxLength(8)
    @IsString()
    @IsNotEmpty()
    shortcode: string;

    @IsBoolean()
    @IsNotEmpty()
    isRtl?: boolean;
}