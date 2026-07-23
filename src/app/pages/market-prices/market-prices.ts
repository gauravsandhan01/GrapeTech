import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface MarketRate {
  variety: string;
  marathiVariety: string;
  market: string;
  grade: 'Export Grade' | 'Domestic A-Grade' | 'Domestic B-Grade';
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  change: string; // e.g. "+5" or "-2"
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}

@Component({
  selector: 'app-market-prices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './market-prices.html',
  styleUrl: './market-prices.css',
})
export class MarketPrices {
  searchQuery: string = '';
  selectedGrade: string = 'all';
  tonsInput: number = 2; // for revenue calculation

  marketData: MarketRate[] = [
    {
      variety: 'Thompson Seedless',
      marathiVariety: 'थॉम्पसन सीडलेस',
      market: 'Nashik APMC (नाशिक)',
      grade: 'Export Grade',
      minPrice: 110,
      maxPrice: 165,
      avgPrice: 140,
      change: '+₹8',
      trend: 'up',
      lastUpdated: 'Today, 08:30 AM'
    },
    {
      variety: 'Manik Chaman',
      marathiVariety: 'माणिक चमन',
      market: 'Sangli APMC (सांगली)',
      grade: 'Domestic A-Grade',
      minPrice: 75,
      maxPrice: 105,
      avgPrice: 90,
      change: '+₹5',
      trend: 'up',
      lastUpdated: 'Today, 09:00 AM'
    },
    {
      variety: 'Super Sonaka',
      marathiVariety: 'सुपर सोनाका',
      market: 'Pune APMC (पुणे)',
      grade: 'Domestic A-Grade',
      minPrice: 70,
      maxPrice: 95,
      avgPrice: 85,
      change: '-₹3',
      trend: 'down',
      lastUpdated: 'Today, 07:45 AM'
    },
    {
      variety: 'Sharad Seedless (Black)',
      marathiVariety: 'शरद सीडलेस (काळी)',
      market: 'Solapur APMC (सोलापूर)',
      grade: 'Domestic A-Grade',
      minPrice: 90,
      maxPrice: 135,
      avgPrice: 115,
      change: '+₹12',
      trend: 'up',
      lastUpdated: 'Today, 08:15 AM'
    },
    {
      variety: 'Red Globe',
      marathiVariety: 'रेड ग्लोब',
      market: 'Narayangaon APMC (नारायणगाव)',
      grade: 'Export Grade',
      minPrice: 120,
      maxPrice: 180,
      avgPrice: 155,
      change: '₹0',
      trend: 'stable',
      lastUpdated: 'Yesterday'
    },
    {
      variety: 'Jumbo Seedless (Black)',
      marathiVariety: 'जंबो सीडलेस',
      market: 'Tasgaon / Sangli (तासगाव)',
      grade: 'Export Grade',
      minPrice: 130,
      maxPrice: 195,
      avgPrice: 165,
      change: '+₹10',
      trend: 'up',
      lastUpdated: 'Today, 09:15 AM'
    }
  ];

  get filteredRates(): MarketRate[] {
    return this.marketData.filter(rate => {
      const matchesSearch = rate.variety.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            rate.marathiVariety.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            rate.market.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesGrade = this.selectedGrade === 'all' || rate.grade === this.selectedGrade;
      return matchesSearch && matchesGrade;
    });
  }

  calculateEstimatedRevenue(avgPricePerKg: number): string {
    const totalKg = (this.tonsInput || 0) * 1000;
    const totalAmount = totalKg * avgPricePerKg;
    return totalAmount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  }
}
