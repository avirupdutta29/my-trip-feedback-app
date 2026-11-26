import { Component } from '@angular/core';
import { FeedbackFormComponent } from './components/feedback-form/feedback-form.component';
import { DriverDashboardComponent } from './components/driver-dashboard/driver-dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FeedbackFormComponent,
  DriverDashboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-trip-feedback-app';
}
