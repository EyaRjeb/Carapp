import React, { useEffect } from 'react';

// 1. Définir l'interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Implémenter la classe Car
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

function App() {
  useEffect(() => {
    const myCar = new Car("Toyota", "Corolla", 2024);
    myCar.start(); 
  }, []);

  return (
    <div>
      <h1>Vérifie la console du navigateur !</h1>
    </div>
  );
}

export default App;
