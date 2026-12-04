import type {Booking,Partner} from './data';
export function allowedStatus(from:Booking['status'],to:Booking['status']){
 return (from==='Payment review'&&(to==='Confirmed'||to==='Cancelled'))||(from==='Confirmed'&&(to==='In progress'||to==='Cancelled'))||(from==='In progress'&&to==='Completed');
}
export function commissionFor(b:Booking,p?:Partner){return b.status==='Completed'?Math.round(b.price*(b.commissionRate??(b.source==='Walk-in'?0:10)))/100:0}
export function totals(bookings:Booking[],partners:Partner[]){const completed=bookings.filter(b=>b.status==='Completed');return {count:bookings.length,pending:bookings.filter(b=>b.status==='Payment review').length,completed:completed.length,value:completed.reduce((n,b)=>n+b.price,0),commission:completed.reduce((n,b)=>n+commissionFor(b,partners.find(p=>p.id===b.partnerId)),0)}}
