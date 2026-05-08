import { Component } from '@angular/core';

@Component({
  selector: 'app-fertilizer-planner',
  imports: [],
  templateUrl: './fertilizer-planner.html',
  styleUrl: './fertilizer-planner.css',
})
export class FertilizerPlanner {
  selectedStage: string = 'planting';

  selectStage(stage: string) {
    this.selectedStage = stage;
    console.log("Selected Stage:", stage);
  }
}


