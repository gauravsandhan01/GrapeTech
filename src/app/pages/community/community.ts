import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-community',
  imports: [CommonModule, FormsModule],
  templateUrl: './community.html',
  styleUrl: './community.css',
})
export class Community {
  newQuestion: string = "";
  questions: string[] = [];

  addQuestion() {
    if (this.newQuestion.trim() !== "") {
      this.questions.unshift(this.newQuestion);
      this.newQuestion = "";
    }
  }


}
