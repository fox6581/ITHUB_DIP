import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Index,
} from "typeorm";
import { Deal } from "../deals/deal.entity";

export enum PaymentType {
  DEPOSIT = "deposit",
  FINAL = "final",
  REFUND = "refund",
}

@Entity("payments")
@Index(["dealId"])
@Index(["date"])
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "deal_id" })
  dealId: number;

  @ManyToOne(() => Deal, (deal) => deal.payments, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "deal_id" })
  deal: Deal;

  @Column({ name: "amount", type: "decimal", precision: 12, scale: 2 })
  amount: number;

  @Column({ name: "date", type: "timestamp" })
  // @Index()
  date: Date;

  @Column({
    name: "payment_type",
    type: "enum",
    enum: PaymentType,
    default: PaymentType.DEPOSIT,
  })
  // @Index()
  paymentType: PaymentType;

  @CreateDateColumn({ name: "created_at" }) // аудит создания записи
  createdAt: Date;
}
