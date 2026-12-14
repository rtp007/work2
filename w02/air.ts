class Airconditioner{
private _temperature: number = 25
private _isOn = false

public turnOn():void{
    this._isOn =true;
    console.log("เปิดเครืองปรับอากาศเรียบร้อยแล้ว")

    
}
public turnOff(): void{
    this._isOn = false;
    console.log("ปิดเครืองปรับอากาศเรียบร้อยแล้ว")

}
    public setTemperature (temp: number){
        this._temperature =temp;

    }
    get status(): string{
        if(this._isOn)
        return`เปิดอยู่ ${this._temperature} C`;
    else
        return "ปิดอยู่";

}
}   

const air1 = new Airconditioner();
air1.turnOn();
console.log(air1.status);
air1.setTemperature(20);
console.log(air1.status);