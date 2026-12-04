import type {Booking, Partner, Service} from './data';
export type VehicleKind = 'Sedan' | 'SUV' | 'Large SUV';
export type Vehicle = {id:string;name:string;kind:VehicleKind};
export const defaultVehicles:Vehicle[]=[{id:'demo-sedan',name:'Nissan Sunny',kind:'Sedan'},{id:'demo-suv',name:'Hyundai Tucson',kind:'SUV'}];
export const addOns=[{id:'wax',name:'Protective wax',price:60,minutes:15},{id:'tires',name:'Tire dressing',price:40,minutes:15}];
export const demoCapacity:Record<string,number>={'urban-shine':2,'blue-garage':2,'the-detail-lab':1,'fresh-lane':2};
export function quote(p:Partner,s:Service,vehicle:VehicleKind,extras:string[]){
 const options=addOns.filter(a=>extras.includes(a.id));
 const surcharge=vehicle==='SUV'?50:vehicle==='Large SUV'?80:0;
 const subtotal=s.price+surcharge+options.reduce((n,a)=>n+a.price,0);
 const rate=p.discount??(p.id==='blue-garage'?20:0);
 const discount=/express|full/i.test(s.name)?Math.round((s.price+surcharge)*rate/100):0;
 const total=subtotal-discount;const deposit=Math.round(total*.25);
 return {subtotal,discount,total,deposit,balance:total-deposit,minutes:s.minutes+options.reduce((n,a)=>n+a.minutes,0),options};
}
export const timeMinutes=(t:string)=>{const [h,m]=t.split(':').map(Number);return h*60+m};
export const timeLabel=(n:number)=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
export function localDate(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function daysAhead(days:number,now=new Date()){const d=new Date(now);d.setDate(d.getDate()+days);return localDate(d)}
export function durationOf(b:Booking,p:Partner){return b.minutes??p.services.find(s=>s.name===b.service)?.minutes??60}
export function availableSlots(p:Partner,bookings:Booking[],date:string,minutes:number,now=new Date()){
 if(p.active===false||date<localDate(now)||date>daysAhead(14,now)||minutes<=0||!Number.isFinite(minutes))return [];
 const active=bookings.filter(b=>b.partnerId===p.id&&b.date===date&&b.status!=='Cancelled');
 const capacity=p.capacity??demoCapacity[p.id]??1;
 const result:{time:string;available:boolean}[]=[];
 for(let start=9*60;start+minutes<=20*60;start+=30){
  if(date===localDate(now)&&start<=now.getHours()*60+now.getMinutes())continue;
  // Count simultaneous overlapping bookings at each start/end boundary, not all overlapping bookings summed together.
  const end=start+minutes;
  const intervals=active.map(b=>({start:timeMinutes(b.time),end:timeMinutes(b.time)+durationOf(b,p)})).filter(b=>b.start<end&&b.end>start);
  const boundaries=[start,...intervals.map(b=>b.start).filter(t=>t>start&&t<end)];
  const available=boundaries.every(t=>intervals.filter(b=>b.start<=t&&b.end>t).length<capacity);
  result.push({time:timeLabel(start),available});
 }
 return result;
}
export function canBook(p:Partner,bookings:Booking[],date:string,time:string,minutes:number,now=new Date()){
 return availableSlots(p,bookings,date,minutes,now).some(s=>s.time===time&&s.available);
}
