import {photoAssets} from './photo-assets';
export type Service = {name:string; price:number; minutes:number; description:string;package?:boolean};
export type Partner = {id:string;name:string;area:string;distance:number;rating:number;reviews:number;image:string;fallback:string;tag:string;description:string;services:Service[];pos:[number,number];active?:boolean;discount?:number;commissionRate?:number;capacity?:number;contractNote?:string};
const services=(base:number):Service[]=>[
 {name:'Express wash',price:base,minutes:30,description:'Exterior wash, wheels and hand drying.'},
 {name:'Signature full wash',price:base+80,minutes:60,description:'Exterior foam wash, interior vacuum and dashboard care.'},
 {name:'Premium detailing',price:base+430,minutes:150,description:'Deep interior clean, exterior care and finishing.'},
 {name:'Paint protection',price:base+250,minutes:90,description:'Paint-safe cleaning and protective wax finish.'}
];
export const partners:Partner[]=[
 {id:'urban-shine',name:'Urban Shine',area:'Sheikh Zayed',distance:1.2,rating:4.9,reviews:128,image:photoAssets.urban,fallback:'/images/studio-blue.svg',tag:'Top rated',description:'A refined detailing studio for drivers who care about the little things. Enjoy a comfortable waiting area and meticulous service.',services:services(150),pos:[28,32]},
 {id:'blue-garage',name:'Blue Garage',area:'Sheikh Zayed',distance:2.4,rating:4.8,reviews:96,image:photoAssets.blue,fallback:'/images/studio-pink.svg',tag:'20% off',description:'Friendly, efficient car care with a focus on getting you back on the road with a sparkling finish.',services:services(120).filter(s=>s.name!=='Paint protection'),pos:[66,24]},
 {id:'the-detail-lab',name:'The Detail Lab',area:'6th of October',distance:3.8,rating:4.9,reviews:74,image:photoAssets.detail,fallback:'/images/studio-dark.svg',tag:'Detailing specialist',description:'Precision detailing, paint-safe cleaning and premium finishing in a dedicated automotive studio.',services:services(180),pos:[56,68]},
 {id:'fresh-lane',name:'Fresh Lane',area:'6th of October',distance:5.1,rating:4.7,reviews:52,image:photoAssets.fresh,fallback:'/images/studio-blue.svg',tag:'Available today',description:'Everyday car cleaning with convenient appointments and straightforward pricing.',services:services(100).filter(s=>s.name!=='Paint protection'&&s.name!=='Premium detailing'),pos:[80,55]}
];
export const categories=[{name:'Quick wash',icon:'droplet',desc:'30 min refresh'},{name:'Full wash',icon:'car',desc:'Inside & out'},{name:'Detailing',icon:'sparkles',desc:'Deep clean'},{name:'Protection',icon:'shield',desc:'Care that lasts'}];
export type Booking={id:string;partnerId:string;service:string;price:number;deposit:number;date:string;time:string;vehicle:string;minutes?:number;vehicleName?:string;extras?:string[];discount?:number;sampleEvidence?:boolean;source?:'Online'|'Walk-in';customerLabel?:string;commissionRate?:number;review?:{rating:number;comment:string};status:'Payment review'|'Confirmed'|'In progress'|'Completed'|'Cancelled'};
export const seedBookings:Booking[]=[];
