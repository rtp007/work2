
export interface IShippingProvider {
    name: string;
    calculateFee(weightKg: number): number;
}

export class ThailandPost implements IShippingProvider {
    name = "ไปรษณีย์ไทย (EMS)";

    calculateFee(weightKg: number): number {
        return 40 + weightKg * 15;
    }
}

export class FlashExpress implements IShippingProvider {
    name = "Flash Express";

    calculateFee(weightKg: number): number {
        return 25 + weightKg * 12;
    }
}

export class GrabExpress implements IShippingProvider {
    name = "Grab Express (ส่งด่วน)";

    calculateFee(weightKg: number): number {
        return 80 + weightKg * 20;
    }
}

function showAllShippingFee(
    providers: IShippingProvider[],
    weight: number
): void {
    console.log(
        `เปรียบเทียบค่าจัดส่งสำหรับพัสดุน้ำหนัก ${weight} กิโลกรัม:`
    );

    for (const p of providers) {
        console.log(`- ${p.name}: ${p.calculateFee(weight)} บาท`);
    }
}

const shippingOptions: IShippingProvider[] = [
    new ThailandPost(),
    new FlashExpress(),
    new GrabExpress()
];

showAllShippingFee(shippingOptions, 3);
