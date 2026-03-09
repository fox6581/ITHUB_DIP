import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./users.entity";
import * as bcrypt from "bcrypt";

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private usersRepo: Repository<User>) {}

  async create(name: string, email: string, password: string, phone: string) {
    const hash = await bcrypt.hash(password, 10);
    const user = this.usersRepo.create({ name, email, password: hash, phone });
    return this.usersRepo.save(user);
  }
  async findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }
}
