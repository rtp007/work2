interface IPaymentGateway{
    pay(amount: number): boolean;

}

class  PromtPay implements IPaymentGateway{
    pay(amount: number): boolean {
        this.genQR(amount);
        this.verifywibank();
        console.log(`ชำระเงินผ่าน promtPay ยอดเงินเ ${amount}บาท`);
        return true;
    }
    private genQR(amount: number){
        console.log(`สร้างQR code เพื่อชำระเงิน ${amount } บาท`);
    }
    private verifywibank(){
        console.log("ตรวจสอบการชำระเงินผ่านธนาคาร");
    }
}

class CreditCard implements IPaymentGateway{
    constructor(private cardNo: string){};
    public pay(amount: number): boolean {
    this.validateCard();
    console.log(`ชำระเงินผ่านบัตรเครดิต ${this.cardNo} จำนวนเงิน ${amount} บาท`);
    return true;}
    private validateCard(){
        console.log(`ตรวจสอบวงเงินบัตรเครดิต ${this.cardNo}`);
    }
}

const pay1 = new PromtPay ();
pay1.pay(420);
const pay2 = new CreditCard("8481558485555")
pay2.pay(1200)