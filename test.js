class People{
    constructor(name,town){
        this.name = name
        this.town = town 
        this.xp =100
        this.hilks = 20
    }

    health(){ //Исцеление персонажа
        this.xp = this.xp+this.hilks
        console.log("Персонаж исцелен")
    }

    proverka(){
        if (this.xp <=0) {
            console.log("Персонаж погиб")
        } else {
            console.log("Персонаж еще жив")
        }
    }
}

class Zhitel extends People{ //Житель
    constructor(name,town,xp, hilks){
        super(name, xp, town, hilks) 
    }
}

class Voin extends People{ //Воин
    constructor(name,town,xp, hilks){
        super(name, xp, town, hilks) 

    }

    damage_voin () {  //Удар воина 1 по воину 2
        this.xp = this.xp - 20
        console.log("Удар был нанесен")
    } 

}

class Doctor extends People{ //Доктор

    constructor(name,town,xp){
        super(name, xp, town) 

    }

}

let v1 = new Voin("Боб","Анара")
console.log(v1)

let v2 = new Voin("Тод", "Суманара")

v1.damage_voin() //удар по воину 1
v1.damage_voin()
v1.damage_voin()
v1.damage_voin()
v1.health()
v1.damage_voin()
v1.damage_voin()

v1.health()
v2.damage_voin() //удар по воину 2
console.log(v1) 
console.log(v2)

v1.proverka()


