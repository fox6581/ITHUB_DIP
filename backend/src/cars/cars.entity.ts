import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  // Index,
  OneToMany,
  Index,
} from "typeorm";
import { User } from "../users/users.entity";
import { CarImage } from "src/car-images/car-image.entity";
import { CarSpec } from "src/car-specs/car-spec.entity";
import { Deal } from "src/deals/deal.entity";
import { TestDrive } from "src/test-drives/test-drive.entity";

export enum CarStatus {
  AVAILABLE = "available",
  SOLD = "sold",
  RESERVED = "reserved",
}

@Entity("cars")
export class Car {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 100 })
  @Index()
  brand: string;

  @Column({ type: "varchar", length: 100 })
  @Index()
  model: string;

  @Column({ type: "int" })
  year: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  price: number;

  @Column({ type: "int", nullable: true })
  mileage: number;

  @Column({ type: "varchar", length: 50, nullable: true })
  color: string;

  @Column({
    type: "enum",
    enum: CarStatus,
    default: CarStatus.AVAILABLE,
  })
  // @Index()
  status: CarStatus;

  @Column({ type: "text", nullable: true })
  description: string;

  @ManyToOne(() => User, (user) => user.cars, { onDelete: "CASCADE" })
  @JoinColumn({ name: "created_by" })
  createdBy: User;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @OneToMany(() => CarImage, (image) => image.car, { cascade: true })
  images: CarImage[];

  @OneToMany(() => CarSpec, (spec) => spec.car, { cascade: true })
  specs: CarSpec[];

  @OneToMany(() => Deal, (deal) => deal.car)
  deals: Deal[];

  @OneToMany(() => TestDrive, (testDrive) => testDrive.car)
  testDrives: TestDrive[];
}
