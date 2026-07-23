import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Product {
  name: string;
  category: 'fertilizer' | 'spray' | 'bio';
  baseDosagePerAcre: string;
  dosageMultiplier: number; // multiplier per acre in kg or liters
  unit: string;
  timing: string;
  instructions: string;
}

interface FertilizerStage {
  id: string;
  name: string;
  marathiName: string;
  icon: string;
  duration: string;
  dayRange?: string;
  description: string;
  products: Product[];
}

@Component({
  selector: 'app-fertilizer-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fertilizer-planner.html',
  styleUrl: './fertilizer-planner.css',
})
export class FertilizerPlanner {
  acres: number = 2; // Default 2 Acres
  selectedStageId: string = 'vegetative';

  stages: FertilizerStage[] = [
    {
      id: 'planting',
      name: 'Planting / Soil Setup',
      marathiName: 'लागवड व माती तयारी (Planting)',
      icon: '🌱',
      duration: '0-4 Weeks',
      description: 'Initial root establishment for new saplings and vineyard bed preparation.',
      products: [
        {
          name: 'Well-rotted FYM (शेणखत)',
          category: 'bio',
          baseDosagePerAcre: '10-15 Tons',
          dosageMultiplier: 10,
          unit: 'Tons',
          timing: 'Once before planting',
          instructions: 'Mix thoroughly with soil in pit trenches.'
        },
        {
          name: 'Single Super Phosphate (SSP 16% P)',
          category: 'fertilizer',
          baseDosagePerAcre: '200 kg',
          dosageMultiplier: 100,
          unit: 'kg',
          timing: 'At planting pit base',
          instructions: 'Enhances early root branching and soil structure.'
        },
        {
          name: 'Trichoderma Harzianum (Root bio-fungicide)',
          category: 'bio',
          baseDosagePerAcre: '2.5 kg',
          dosageMultiplier: 1.25,
          unit: 'kg',
          timing: 'Soil drenching at planting',
          instructions: 'Prevents fusarium and pythium root rot.'
        }
      ]
    },
    {
      id: 'vegetative',
      name: 'Vegetative Growth Stage',
      marathiName: 'शाकीय वाढ (१५ ते ४० दिवस)',
      icon: '🌿',
      duration: 'Days 15 - 40',
      description: 'Rapid leaf canopy, shoot vigor, and stem thickness development.',
      products: [
        {
          name: '19-19-19 NPK Water Soluble',
          category: 'fertilizer',
          baseDosagePerAcre: '5 kg / drip run',
          dosageMultiplier: 2.5,
          unit: 'kg per application',
          timing: 'Twice weekly via drip',
          instructions: 'Promotes active green leaf shoot growth.'
        },
        {
          name: 'Magnesium Sulphate + Zinc EDTA',
          category: 'spray',
          baseDosagePerAcre: '1 kg + 250g',
          dosageMultiplier: 0.5,
          unit: 'kg',
          timing: 'Foliar spray at 20th day',
          instructions: 'Prevents leaf yellowing (chlorosis) and enhances photosynthesis.'
        },
        {
          name: 'Humic Acid 98%',
          category: 'bio',
          baseDosagePerAcre: '1 kg',
          dosageMultiplier: 0.5,
          unit: 'kg',
          timing: 'Soil drenching',
          instructions: 'Stimulates feeder root expansion.'
        }
      ]
    },
    {
      id: 'flowering',
      name: 'Flowering & Bud Differentiation',
      marathiName: 'फूलधारणा व पोंगा अवस्था (४० ते ६५ दिवस)',
      dayRange: 'Days 40 - 65',
      icon: '🌸',
      duration: 'Days 40 - 65',
      description: 'Flower cluster emergence and fertility establishment.',
      products: [
        {
          name: '12-61-00 (Mono Ammonium Phosphate)',
          category: 'fertilizer',
          baseDosagePerAcre: '6 kg / application',
          dosageMultiplier: 3,
          unit: 'kg',
          timing: 'Drip fertigation every 3 days',
          instructions: 'High phosphorus for uniform flower bunch formation.'
        },
        {
          name: 'Chelated Boron 20%',
          category: 'spray',
          baseDosagePerAcre: '250g per 200L water',
          dosageMultiplier: 0.25,
          unit: 'kg',
          timing: 'Pre-bloom spray',
          instructions: 'Essential for pollen germination and reducing flower drop.'
        }
      ]
    },
    {
      id: 'fruit',
      name: 'Berry Development & Elongation',
      marathiName: 'मणी विकास व वाढ (६५ ते ९५ दिवस)',
      icon: '🍇',
      duration: 'Days 65 - 95',
      description: 'Berry cell division, elongation, and girdling enlargement stage.',
      products: [
        {
          name: '13-40-13 Soluble Fertilizer',
          category: 'fertilizer',
          baseDosagePerAcre: '5 kg / application',
          dosageMultiplier: 2.5,
          unit: 'kg',
          timing: 'Twice weekly',
          instructions: 'Boosts berry size and cluster strength.'
        },
        {
          name: 'Calcium Nitrate + Boron',
          category: 'fertilizer',
          baseDosagePerAcre: '10 kg / acre',
          dosageMultiplier: 5,
          unit: 'kg',
          timing: 'At 8mm berry stage',
          instructions: 'Prevents berry cracking and improves cell wall firmness.'
        }
      ]
    },
    {
      id: 'ripening',
      name: 'Berry Ripening & Sugar Accumulation',
      marathiName: 'पाणी उतरणे व फळ पिकणे (९५ ते १२५ दिवस)',
      icon: '🍯',
      duration: 'Days 95 - 125',
      description: 'Veraison phase, Brix sugar improvement, berry color and harvest readiness.',
      products: [
        {
          name: '0-0-50 Sulphate of Potash (SOP)',
          category: 'fertilizer',
          baseDosagePerAcre: '8 kg / application',
          dosageMultiplier: 4,
          unit: 'kg',
          timing: 'Drip application until 10 days before harvest',
          instructions: 'Maximizes fruit sugar (Brix 18°+) and export skin luster.'
        },
        {
          name: 'Potassium Schoenite / Liquid Potash',
          category: 'spray',
          baseDosagePerAcre: '1.5 Liter',
          dosageMultiplier: 0.75,
          unit: 'Liters',
          timing: 'Foliar spray at 14° Brix',
          instructions: 'Improves shelf life and transport strength.'
        }
      ]
    }
  ];

  get activeStage(): FertilizerStage {
    return this.stages.find(s => s.id === this.selectedStageId) || this.stages[1];
  }

  selectStage(id: string) {
    this.selectedStageId = id;
  }

  calculateTotalDosage(product: Product): string {
    const calculated = (product.dosageMultiplier * (this.acres || 1)).toFixed(1);
    return `${calculated} ${product.unit}`;
  }
}
