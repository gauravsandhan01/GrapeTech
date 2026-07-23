import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ForumPost {
  id: number;
  author: string;
  location: string;
  category: 'diseases' | 'fertilizers' | 'market' | 'pruning';
  question: string;
  details: string;
  upvotes: number;
  hasUpvoted?: boolean;
  timeAgo: string;
  answers: {
    author: string;
    isExpert: boolean;
    text: string;
    timeAgo: string;
  }[];
}

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './community.html',
  styleUrl: './community.css',
})
export class Community {
  newAuthor: string = '';
  newLocation: string = 'Nashik';
  newCategory: 'diseases' | 'fertilizers' | 'market' | 'pruning' = 'diseases';
  newQuestion: string = '';
  newDetails: string = '';

  selectedFilter: string = 'all';

  posts: ForumPost[] = [
    {
      id: 1,
      author: 'Sachin Patil (सचिन पाटील)',
      location: 'Niphad, Nashik',
      category: 'diseases',
      question: 'ऑक्टोबर छाटणीनंतर पानांवर केवडा (Downy Mildew) रोगाचा प्रादुर्भाव झाला आहे, कोणती फवारणी घ्यावी?',
      details: 'बागेत ४०% पानांवर पिवळसर तेलकट ठिपके दिसत आहेत. वाऱ्याचा वेग जास्त आहे.',
      upvotes: 24,
      timeAgo: '2 hours ago',
      answers: [
        {
          author: 'Dr. Rahul Shinde (Grape Agronomist)',
          isExpert: true,
          text: 'नाशिक भागात सध्या ६५% पेक्षा जास्त आर्द्रता आहे. त्वरित Profiler (2.5g/L) किंवा Dimethomorph + Mancozeb (2g/L) ची फवारणी घ्या. फवारणीनंतर २ दिवस सिंचन कमी करा.',
          timeAgo: '1 hour ago'
        }
      ]
    },
    {
      id: 2,
      author: 'Ramesh More (रमेश मोरे)',
      location: 'Tasgaon, Sangli',
      category: 'market',
      question: 'माणिक चमन वाणाचा यंदाचा तासगाव मार्केटमधील सरासरी दर काय राहील?',
      details: 'माझ्या बागेतील द्राक्ष मणी आकार १६mm+ झाला आहे आणि Brix १८° आहे.',
      upvotes: 18,
      timeAgo: '5 hours ago',
      answers: [
        {
          author: 'Nitin Jadav (Grape Exporter)',
          isExpert: true,
          text: 'जर मणी आकार १६mm+ व शुगर १८° Brix असेल तर तासगाव व नाशिक मार्केटमध्ये ₹१०५ ते ₹१३५/kg दर मिळत आहे. एक्सपोर्ट ग्रेडसाठी वेगळा प्रीमियम मिळेल.',
          timeAgo: '3 hours ago'
        }
      ]
    },
    {
      id: 3,
      author: 'Ganesh Deshmukh',
      location: 'Narayangaon, Pune',
      category: 'fertilizers',
      question: 'मणी फुगवणीच्या टप्प्यात 0-52-34 आणि कॅल्शियम नायट्रेट एकत्र स्प्रे करू शकतो का?',
      details: 'फुगवण ५mm आकारावर आहे.',
      upvotes: 12,
      timeAgo: '1 day ago',
      answers: [
        {
          author: 'Agri Expert Vijay',
          isExpert: true,
          text: 'नाही! 0-52-34 (Phosphorus) आणि Calcium Nitrate एकत्र मिसळल्यास तळाशी पांढरा साका जमा होतो. या दोन फवारण्यांमध्ये किमान ३ दिवसांचे अंतर ठेवा.',
          timeAgo: '18 hours ago'
        }
      ]
    }
  ];

  get filteredPosts(): ForumPost[] {
    if (this.selectedFilter === 'all') return this.posts;
    return this.posts.filter(p => p.category === this.selectedFilter);
  }

  toggleUpvote(post: ForumPost) {
    if (post.hasUpvoted) {
      post.upvotes--;
      post.hasUpvoted = false;
    } else {
      post.upvotes++;
      post.hasUpvoted = true;
    }
  }

  submitQuestion() {
    if (!this.newQuestion || !this.newAuthor) return;

    const newPost: ForumPost = {
      id: Date.now(),
      author: this.newAuthor,
      location: this.newLocation || 'Maharashtra',
      category: this.newCategory,
      question: this.newQuestion,
      details: this.newDetails,
      upvotes: 1,
      hasUpvoted: true,
      timeAgo: 'Just now',
      answers: []
    };

    this.posts.unshift(newPost);

    // Reset Form
    this.newQuestion = '';
    this.newDetails = '';
  }
}
