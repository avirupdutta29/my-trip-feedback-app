import { Component, OnInit, OnDestroy  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { TripFeedbackService } from '../../services/trip-feedback.service';

import {
  
  Feedback,
  Trip
} from '../../models/trip-feedback.model';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback-form.component.html',
  styleUrl: './feedback-form.component.css'
})
export class FeedbackFormComponent  implements OnInit ,OnDestroy {
 
   trips: Trip[] = [];
   
     submissions: Feedback[]=[];
   
     selectedTripId: string = '';
     selectedRating: number = 0;
     hoverRating: number = 0;
     onTime: boolean = true;
     comment: string = '';
   
     successMessage: string = '';
     errorMessage: string = '';

     private submissionsSubscription?: Subscription
   
     stars: number[] = [1, 2, 3, 4, 5];
   
     constructor(
       private feedbackService: TripFeedbackService,
  
     ) { }
   
     ngOnInit(): void {
       
       this.trips = this.feedbackService.trips;
   
       this.submissionsSubscription = this.feedbackService.submissions$.subscribe((submissions)=>{
   
         this.submissions = submissions
   
       })
   
     }
   
       isTripRated(tripId:string): boolean{
   
         return this.submissions.some(
           feedback=>feedback.tripId === tripId
         )
         
       }
   
        onStarHover(rating: number): void {
   
           this.hoverRating = rating;
   
        }
   
        onStarLeave(): void {
   
           this.hoverRating = 0;
   
       }
   
       selectRating(rating: number): void {
   
       this.selectedRating = rating;
   
     }
   
     handleStarKeydown(event:KeyboardEvent, rating:number): void{
   
       if(event.key==='ArrowRight' || event.key==='ArrowUp'){
   
         event.preventDefault();
   
         this.selectedRating = Math.min(5, rating+1);
   
       }
       else if(event.key==='ArrowLeft' || event.key==='ArrowDown'){
   
         event.preventDefault();
   
         this.selectedRating = Math.max(1, rating-1)
       }
   
     }
   
     get characterCount(): number {
   
       return this.comment.length;
   
     }
   
      get isFormValid(): boolean {
   
       return (
         this.selectedTripId !== '' &&
         this.selectedRating >= 1 &&
         this.selectedRating <= 5 &&
         !this.isTripRated(this.selectedTripId) &&
         this.characterCount <= 200
       );
   
     }
   
      submitFeedback(): void {
   
       this.successMessage = '';
   
       this.errorMessage = '';
   
   
   
       if (!this.selectedTripId) {
   
         this.errorMessage = 'Please select a trip.';
   
         return;
   
       }
   
   
       if (this.selectedRating === 0) {
   
         this.errorMessage = 'Please select a star rating.';
   
         return;
   
       }
   
   
      
   
       if (this.isTripRated(this.selectedTripId)) {
   
         this.errorMessage =
           'Feedback has already been submitted for this trip.';
   
         return;
   
       }
   
   
       if (this.characterCount > 200) {
   
         this.errorMessage =
           'Comments cannot exceed 200 characters.';
   
         return;
   
       }
   
       const feedback: Feedback = {
   
         tripId: this.selectedTripId,
   
         rating: this.selectedRating,
   
         onTime: this.onTime,
   
         comment: this.comment.trim()
   
       };
   
   
       const submitted =
         this.feedbackService.addFeedback(feedback);
   
   
       if (!submitted) {
   
         this.errorMessage =
           'Unable to submit feedback. Please check your entry.';
   
         return;
   
       }
   
   
       this.successMessage =
         'Feedback submitted successfully!';
   
   
       this.resetForm();
   
     }
   
   
     resetForm(): void {
   
       this.selectedTripId = '';
   
       this.selectedRating = 0;
   
       this.hoverRating = 0;
   
       this.onTime = true;
   
       this.comment = '';
   
     }

     ngOnDestroy(): void {

  if (this.submissionsSubscription) {

    this.submissionsSubscription.unsubscribe();

  }

}

}
