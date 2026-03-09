import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
  // Index,
} from "typeorm";
import { Car } from "../cars/cars.entity";

@Entity("car_specs")
export class CarSpec {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "car_id" })
  carId: number;

  @ManyToOne(() => Car, (car) => car.specs, { onDelete: "CASCADE" })
  @JoinColumn({ name: "car_id" })
  car: Car;

  @Column({ name: "spec_name", length: 100 })
  @Index()
  specName: string;

  @Column({ name: "spec_value", type: "text" })
  specValue: string;
}
