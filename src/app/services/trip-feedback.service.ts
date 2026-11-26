import { Injectable } from '@angular/core';
import { BehaviorSubject, from, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import {
  Trip,
  Feedback,
  DriverStatistics
} from '../models/trip-feedback.model';


@Injectable({
  providedIn: 'root'
})
export class TripFeedbackService {

  constructor() { }

  readonly trips: Trip[] = [
    {
      tripId: 'TRIP-2041',
      driverId: 'DRV-88',
      driverName: 'Ramesh K'
    },
    {
      tripId: 'TRIP-2042',
      driverId: 'DRV-88',
      driverName: 'Ramesh K'
    },
    {
      tripId: 'TRIP-2043',
      driverId: 'DRV-12',
      driverName: 'Suresh P'
    }
  ];

  private submissionsSubject = new BehaviorSubject<Feedback[]>([]);

  submissions$ = this.submissionsSubject.asObservable();

  driverStats$: Observable<DriverStatistics[]>= this.submissions$.pipe(
    map((submissions)=>{

      const drivers = this.trips.reduce((result: any,trip)=>{

        if(!result[trip.driverId]){

          result[trip.driverId]={
            driverId : trip.driverId,
            driverName: trip.driverName,
            tripCount: 0,
            ratingCount: 0,
            averageRating: null,
            feedback: []

          };

        }

        result[trip.driverId].tripCount++

        return result

        },

        {} as Record<string, DriverStatistics>

      );

      submissions.forEach((feedback)=>{

        const trip =  this.trips.find(
          item => item.tripId === feedback.tripId
        )

        if(trip && drivers[trip.driverId]){

          drivers[trip.driverId].feedback.push(feedback)

        }

      });

      Object.values(drivers).forEach((driver: any)=>{

        const ratings = driver.feedback.map(
          (          feedback: { rating: any; }) => feedback.rating
        );

        driver.ratingCount = ratings.length

        driver.averageRating = ratings.length>0?ratings.reduce(
          (total:any,rating:any)=>{
            return total+rating
          },0
        )/ratings.length:null
    })

    return Object.values(drivers);

    })


  );

  isTripRated(tripId: string):any{

    return this.submissionsSubject.value.some(
      feedback=>feedback.tripId===tripId
    );

  }

   addFeedback(feedback: Feedback): boolean {

    if (this.isTripRated(feedback.tripId)) {
      return false;
    }

    const validTrip = this.trips.some(
      trip => trip.tripId === feedback.tripId
    );

    if (!validTrip) {
      return false;
    }


    if (
      !Number.isInteger(feedback.rating) ||
      feedback.rating < 1 ||
      feedback.rating > 5
    ) {
      return false;
    }

    if ((feedback.comment || '').length > 200) {
      return false;
    }

    const updatedSubmissions = [
      ...this.submissionsSubject.value,
      {
        ...feedback,
        comment: feedback.comment || ''
      }
    ];


    this.submissionsSubject.next(
      updatedSubmissions
    );

    return true;
  }






}
