import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  TripFeedbackService
} from '../../services/trip-feedback.service';

import {
  DriverStatistics
} from '../../models/trip-feedback.model';;


import { Subscription } from 'rxjs';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-dashboard.component.html',
  styleUrl: './driver-dashboard.component.css'
})

export class DriverDashboardComponent implements OnInit {

  
 drivers: DriverStatistics[] = [];

  selectedFilter: string = 'all';

  expandedDriverId: string | null = null;

   private driverSubscription?: Subscription;

   constructor(private feedbackService : TripFeedbackService){

   }

   get totalRatingCount(): number {

      return this.drivers.reduce(
            (total, driver) => total + driver.ratingCount,
             0
        );

    }

   ngOnInit(): void {
     
    this.driverSubscription= this.feedbackService.driverStats$.subscribe((driverStats)=>{

      this.drivers = driverStats

    });

    
   }




   get filteredDrivers(): DriverStatistics[]{

    if(this.selectedFilter==='below'){

      return this.drivers.filter((driver)=>{
        return driver.averageRating !==null &&
        driver.averageRating <3.5
      })
    }

    return this.drivers;

    }


     toggleDriverDetails(driverId: string): void {

    if (this.expandedDriverId === driverId) {

      this.expandedDriverId = null;

    } else {

      this.expandedDriverId = driverId;

    }

  }



  isLowRated(driver: DriverStatistics): boolean {

    return (
      driver.averageRating !== null &&
      driver.averageRating < 3.5
    );

  }

   formatRating(rating: number | null): string {

    if (rating === null) {

      return '—';

    }

    return rating.toFixed(2);

  }

   ngOnDestroy(): void {

    if (this.driverSubscription) {

      this.driverSubscription.unsubscribe();

    }

  }




}
