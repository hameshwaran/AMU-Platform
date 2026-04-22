// ===== SAMPLE DATA =====
const DRUGS = [
  {name:'Oxytetracycline',class:'Tetracycline',species:'Cattle, Buffalo',route:'IM',wMeat:28,wMilk:7,mrl:100,cia:'Important'},
  {name:'Amoxicillin',class:'Penicillin',species:'Cattle, Swine',route:'IM',wMeat:25,wMilk:4,mrl:50,cia:'Critically Important'},
  {name:'Enrofloxacin',class:'Fluoroquinolone',species:'Poultry, Cattle',route:'Oral',wMeat:14,wMilk:5,mrl:30,cia:'Highest Priority CIA'},
  {name:'Gentamicin',class:'Aminoglycoside',species:'Cattle, Goat',route:'IM',wMeat:90,wMilk:5,mrl:100,cia:'Critically Important'},
  {name:'Sulfadiazine',class:'Sulfonamide',species:'Cattle, Swine',route:'Oral',wMeat:12,wMilk:4,mrl:100,cia:'Important'},
  {name:'Tylosin',class:'Macrolide',species:'Cattle, Swine, Poultry',route:'IM',wMeat:21,wMilk:4,mrl:100,cia:'Critically Important'},
  {name:'Ceftiofur',class:'Cephalosporin',species:'Cattle',route:'IM',wMeat:8,wMilk:0,mrl:200,cia:'Highest Priority CIA'},
  {name:'Florfenicol',class:'Amphenicol',species:'Cattle, Swine',route:'IM',wMeat:30,wMilk:'-',mrl:200,cia:'Important'},
  {name:'Colistin',class:'Polymyxin',species:'Poultry, Swine',route:'Oral',wMeat:7,wMilk:'-',mrl:150,cia:'Highest Priority CIA'},
  {name:'Trimethoprim',class:'Diaminopyrimidine',species:'Cattle, Goat',route:'Oral',wMeat:14,wMilk:4,mrl:50,cia:'Important'}
];

const ANIMALS = [
  {tag:'IN-MH-0421',species:'Cattle',breed:'Gir',age:'4 yrs',farm:'Green Valley Farm',lastTx:'2026-04-10',status:'Healthy'},
  {tag:'IN-KA-0388',species:'Buffalo',breed:'Murrah',age:'3 yrs',farm:'Sunrise Dairy',lastTx:'2026-04-15',status:'In Treatment'},
  {tag:'IN-GJ-0512',species:'Cattle',breed:'Sahiwal',age:'5 yrs',farm:'Green Valley Farm',lastTx:'2026-03-28',status:'Healthy'},
  {tag:'IN-UP-0299',species:'Goat',breed:'Jamunapari',age:'2 yrs',farm:'Patel Farm',lastTx:'2026-04-18',status:'In Withdrawal'},
  {tag:'IN-RJ-0144',species:'Cattle',breed:'Tharparkar',age:'6 yrs',farm:'Desert Edge Farm',lastTx:'2026-04-05',status:'Healthy'},
  {tag:'IN-TN-0677',species:'Poultry',breed:'Kadaknath',age:'8 mo',farm:'Patel Poultry',lastTx:'2026-04-20',status:'In Treatment'},
  {tag:'IN-MH-0533',species:'Buffalo',breed:'Surti',age:'4 yrs',farm:'Sunrise Dairy',lastTx:'2026-03-15',status:'Healthy'},
  {tag:'IN-KA-0201',species:'Goat',breed:'Osmanabadi',age:'1 yr',farm:'Hill View Farm',lastTx:'2026-04-12',status:'In Withdrawal'}
];

const AMU_RECORDS = [
  {id:'AMU-2461',date:'2026-04-20',animal:'IN-MH-0421',species:'Cattle',drug:'Oxytetracycline',dosage:'10 mg/kg',duration:'5 days',purpose:'Therapeutic',status:'Active'},
  {id:'AMU-2460',date:'2026-04-19',animal:'IN-KA-0388',species:'Buffalo',drug:'Amoxicillin',dosage:'15 mg/kg',duration:'7 days',purpose:'Therapeutic',status:'Active'},
  {id:'AMU-2459',date:'2026-04-18',animal:'IN-UP-0299',species:'Goat',drug:'Enrofloxacin',dosage:'5 mg/kg',duration:'5 days',purpose:'Metaphylactic',status:'Completed'},
  {id:'AMU-2458',date:'2026-04-17',animal:'IN-GJ-0512',species:'Cattle',drug:'Gentamicin',dosage:'6 mg/kg',duration:'3 days',purpose:'Therapeutic',status:'Completed'},
  {id:'AMU-2457',date:'2026-04-15',animal:'IN-TN-0677',species:'Poultry',drug:'Colistin',dosage:'4 mg/kg',duration:'5 days',purpose:'Therapeutic',status:'Active'},
  {id:'AMU-2456',date:'2026-04-14',animal:'IN-RJ-0144',species:'Cattle',drug:'Ceftiofur',dosage:'2 mg/kg',duration:'3 days',purpose:'Therapeutic',status:'Completed'},
  {id:'AMU-2455',date:'2026-04-12',animal:'IN-KA-0201',species:'Goat',drug:'Sulfadiazine',dosage:'25 mg/kg',duration:'5 days',purpose:'Prophylactic',status:'Completed'},
  {id:'AMU-2454',date:'2026-04-10',animal:'IN-MH-0533',species:'Buffalo',drug:'Tylosin',dosage:'10 mg/kg',duration:'5 days',purpose:'Therapeutic',status:'Completed'}
];

const PRESCRIPTIONS = [
  {id:'RX-1090',date:'2026-04-20',vet:'Dr. Rajesh Sharma',farm:'Green Valley Farm',drug:'Oxytetracycline',species:'Cattle',count:3,expiry:'2026-05-20',status:'Active'},
  {id:'RX-1089',date:'2026-04-18',vet:'Dr. Priya Menon',farm:'Sunrise Dairy',drug:'Amoxicillin',species:'Buffalo',count:2,expiry:'2026-05-18',status:'Active'},
  {id:'RX-1088',date:'2026-04-15',vet:'Dr. Rajesh Sharma',farm:'Patel Farm',drug:'Enrofloxacin',species:'Goat',count:5,expiry:'2026-05-15',status:'Active'},
  {id:'RX-1087',date:'2026-04-10',vet:'Dr. Anand Patel',farm:'Patel Poultry',drug:'Colistin',species:'Poultry',count:50,expiry:'2026-05-10',status:'Used'},
  {id:'RX-1086',date:'2026-04-05',vet:'Dr. Priya Menon',farm:'Desert Edge Farm',drug:'Ceftiofur',species:'Cattle',count:1,expiry:'2026-05-05',status:'Expired'}
];

const MRL_DATA = [
  {animal:'IN-MH-0421',drug:'Oxytetracycline',treatEnd:'2026-04-25',withdrawal:28,safeDate:'2026-05-23',daysLeft:31,status:'In Withdrawal'},
  {animal:'IN-KA-0388',drug:'Amoxicillin',treatEnd:'2026-04-26',withdrawal:25,safeDate:'2026-05-21',daysLeft:29,status:'In Withdrawal'},
  {animal:'IN-UP-0299',drug:'Enrofloxacin',treatEnd:'2026-04-23',withdrawal:14,safeDate:'2026-05-07',daysLeft:15,status:'In Withdrawal'},
  {animal:'IN-GJ-0512',drug:'Gentamicin',treatEnd:'2026-04-20',withdrawal:90,safeDate:'2026-07-19',daysLeft:88,status:'In Withdrawal'},
  {animal:'IN-TN-0677',drug:'Colistin',treatEnd:'2026-04-25',withdrawal:7,safeDate:'2026-05-02',daysLeft:10,status:'In Withdrawal'},
  {animal:'IN-RJ-0144',drug:'Ceftiofur',treatEnd:'2026-04-17',withdrawal:8,safeDate:'2026-04-25',daysLeft:3,status:'In Withdrawal'},
  {animal:'IN-MH-0533',drug:'Tylosin',treatEnd:'2026-04-15',withdrawal:21,safeDate:'2026-05-06',daysLeft:0,status:'Cleared'},
  {animal:'IN-KA-0201',drug:'Sulfadiazine',treatEnd:'2026-04-17',withdrawal:12,safeDate:'2026-04-29',daysLeft:0,status:'Cleared'}
];

const ALERTS = [
  {type:'critical',title:'CIA Drug Used Without Authorization',desc:'Colistin administered to IN-TN-0677 without proper authorization.',time:'2 hours ago'},
  {type:'critical',title:'Withdrawal Period Violation Risk',desc:'Animal IN-RJ-0144 approaching sale date before withdrawal clears.',time:'5 hours ago'},
  {type:'warning',title:'High Dosage Alert',desc:'Gentamicin dosage for IN-GJ-0512 exceeds recommended range.',time:'1 day ago'},
  {type:'warning',title:'Prescription Expiring Soon',desc:'RX-1088 for Patel Farm expires in 3 days.',time:'1 day ago'},
  {type:'info',title:'Monthly Report Ready',desc:'April 2026 AMU compliance report is ready for review.',time:'2 days ago'},
  {type:'warning',title:'Overuse Pattern Detected',desc:'Oxytetracycline usage at Green Valley Farm is 40% above regional average.',time:'3 days ago'},
  {type:'info',title:'New Drug Added to Database',desc:'Tulathromycin has been added with updated MRL values.',time:'4 days ago'},
  {type:'critical',title:'Non-compliant Growth Promotion Use',desc:'Suspected growth promotion use detected at unnamed farm.',time:'5 days ago'}
];

const BLOCKCHAIN = [
  {block:248,hash:'a7f3c9d2',prev:'e1b84f6a',time:'2 min ago',type:'AMU Record',detail:'AMU-2461 created for IN-MH-0421'},
  {block:247,hash:'e1b84f6a',prev:'3c92d7b1',time:'1 hour ago',type:'Prescription',detail:'RX-1090 issued by Dr. Rajesh Sharma'},
  {block:246,hash:'3c92d7b1',prev:'f5a21e83',time:'3 hours ago',type:'AMU Record',detail:'AMU-2460 created for IN-KA-0388'},
  {block:245,hash:'f5a21e83',prev:'8d6b4c29',time:'6 hours ago',type:'MRL Check',detail:'Withdrawal verified for IN-MH-0533'},
  {block:244,hash:'8d6b4c29',prev:'1a7f9e52',time:'12 hours ago',type:'AMU Record',detail:'AMU-2459 completed for IN-UP-0299'},
  {block:243,hash:'1a7f9e52',prev:'c4d82f31',time:'1 day ago',type:'Alert',detail:'CIA drug usage alert for IN-TN-0677'},
  {block:242,hash:'c4d82f31',prev:'7e93a1d6',time:'1 day ago',type:'Prescription',detail:'RX-1089 issued by Dr. Priya Menon'},
  {block:241,hash:'7e93a1d6',prev:'b2f57c48',time:'2 days ago',type:'AMU Record',detail:'AMU-2458 completed for IN-GJ-0512'}
];
