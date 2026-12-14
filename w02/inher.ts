
class Alert {
    protected creAt: string;

    constructor(protected title: string, protected massage: string) {
        this.creAt = new Date().toLocaleDateString();
    }

    protected getHeader(): string {
        return `[${this.creAt}] - ${this.title}`;
    }

    public show() {
        console.log(`${this.getHeader()}: ${this.massage}`);
    }
}

class SuccessAlert extends Alert {
    public override show() {
        console.log(`[Success] -> ${this.getHeader()}: ${this.massage}`);
    }
}

class ErorAlert extends Alert {
    private errorCode: number;

    constructor(title: string, massage: string, errorCode: number) {
        super(title, massage);
        this.errorCode = errorCode;
    }

    public override show() {
        console.log(`[Error] -> ${this.errorCode}: ${this.getHeader()}: ${this.massage}`);
    }
}

const alert1 = new Alert(
    "แจ้งเตือนเปลี่ยน Password",
    "ผู้ใช้กรุณาเปลี่ยนรหัสผ่านทุกเดือน"
);
alert1.show();

const alert2 = new SuccessAlert(
    "Save complete",
    "บันทึกข้อมูลในฐานข้อมูลเรียบร้อยแล้ว"
);
alert2.show();

const alert3 = new ErorAlert(
    "Server Error",
    "เชื่อมต่อฐานข้อมูลล้มเหลว",
    501
);
alert3.show();
