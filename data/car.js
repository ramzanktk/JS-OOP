class Car {
    #model;
    #brand;
    speed = 0;
    isTrunkOpen;
    constructor (carDetails){
        this.#model = carDetails.model;
        this.#brand = carDetails.brand;
        this.isTrunkOpen = carDetails.isTrunkOpen;
    }
    displayInfo() {
        console.log(` Brand: ${this.#brand} , Model: ${this.#model},
             Speed: ${this.speed} km/h, isTrunkOpen: ${this.isTrunkOpen}`);
    }
    go() {
        if ((this.speed <= 200 && this.speed >= 0) && this.isTrunkOpen !== true) 
        this.speed = this.speed + 5;
    }
    brake() {
         if ( this.speed >= 5)
        this.speed = this.speed - 5;
    }
    openTrunk() {
        if(this.speed !== 0){
            return;
        }
            return this.isTrunkOpen = true;
         }
        
        
    closeTrunk() {
        return this.isTrunkOpen = false;
    }
};

const car = new Car({
    model: 'Corolla',
    brand: 'Toyota',
    isTrunkOpen: false
});
const car2 = new Car({
    model: 'Model 3',
    brand: 'Tesla',
    isTrunkOpen: true
});

class RaceCar extends Car {
    acceleration;
    constructor (carDetails) {
        super(carDetails);
        
        this.acceleration = carDetails.acceleration;
    }
    go() {
         if (this.speed <= 300 && this.speed >= 0) 
        this.speed = this.speed + this.acceleration;
    }
    openTrunk() {
        return '';
    }
    closeTrunk () {
        return '';
    }
     displayInfo() {
        console.log(` Brand: ${this.brand} , Model: ${this.model},
             Speed: ${this.speed} km/h`) };
    
}

car.openTrunk()
car.closeTrunk()
car.go()
car.openTrunk()
car.displayInfo()


car2.closeTrunk()
car2.go()
car2.openTrunk()


car2.displayInfo()


//RaceCar objects
const raceCar = new RaceCar({
    brand: 'McLaren',
    model: 'F1',
    acceleration: 20
});
raceCar.go();
raceCar.displayInfo();