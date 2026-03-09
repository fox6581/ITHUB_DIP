import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from "typeorm";
import { Car } from "../cars/cars.entity";
import { User } from "../users/users.entity";
import { Payment } from "src/payments/payment.entity";

export enum PaymentMethod {
  CASH = "cash",
  CREDIT = "credit",
  LEASING = "leasing",
}

export enum DealStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
  COMPLETED = "completed",
}

@Entity("deals")
@Index(["carId", "clientId", "managerId"]) // для быстрого поиска
export class Deal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "car_id" })
  carId: number;

  @ManyToOne(() => Car, (car) => car.deals, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "car_id" })
  car: Car;

  @Column({ name: "client_id" })
  clientId: number;

  @ManyToOne(() => User, (user) => user.clientDeals, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "client_id" })
  client: User;

  @Column({ name: "manager_id" })
  managerId: number;

  @ManyToOne(() => User, (user) => user.managerDeals, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "manager_id" })
  manager: User;

  @Column({ name: "price_final", type: "decimal", precision: 12, scale: 2 })
  priceFinal: number;

  @Column({
    name: "payment_method",
    type: "enum",
    enum: PaymentMethod,
    default: PaymentMethod.CASH,
  })
  paymentMethod: PaymentMethod;

  @Column({
    name: "status",
    type: "enum",
    enum: DealStatus,
    default: DealStatus.PENDING,
  })
  // @Index()
  status: DealStatus;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
  // Внутри класса Deal
  @OneToMany(() => Payment, (payment) => payment.deal)
  payments: Payment[];
}
