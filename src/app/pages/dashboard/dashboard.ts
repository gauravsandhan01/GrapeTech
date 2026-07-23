import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  farmerName: string = 'Sachin Patil (सचिन पाटील)';
  farmLocation: string = 'Niphad, Nashik (नाशिक)';
  vineyardAcres: number = 5;
  activeVariety: string = 'Thompson Seedless & Sonaka';

  upcomingTasks = [
    { title: 'GA3 Berry Elongation Spray (४० ppm)', date: 'Tomorrow, 07:00 AM', status: 'Pending', type: 'spray' },
    { title: 'Trunk Girdling (गर्डलिंग)', date: '25 Oct 2026', status: 'Scheduled', type: 'pruning' },
    { title: '13-40-13 Drip Fertigation (12.5 kg)', date: '27 Oct 2026', status: 'Scheduled', type: 'fertilizer' }
  ];
}
