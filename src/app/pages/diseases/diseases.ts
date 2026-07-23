import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Disease {
  id: string;
  name: string;
  marathiName: string;
  scientificName: string;
  category: 'fungal' | 'pest' | 'bacterial';
  riskLevel: 'high' | 'medium' | 'low';
  imageUrl: string;
  shortDescEn: string;
  shortDescMr: string;
  symptomsEn: string[];
  symptomsMr: string[];
  affectedParts: ('leaves' | 'berries' | 'canes')[];
  chemicalTreatmentEn: string;
  chemicalTreatmentMr: string;
  organicTreatmentEn: string;
  organicTreatmentMr: string;
  preventionTipsEn: string[];
  preventionTipsMr: string[];
  wikiUrl: string;
}

@Component({
  selector: 'app-diseases',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './diseases.html',
  styleUrl: './diseases.css',
})
export class Diseases {
  searchTerm: string = '';
  selectedCategory: string = 'all';
  selectedPart: string = 'all';

  // Modal Detail State
  selectedDisease: Disease | null = null;

  diseases: Disease[] = [
    {
      id: 'powdery-mildew',
      name: 'Powdery Mildew',
      marathiName: 'भुरी रोग (Powdery Mildew)',
      scientificName: 'Erysiphe necator / Uncinula necator',
      category: 'fungal',
      riskLevel: 'high',
      imageUrl: 'diseases/powdery_mildew.png',
      shortDescEn: 'White powdery fungal coating on leaf surface and grape berries.',
      shortDescMr: 'पानांवर आणि मण्यांवर पांढऱ्या राखसारखी बुरशीची वाढ होते.',
      symptomsEn: [
        'White powdery patches on upper and lower leaf surfaces',
        'Ash-gray dusty layer on developing grape clusters',
        'Berry skin hardening, cracking, and seed exposure',
        'Stunted shoot growth with dark web-like lesions'
      ],
      symptomsMr: [
        'पानांच्या वरच्या व खालच्या बाजूवर पांढऱ्या राखसारखा थर जमा होतो',
        'द्राक्षाच्या मण्यांवर राखी रंगाचे पांढरट डाग पडतात',
        'मण्यांची साल कडक होऊन मणी तडकतात (cracking) व बिया बाहेर दिसतात',
        'नवीन फुटवे बारीक राहतात व काडीवर काळे जाळ्यासारखे चट्टे पडतात'
      ],
      affectedParts: ['leaves', 'berries', 'canes'],
      chemicalTreatmentEn: 'Sulfur 80 WDG (2g/L) OR Hexaconazole 5% EC (1 ml/L) OR Penconazole 10% EC (0.5 ml/L) per 200L barrel water.',
      chemicalTreatmentMr: '२०० लिटर पाण्याच्या बॅरलसाठी: सल्फर ८० डब्लूडीजी (४०० ग्रॅम) किंवा हेक्झाकोनॅझोल ५% ईसी (२०० मिली) किंवा पेनकोनॅझोल १०% ईसी (१०० मिली) फवारणी करा.',
      organicTreatmentEn: 'Spray Potassium Bicarbonate (5g/L) OR Trichoderma harzianum bio-fungicide (5g/L).',
      organicTreatmentMr: 'पोटॅशियम बायकार्बोनेट (५ ग्रॅम/लिटर) किंवा ट्रायकोडेर्मा हरझियानम (५ ग्रॅम/लिटर) जैविक फवारणी घ्या.',
      preventionTipsEn: [
        'Maintain open leaf canopy to ensure free air circulation',
        'Avoid excessive Nitrogen fertilizers which cause overly dense shade',
        'Apply elemental sulfur dust before flower blooming'
      ],
      preventionTipsMr: [
        'बागेत हवा खेळती राहण्यासाठी आवश्यक पाला व सब-केन विरळणी करा',
        'ज्यादा नत्र (Nitrogen) खतांचा वापर टाळा ज्यामुळे अति सावली निर्माण होते',
        'फ्लॉवरिंगपूर्वी सल्फर डस्टिंग (गंधक भुकटी) चा योग्य वापर करा'
      ],
      wikiUrl: 'https://en.wikipedia.org/wiki/Erysiphe_necator'
    },
    {
      id: 'downy-mildew',
      name: 'Downy Mildew',
      marathiName: 'केवडा रोग (Downy Mildew)',
      scientificName: 'Plasmopara viticola',
      category: 'fungal',
      riskLevel: 'high',
      imageUrl: 'diseases/downy_mildew.png',
      shortDescEn: 'Oily yellowish spots on leaves with white cottony growth underneath.',
      shortDescMr: 'पानांवर तेलकट पिवळे ठिपके व पानांच्या खाली पांढरी कापसासारखी बुरशी येते.',
      symptomsEn: [
        'Translucent oily yellow-green spots ("oil spots") on leaf tops',
        'Dense white downy cottony fungus underneath leaf undersides',
        'Browning, curling, and premature leaf drop (defoliation)',
        'Infected flower bunches dry up and turn dark brown'
      ],
      symptomsMr: [
        'पानाच्या वरच्या बाजूवर तेलकट पिवळसर ठिपके पडतात',
        'पानाच्या खालील बाजूवर पांढऱ्या कापसासारखी दाट बुरशी वाढते',
        'पाने करपून सुकतात व मुदतीपूर्वीच गळून पडतात',
        'द्राक्षाचे घडांचे पोंगे व फुले काळी पडून सुकून जातात'
      ],
      affectedParts: ['leaves', 'berries'],
      chemicalTreatmentEn: 'Mancozeb 75 WP (2g/L) preventive OR Metalaxyl 8% + Mancozeb 64% (2g/L) OR Dimethomorph 50 WP (1g/L).',
      chemicalTreatmentMr: '२०० लिटर पाण्यासाठी: मँकोझेब ७५ डब्ल्युपी (४०० ग्रॅम) किंवा मेटलॅक्सिल + मँकोझेब (४०० ग्रॅम) किंवा डायमेथोमॉर्फ ५० डब्ल्युपी (२०० ग्रॅम) फवारणी करा.',
      organicTreatmentEn: 'Copper Hydroxide / Bordeaux mixture 1% spray + Potassium silicate.',
      organicTreatmentMr: 'बोर्डो मिश्रण १% किंवा कॉपर हायड्रॉक्साइड (२ ग्रॅम/लिटर) फवारणी घ्या.',
      preventionTipsEn: [
        'Monitor weather when humidity rises above 80% with warm rain drops',
        'Ensure proper drainage on vineyard beds to stop standing water',
        'Remove fallen leaves from orchard ground after autumn'
      ],
      preventionTipsMr: [
        'हवामानात आर्द्रता ८०% पेक्षा जास्त झाल्यास तातडीने प्रतिबंधात्मक फवारणी घ्या',
        'बागेत पाणी साचणार नाही याची योग्य निचरा व्यवस्था करा',
        'झाडालगत पडलेला जुना पाला व कचरा नष्ट करा'
      ],
      wikiUrl: 'https://en.wikipedia.org/wiki/Plasmopara_viticola'
    },
    {
      id: 'black-rot',
      name: 'Black Rot / Anthracnose',
      marathiName: 'करपा व तांबेरा रोग (Black Rot / Anthracnose)',
      scientificName: 'Guignardia bidwellii / Elsinoe ampelina',
      category: 'fungal',
      riskLevel: 'medium',
      imageUrl: 'diseases/black_rot.png',
      shortDescEn: 'Small reddish-brown circular spots on leaves and sunken black stem lesions.',
      shortDescMr: 'पानांवर तांबूस गोलाकार ठिपके व काडीवर काळे खड्डे पडतात.',
      symptomsEn: [
        'Small reddish-brown circular spots with dark brown margins on leaves',
        'Sunken black "bird-eye" lesions on shoots and canes',
        'Berries turn purple, shrivel, and dry into hard black mummies'
      ],
      symptomsMr: [
        'पानांवर तांबूस-तपकिरी रंगाचे गोलाकार ठिपके पडतात',
        'काडीवर व देठावर खोलगट काळे चट्टे (bird-eye spots) पडतात',
        'मणी जांभळट-काळे होऊन सुकतात व काळ्या खडीसारखे टनक बनतात'
      ],
      affectedParts: ['leaves', 'berries', 'canes'],
      chemicalTreatmentEn: 'Difenoconazole 25 EC (0.5 ml/L) OR Azoxystrobin 23 SC (1 ml/L) OR Carbendazim 50 WP (1g/L).',
      chemicalTreatmentMr: '२०० लिटर पाण्यासाठी: डायफेनोकोनॅझोल २५ ईसी (१०० मिली) किंवा अझॉक्सीस्ट्रॉबिन २३ एससी (२०० मिली) फवारणी घ्या.',
      organicTreatmentEn: 'Prune affected canes and apply Pseudomonas fluorescens bio-agent (5g/L).',
      organicTreatmentMr: 'बाधित काड्या छाटून नष्ट करा व स्युडोमोनास फ्लोरेसेन्स (५ ग्रॅम/लिटर) फवारा.',
      preventionTipsEn: [
        'Destroy mummified dried berries during winter pruning',
        'Avoid overhead irrigation that continuously wets leaf surfaces'
      ],
      preventionTipsMr: [
        'छाटणीवेळी झाडावर राहिलेले काळे सुके मणी काढून नष्ट करा',
        'पानांवर जास्त वेळ पाणी साचून राहणार नाही याची दक्षता घ्या'
      ],
      wikiUrl: 'https://en.wikipedia.org/wiki/Guignardia_bidwellii'
    },
    {
      id: 'mealybug',
      name: 'Grape Mealybug',
      marathiName: 'पीट्या ढेकूण (Grape Mealybug)',
      scientificName: 'Pseudococcus maritimus',
      category: 'pest',
      riskLevel: 'high',
      imageUrl: 'diseases/grape_mealybug.png',
      shortDescEn: 'Sap-sucking white cottony insect inside bunches causing sooty mold.',
      shortDescMr: 'घडात पांढरा चिकट किडा बसतो व काळी बुरशी (Sooty Mold) तयार होते.',
      symptomsEn: [
        'White waxy cotton-like masses inside tight grape bunches',
        'Sticky honeydew secretion covering leaves and berries',
        'Black sooty mold fungus growth on sticky honeydew',
        'Stunted berries with loss of market export luster'
      ],
      symptomsMr: [
        'द्राक्षाच्या घडात व खोडावर पांढऱ्या मेणासारखा कापूस दिसतो',
        'मण्यांवर व पानांवर चिकट द्रव (honeydew) साचतो',
        'त्या चिकट द्रवावर काळी बुरशी (Sooty Mold) वाढते',
        'मण्यांची प्रत खराब होते व माल विक्रीयोग्य राहत नाही'
      ],
      affectedParts: ['berries', 'canes'],
      chemicalTreatmentEn: 'Buprofezin 25% SC (1.25 ml/L) OR Spirotetramat 15.31% OD (0.75 ml/L) trunk & bunch drenching.',
      chemicalTreatmentMr: '२०० लिटर पाण्यासाठी: ब्युप्रोफेझिन २५% एससी (२५० मिली) किंवा स्पायरोटेट्रामॅट (१५० मिली) खोडावर व घडात फवारा.',
      organicTreatmentEn: 'Release Cryptolaemus montrouzieri ladybird beetles (300 beetles/acre) or Neem Oil 10,000 ppm.',
      organicTreatmentMr: 'क्रिप्टोलीमॅस (ऑस्ट्रेलियन लेडीबर्ड बीटल) मित्रकीटक सोडा किंवा निंबोळी अर्क (Neem Oil) फवारा.',
      preventionTipsEn: [
        'Scrape loose bark from vine trunk during summer',
        'Apply sticky barrier bands on main stem to stop ant movement carrying mealybugs'
      ],
      preventionTipsMr: [
        'उन्हाळ्यात खोडावरील सैल झालेली साल खरवडून स्वच्छ करा',
        'मुंग्यांचे वहन रोखण्यासाठी खोडावर ग्रीस किंवा स्टिकी बँड लावा'
      ],
      wikiUrl: 'https://en.wikipedia.org/wiki/Mealybug'
    },
    {
      id: 'thrips',
      name: 'Chilli & Grape Thrips',
      marathiName: 'थ्रिप्स / फुलकिडे (Grape Thrips)',
      scientificName: 'Scirtothrips dorsalis',
      category: 'pest',
      riskLevel: 'medium',
      imageUrl: 'diseases/grape_thrips.png',
      shortDescEn: 'Tiny rasping insects causing corky brown scab scarring on berry skin.',
      shortDescMr: 'मण्यांच्या सालीवर तपकिरी खपलीसारखे चट्टे (corky scars) पडतात.',
      symptomsEn: [
        'Scab-like corky brown lines and rings on grape berry skin',
        'Upward curling and thickening of young leaves',
        'Berry skin browning and roughness reducing market grade'
      ],
      symptomsMr: [
        'मण्यांच्या सालीवर तपकिरी खपलीसारख्या रेषा व रिंग पडतात',
        'तरणी पाने वरच्या बाजूला कपसारखी वळतात व जाड होतात',
        'द्राक्ष मणी खरखरीत होऊन त्यांची बाजारातील किंमत घटते'
      ],
      affectedParts: ['leaves', 'berries'],
      chemicalTreatmentEn: 'Spinetoram 11.7 SC (0.5 ml/L) OR Fipronil 5 SC (1.5 ml/L) OR Emamectin Benzoate 5 SG (0.4g/L).',
      chemicalTreatmentMr: '२०० लिटर पाण्यासाठी: स्पिनेटोरम ११.७ एससी (१०० मिली) किंवा फिप्रोनिल ५ एससी (३०० मिली) किंवा इमॅमेक्टिन बेंझोएट (८० ग्रॅम) फवारणी करा.',
      organicTreatmentEn: 'Install Blue Sticky Traps (25 traps/acre) + Neem Oil 10,000 ppm (2 ml/L).',
      organicTreatmentMr: 'एकरी २५ निळे चिकट सापळे (Blue Sticky Traps) लावा व निंबोळी तेल फवारा.',
      preventionTipsEn: [
        'Install sticky traps before flowering stage',
        'Maintain clean orchard borders free from weed hosts'
      ],
      preventionTipsMr: [
        'फुलधारणेपूर्वीच बागेत निळे व पिवळे चिकट सापळे लावा',
        'बागेच्या बांधावरील गवत व तण नियमित स्वच्छ ठेवा'
      ],
      wikiUrl: 'https://en.wikipedia.org/wiki/Thrips'
    }
  ];

  get filteredDiseases(): Disease[] {
    return this.diseases.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            d.marathiName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            d.shortDescEn.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            d.shortDescMr.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesCat = this.selectedCategory === 'all' || d.category === this.selectedCategory;
      const matchesPart = this.selectedPart === 'all' || d.affectedParts.includes(this.selectedPart as any);

      return matchesSearch && matchesCat && matchesPart;
    });
  }

  openDetail(disease: Disease) {
    this.selectedDisease = disease;
  }

  closeDetail() {
    this.selectedDisease = null;
  }

  resetFilters() {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.selectedPart = 'all';
  }
}
