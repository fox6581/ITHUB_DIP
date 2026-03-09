import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";
import { Car } from "../cars/cars.entity";
import { User } from "../users/users.entity";

export enum TestDriveResult {
  SCHEDULED = "scheduled",
  COMPLETED = "completed",
  CANCELED = "canceled",
}

@Entity("test_drives")
@Index(["carId", "userId", "managerId"])
@Index(["date"])
export class TestDrive {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "car_id" })
  carId: number;

  @ManyToOne(() => Car, (car) => car.testDrives, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "car_id" })
  car: Car;

  @Column({ name: "user_id" })
  userId: number;

  @ManyToOne(() => User, (user) => user.testDrivesAsClient, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "user_id" })
  user: User;

  @Column({ name: "manager_id" })
  managerId: number;

  @ManyToOne(() => User, (user) => user.testDrivesAsManager, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "manager_id" })
  manager: User;

  @Column({ name: "date", type: "timestamp" })
  // @Index()
  date: Date;

  @Column({
    name: "result",
    type: "enum",
    enum: TestDriveResult,
    default: TestDriveResult.SCHEDULED,
  })
  // @Index()
  result: TestDriveResult;

  @Column({ name: "comment", type: "text", nullable: true })
  comment?: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
}
