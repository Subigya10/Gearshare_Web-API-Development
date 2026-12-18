import { Injectable,BadRequestException,ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema.js';
import * as bcrypt from 'bcryptjs';
@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel:Model<User>
  ){}
  async create(createUserDto: CreateUserDto) {

  if (createUserDto.password !== createUserDto.confirmPassword) {
    throw new BadRequestException('Passwords do not match');
  }

  const existingUser = await this.userModel.findOne({
    email: createUserDto.email,
  });

  if (existingUser) {
    throw new ConflictException('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(
    createUserDto.password,
    12,
  );

  const newUser = await this.userModel.create({
    fullName: createUserDto.fullName,
    email: createUserDto.email,
    passwordHash: hashedPassword,
  });

  return {
    message: 'GearShare account created successfully',
    user: {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
    },
  };
}

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
