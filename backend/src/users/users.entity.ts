import { Car } from "../cars/cars.entity";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from "typeorm";
import { Role } from "../roles/role.entity";
import { Deal } from "src/deals/deal.entity";
import { TestDrive } from "src/test-drives/test-drive.entity";
import { AuditLog } from "src/audit-logs/audit-log.entity";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  name: string;

  @Column()
  password: string;

  @Column({ nullable: true, unique: true })
  phone: string;

  @CreateDateColumn()
  createdAt: Date; // 🔹 Дата регистрации

  @UpdateDateColumn()
  updatedAt: Date; // 🔹 Дата последнего обновления

  @ManyToMany(() => Role, (role) => role.users, { eager: true })
  @JoinTable({
    name: "user_roles",
    joinColumn: { name: "user_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "role_id", referencedColumnName: "id" },
  })
  roles: Role[];
  @OneToMany(() => Car, (car) => car.createdBy)
  cars: Car[];

  // Сделки, где пользователь — покупатель
  @OneToMany(() => Deal, (deal) => deal.client)
  clientDeals: Deal[];

  // Сделки, где пользователь — менеджер
  @OneToMany(() => Deal, (deal) => deal.manager)
  managerDeals: Deal[];
  // Тест-драйвы, где пользователь — клиент
  @OneToMany(() => TestDrive, (testDrive) => testDrive.user)
  testDrivesAsClient: TestDrive[];

  // Тест-драйвы, где пользователь — менеджер
  @OneToMany(() => TestDrive, (testDrive) => testDrive.manager)
  testDrivesAsManager: TestDrive[];
  // Внутри класса User
  @OneToMany(() => AuditLog, (log) => log.user)
  auditLogs: AuditLog[];
}
