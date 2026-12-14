
// 1. BASE CLASS
class Vehicle {
    protected brand: string;
    protected speed: number = 0;

    constructor(brand: string) {
        this.brand = brand;
    }

    // เพิ่มความเร็ว
 public   accelerate(amount: number): void {
        this.speed += amount;
    }

    // คืนค่าความเร็ว
   public getSpeed(): number {
        return this.speed;
    }
}

class ElectricCar extends Vehicle {
    private battery: number = 100;

    constructor(brand: string) {
        super(brand);
    }

    override accelerate(amount: number): void {
        if (this.battery > 0) {
            this.speed += amount;
            this.battery -= 10;

            if (this.battery < 0) {
                this.battery = 0;
            }

            console.log("Battery:", this.battery + "%");
        } else {
            console.log("แบตเตอรี่หมด ไม่สามารถเร่งได้");
        }
    }

    // ชาร์จแบตเตอรี่
    charge(): void {
        this.battery = 100;
        console.log("ชาร์จแบตเตอรี่เต็ม 100%");
    }

    // แสดงข้อมูลรถ
    display(): void {
        console.log("Brand:", this.brand);
        console.log("Speed:", this.getSpeed());
        console.log("Battery:", this.battery + "%");
    }
}

const car = new ElectricCar("Tesla");

console.log("=== เริ่มต้น ===");
car.display();

console.log("\n=== เร่งความเร็ว ===");
car.accelerate(50);
car.display();

console.log("\n=== เร่งความเร็วอีกครั้ง ===");
car.accelerate(80);
car.display();

console.log("\n=== ชาร์จแบตเตอรี่ ===");
car.charge();
car.display();
