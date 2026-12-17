import {IsString,IsNotEmpty,IsEmail,MinLength, IsStrongPassword, IsPhoneNumber} from 'class-validator';
export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    fullName:string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsStrongPassword()
    @IsNotEmpty()
    @MinLength(8)
    password:string;

    @IsPhoneNumber('NP')
    @IsNotEmpty()
    @MinLength(10)
    phonenumber:string;

}
