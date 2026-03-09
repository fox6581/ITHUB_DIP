// src/requests/request.entity.ts
import { Car } from "src/cars/cars.entity";
import { User } from "src/users/users.entity";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  UpdateDateColumn,
} from "typeorm";

export enum RequestStatus {
  NEW = "new",
  IN_PROGRESS = "in_progress",
  CONTACTED = "contacted",
  REJECTED = "rejected",
  CONVERTED = "converted", // → создана сделка
}

@Entity("requests")
export class Request {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "car_id" })
  carId: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  comment?: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
  // Новые поля ↓
  @Column({
    type: "enum",
    enum: RequestStatus,
    default: RequestStatus.NEW,
  })
  status: RequestStatus;

  @Column({ name: "manager_id", nullable: true })
  managerId?: number;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "manager_id" })
  manager?: User;

  @Column({ name: "status_comment", nullable: true })
  statusComment?: string;

  @ManyToOne(() => Car)
  @JoinColumn({ name: "car_id" })
  car: Car;
}
