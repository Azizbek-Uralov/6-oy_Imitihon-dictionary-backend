import { IsString, MinLength } from "class-validator";

export class SignInDto {
    @IsString()
    @MinLength(1)
    login: string;

    @IsString()
    @MinLength(1)
    password: string;
}