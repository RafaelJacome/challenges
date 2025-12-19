import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-vehicles',
  imports: [],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.scss',
})

export default class Vehicles implements OnInit {
  vehicles: vehicle[] = [];
  
  ngOnInit(): void {
    
    this.vehicles = [
      new Plane('Plane 1', 20),
      new Plane('Plane 2', 30),
      new Boat('Boat 1', 40),
      new Boat('Boat 2', 50),
      new Car("Car 1", 200),
      new Car("Car 2", 4),
    ]
    
    this.vehicles.forEach( vehicle => {
      vehicle.accelerate();
      vehicle.accelerate();
    
      for(let i= 0; i<10; i++) {
        vehicle.decelerate();
      }
    });
    
    this.vehicles.forEach(vehicle => {
        console.log(`Vehicle with name ${ vehicle.name } has a speed of ${ vehicle.currenSpeed } km/h`)
    });

  }
}

class vehicle {
  public name = "";
  public currenSpeed = 0;

  private readonly minSpeed = 0;
  private readonly maxSpeed = 200;

  private validateSpead(speed:number) {
    return Math.min(this.maxSpeed, Math.max(this.minSpeed, speed));
  }
  

  public accelerate() {
    this.currenSpeed = this.validateSpead(this.currenSpeed + 1);
  }

  public decelerate() {
    this.currenSpeed = this.validateSpead(this.currenSpeed - 1);
  }

  constructor( name:string, speed:number) {
    this.name = name;
    this.currenSpeed = this.validateSpead(speed);
  }

}

class Plane extends vehicle {}
class Boat extends vehicle {}
class Car extends vehicle {}