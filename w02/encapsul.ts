class  BankAccount {
    // property
    public readonly accountName: string;
    private _balance: number;

    constructor(a: string, b:number){
        this.accountName = a;
        this._balance = b;
    }
    get balance():number{
    return this._balance;
    }
    public showBal(){
        console.log(`ชื่อบัญชี ${this.accountName} ยอดเงิน ${this.balance}`);

    }
    public deposit(amount:number){
        if(amount <=0 ){
            console.log("ไม่สามารถฝากเงินยอดที่น้อยกว่า  0 บาท");
            return;
        }
        this._balance += amount;
        console.log(`ฝากเงิน ${amount} บาท`);
        this.showBal();
        
    }
    public withdraw(amount:number){
        if(amount >= this._balance ){
            console.log("ยอดเงินในบัญชีไม่เพียงพอ ไม่สามารถทำรายการได้");
            return;
}
        this._balance -= amount;
        console.log(`ถอนเงิน ${amount} บาท`);
        this.showBal();
      
    }
}

const acc1 = new BankAccount ("rattaphum", 4500);
acc1.showBal();
acc1.deposit(1000);
acc1.withdraw(9000)
const acc2 = new BankAccount ("thinbangbun", 12000);
acc2.showBal();
acc2.deposit(-20000)