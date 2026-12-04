import React from 'react';
const paths:Record<string,React.ReactNode>={
 instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>, facebook:<path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v8"/>, tiktok:<><path d="M15 3v12a5 5 0 1 1-5-5h1v3h-1a2 2 0 1 0 2 2V3h3c0 3 2 5 5 5v3c-2 0-4-1-5-2"/></>, linkedin:<><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
 grid:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
 bubbles:<><circle cx="8" cy="15" r="5"/><circle cx="17" cy="7" r="4"/><circle cx="19" cy="18" r="2"/><path d="M5.5 14a2.5 2.5 0 0 1 2-2.5M15.5 6a1.5 1.5 0 0 1 1-1"/></>, pause:<><path d="M9 5v14M15 5v14"/></>, play:<path d="m8 5 12 7-12 7V5Z"/>, minus:<path d="M5 12h14"/>,
 droplet:<><path d="M12 2.7c-2 4-7.5 8.7-7.5 13A7.5 7.5 0 0 0 19.5 16c0-4.5-5.5-9.3-7.5-13.3Z"/><path d="M8 16a4 4 0 0 0 4 4"/></>,
 car:<><path d="m5 11 1.7-5h10.6l1.7 5M5 11h14a2 2 0 0 1 2 2v5H3v-5a2 2 0 0 1 2-2ZM5 18v2m14-2v2M6 14h2m8 0h2"/></>,
 sparkles:<><path d="m12 2 2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2ZM19 2v4m-2-2h4M5 18v4m-2-2h4"/></>,
 shield:<><path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-3Z"/><path d="m8 12 3 3 5-6"/></>,
 pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>, arrow:<path d="M4 12h15m-6-6 6 6-6 6"/>, chevron:<path d="m9 6 6 6-6 6"/>, down:<path d="m6 9 6 6 6-6"/>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>, star:<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
 heart:<path d="M20.8 8.6c0 4-4.6 7.5-8.8 11-4.2-3.5-8.8-7-8.8-11A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.9Z"/>,
 home:<><path d="m3 10 9-7 9 7v11H3V10Z"/><path d="M9 21v-7h6v7"/></>, calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></>,
 user:<><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>, ticket:<><path d="M3 5h18v5a2 2 0 1 0 0 4v5H3v-5a2 2 0 1 0 0-4V5Z"/><path d="M14 5v3m0 3v2m0 3v3"/></>,
 map:<><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/></>, menu:<path d="M4 6h16M4 12h16M4 18h16"/>, close:<path d="m6 6 12 12M18 6 6 18"/>, check:<path d="m5 12 4 4L19 6"/>,
 store:<><path d="M4 10v11h16V10M3 4h18l1 6H2l1-6Zm6 17v-7h6v7"/></>, chart:<><path d="M3 3v18h18M7 16v-4m5 4V7m5 9V4"/></>, wallet:<><rect x="3" y="5" width="18" height="15" rx="3"/><path d="M21 10h-7v5h7m-5-2.5h.01"/></>, switch:<path d="M3 8h17m-5-5 5 5-5 5M21 16H4m5-5-5 5 5 5"/>, plus:<path d="M12 5v14M5 12h14"/>, filter:<><path d="M4 7h16M4 17h16"/><circle cx="8" cy="7" r="2" fill="currentColor"/><circle cx="16" cy="17" r="2" fill="currentColor"/></>, upload:<><path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/></>, info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/></>, logout:<><path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5"/></>, location:<><path d="m3 11 18-8-8 18-2-8-8-2Z"/></>};
export function Icon({name,size=20,className=''}:{name:string;size?:number;className?:string}){return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]??paths.sparkles}</svg>}
