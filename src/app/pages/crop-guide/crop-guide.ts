import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Stage {
  id: string;
  name: string;
  marathiName: string;
  dayRange: string;
  icon: string;
  summary: string;
  irrigation: string;
  canopyTips: string[];
  recommendedSprays: string[];
}

@Component({
  selector: 'app-crop-guide',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './crop-guide.html',
  styleUrl: './crop-guide.css',
})
export class CropGuide {
  activeSeason: 'october' | 'april' = 'october';
  selectedStageId: string = 'oct-1';

  octoberStages: Stage[] = [
    {
      id: 'oct-1',
      name: 'Pruning to Sprouting (Bud Break)',
      marathiName: 'छाटणी ते फुटी (१ ते १० दिवस)',
      dayRange: 'Days 1 - 10',
      icon: '🌱',
      summary: 'Triggering uniform bud sprout after fruit pruning and cane selection.',
      irrigation: 'Heavy initial irrigation (5-7 hours drip) to soak root zone.',
      canopyTips: [
        'Apply Hydrogen Cyanamide (Dormex) paste on top 3-4 buds for uniform sprouting.',
        'Clear old leaves and fallen debri from vineyard beds to prevent overwintering fungal spores.'
      ],
      recommendedSprays: [
        'Copper Oxychloride 50 WP (3g/L) after pruning',
        'Ethrel application prior to pruning for leaf shed'
      ]
    },
    {
      id: 'oct-2',
      name: 'Shoot Growth & Cluster Emergence',
      marathiName: 'पोंग्यावस्था ते घडांची निर्मिती (१५ ते २५ दिवस)',
      dayRange: 'Days 15 - 25',
      icon: '🌿',
      summary: 'Rapid shoot elongation and emergence of flower bunches (inflorescence).',
      irrigation: 'Controlled irrigation (2-3 hours/day) based on soil moisture.',
      canopyTips: [
        'Shoot thinning: Remove weak, double, and unfertile shoots early.',
        'Maintain 12-14 healthy shoots per running meter of canopy.'
      ],
      recommendedSprays: [
        'Mancozeb / Propineb for Downy Mildew protection',
        'Sulfur 80 WP (2g/L) for Powdery Mildew prevention',
        'Fiamino / Amino Acid sprays for shoot strength'
      ]
    },
    {
      id: 'oct-3',
      name: 'Flowering & Cap Shedding',
      marathiName: 'फ्लॉवरिंग / फुलधारणा (३५ ते ४५ दिवस)',
      dayRange: 'Days 35 - 45',
      icon: '🌸',
      summary: 'Critical flowering and cap-fall period for fruit set. High sensitivity to humidity.',
      irrigation: 'Reduce water application by 30-40% to avoid flower drop.',
      canopyTips: [
        'Avoid heavy chemical sprays during full bloom (50-80% bloom).',
        'Ensure open canopy ventilation to prevent botrytis and downy mildew.'
      ],
      recommendedSprays: [
        'Gibberellic Acid (GA3) 10-15 ppm for berry elongation dipping',
        'Biological Trichoderma / Bacillus subtilis sprays during bloom'
      ]
    },
    {
      id: 'oct-4',
      name: 'Berry Setting & Thinning',
      marathiName: 'मणी संच व विरळणी (४५ ते ६० दिवस)',
      dayRange: 'Days 45 - 60',
      icon: '🍇',
      summary: 'Set berries grow into 4-6mm size. Manual and GA3 berry thinning phase.',
      irrigation: 'Resume normal drip irrigation and apply Calcium Nitrate + Boron.',
      canopyTips: [
        'Girdling (ट्रंक गर्डलिंग): Perform trunk girdling at 4-5mm berry stage for size uniformity.',
        'Manual berry thinning: Retain 80-100 berries per cluster for table export quality.'
      ],
      recommendedSprays: [
        'GA3 (30-40 ppm) berry elongation dipping',
        'CPPU 1-2 ppm for berry diameter increase',
        'Systemic fungicide (Azoxystrobin / Difenoconazole)'
      ]
    },
    {
      id: 'oct-5',
      name: 'Berry Softening & Sugar Accumulation (Veraison)',
      marathiName: 'पाणी उतरणे व साखर भरणे (८० ते ११० दिवस)',
      dayRange: 'Days 80 - 110',
      icon: '🍯',
      summary: 'Berries soften, Brix sugar increases from 12° to 18° Brix.',
      irrigation: 'Taper irrigation gradually; apply 0-0-50 Potassium Potash via fertigation.',
      canopyTips: [
        'Protect berries from direct harsh sunlight using paper wrapping or canopy cover.',
        'Monitor for mealybug and thrips near harvest.'
      ],
      recommendedSprays: [
        'Potassium Nitrate / SOP for berry shine and sugar',
        'Organic Bio-pesticides with zero pre-harvest interval (PHI)'
      ]
    }
  ];

  aprilStages: Stage[] = [
    {
      id: 'apr-1',
      name: 'Foundation Back Pruning (April)',
      marathiName: 'खरड छाटणी (एप्रिल - मे)',
      dayRange: 'Days 1 - 15',
      icon: '✂️',
      summary: 'Pruning back to 1-2 buds to develop strong new canes for next season.',
      irrigation: 'High water requirement to induce vigorous bud break in summer heat.',
      canopyTips: [
        'Apply FYM compost and single super phosphate in root zone trenches.',
        'Pinch shoot tips at 4-5 leaf stage to encourage sub-cane formation.'
      ],
      recommendedSprays: [
        'Bordeaux Mixture 1% spray post pruning',
        'High Nitrogen fertigation (19-19-19)'
      ]
    },
    {
      id: 'apr-2',
      name: 'Sub-cane Development & Bud Differentiation',
      marathiName: 'सब-केन आणि घड निर्मिती (४५ ते ७५ दिवस)',
      dayRange: 'Days 45 - 75',
      icon: '🌿',
      summary: 'Critical period when fruit primordia (future clusters) differentiate inside buds.',
      irrigation: 'Moderate moisture stress to induce flower bud formation.',
      canopyTips: [
        'Sub-cane pinching at 5-6 leaves stage.',
        'Pinch secondary shoot growths to store carbohydrates in main buds.'
      ],
      recommendedSprays: [
        'Phosphoric acid / 0-52-34 for bud fertility',
        'Chlormequat chloride (Lihocin) growth retardant spray for flower induction'
      ]
    }
  ];

  get currentStages(): Stage[] {
    return this.activeSeason === 'october' ? this.octoberStages : this.aprilStages;
  }

  get selectedStage(): Stage {
    return this.currentStages.find(s => s.id === this.selectedStageId) || this.currentStages[0];
  }

  setSeason(season: 'october' | 'april') {
    this.activeSeason = season;
    this.selectedStageId = this.currentStages[0].id;
  }

  selectStage(id: string) {
    this.selectedStageId = id;
  }
}
