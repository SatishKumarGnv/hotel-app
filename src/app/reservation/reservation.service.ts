import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservations: Reservation[] = [];
  
  constructor() 
  {
      let storedReservations = localStorage.getItem('reservations');
       storedReservations ? this.reservations = JSON.parse(storedReservations) :
        this.reservations = []; 
   }

  getReservations(): Reservation[]{
    return this.reservations;
  }

  getReservationById(id: string): Reservation | undefined {
    return this.reservations.find(reservation => reservation.id === id);
  }

  addReservation(reservation: Reservation): void {
    reservation.id = Date.now().toString(); // Generate a unique ID based on the current timestamp
    this.reservations.push(reservation);
    console.log('Reservation added:', reservation);
    localStorage.setItem('reservations', JSON.stringify(this.reservations));
  }

  deleteReservation(id: string): void {
    const index = this.reservations.findIndex(res => res.id !== id);
      this.reservations.splice(index, 1);
          localStorage.setItem('reservations', JSON.stringify(this.reservations));
  }

  updateReservation(id: string, updatedReservation: Reservation): void {
    const index = this.reservations.findIndex(res => res.id === id);
      this.reservations[index] = updatedReservation;
          localStorage.setItem('reservations', JSON.stringify(this.reservations));
  }
}
