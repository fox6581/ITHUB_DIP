import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  // Index,
} from "typeorm";
import { Car } from "../cars/cars.entity";

@Entity("car_images")
export class CarImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "car_id" })
  carId: number;

  @ManyToOne(() => Car, (car) => car.images, { onDelete: "CASCADE" })
  @JoinColumn({ name: "car_id" })
  car: Car;

  @Column({ name: "image_url", length: 500 })
  // @Index()
  imageUrl: string;

  @Column({ name: "is_main", default: false })
  isMain: boolean;
}
