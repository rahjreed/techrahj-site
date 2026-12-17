import React from 'react';
export const PHONE_NUMBER = '463-281-3454';
export const PROVIDER_SUPPORT_PHONE = '800-216-5232';
export const INSTAGRAM_URL = 'https://www.instagram.com/rogerwithvivint';
export const TIKTOK_URL = 'https://www.tiktok.com/@techrahj';
export const SOCIAL_HANDLE = '';
export const IMG_RAHJ_PROFILE = 'https://images.travelprox.com/techrahj/Rahjvivint.png';
export const IMG_PRO_INSTALL = 'https://www.vivint.com/sites/default/files/styles/desktop_1600_hq/public/image/2024-01/ProInstall-1-Full-1600.jpg.webp?itok=FY9zy1nT';
export const triggerTextMsg = (note = 'a smart home consultation') => {
  window.location.href = `sms:14632813454?body=${encodeURIComponent('I saw your website and I am interested in: ' + note)}`;
};
export const SecurityLogo = ({ className = "h-6 text-white" }) => (
  <span className={className} style={{display:"inline-flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:"auto",fontWeight:850,letterSpacing:"-.035em",fontSize:"21px",lineHeight:1,whiteSpace:"nowrap",height:"auto"}}><span>TECH<span style={{color:"#ff9142",marginLeft:4}}>RAHJ</span></span><span style={{fontSize:"10px",letterSpacing:".23em",marginTop:4}}>SECURITY</span></span>
);

export const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const TikTokIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743 2.89 2.89 0 0 1 2.31-4.646c.307 0 .604.05.882.138V9.373a6.34 6.34 0 0 0-.882-.063C5.975 9.31 3 12.284 3 15.792 3 19.3 5.975 22.274 9.483 22.274c3.509 0 6.484-2.974 6.484-6.482V8.92a8.18 8.18 0 0 0 4.757 1.503v-3.47a4.83 4.83 0 0 1-1.135-.267z" />
  </svg>
);

export const PRODUCTS = [
  {
    name: "Outdoor Camera Pro",
    desc: "Outdoor protection",
    img: "https://www.vivint.com/sites/default/files/styles/square_hq_280x280/public/image/2026-02/Image_4.png.webp?itok=PQmCh1nt",
    longDesc: "Explore outdoor camera coverage and deterrence options with a layout designed for your home. Roger can confirm the current model and supported features.",
    features: ["Outdoor camera placement", "Deterrence options", "Connected home viewing"]
  },
  {
    name: "Doorbell Camera Pro",
    desc: "Front-door awareness",
    img: "https://www.vivint.com/sites/default/files/styles/square_hq_280x280/public/image/2022-07/Carousel-DBC-Desktop.png.webp?itok=Sbl-kZmg",
    longDesc: "See who is at your front door and talk with Roger about porch coverage and package-awareness features for the current model.",
    features: ["Front-door camera coverage", "Visitor awareness", "Connected home viewing"]
  },
  {
    name: "Smart Lock",
    desc: "Keyless Access",
    img: "https://www.vivint.com/sites/default/files/styles/square_hq_280x280/public/image/2023-12/Carousel-lock.png.webp?itok=QqCU9qG3",
    longDesc: "Explore keyless access and connected lock options. Roger can help you check door compatibility and plan access for your household.",
    features: ["Keyless entry options", "Household access planning", "Door compatibility consultation"]
  },
  {
    name: "Smart Security Hub",
    desc: "Command Center",
    img: "https://www.vivint.com/sites/default/files/styles/square_hq_280x280/public/image/2023-12/Carousel_smartcontrol.png.webp?itok=08uMPQGz",
    longDesc: "A central place to interact with your security system. Ask Roger how the hub connects the equipment selected for your home.",
    features: ["Central system controls", "Connected equipment", "Personal installation walkthrough"]
  },
  {
    name: "Smart Thermostat",
    desc: "Comfort & control",
    img: "https://www.vivint.com/sites/default/files/styles/square_hq_280x280/public/image/2023-07/Thermostat-Carousel.png.webp?itok=WPdRZrNu",
    longDesc: "Explore connected temperature control for your home. Roger can confirm HVAC compatibility and available settings before installation.",
    features: ["Connected climate control", "Temperature settings", "HVAC compatibility consultation"]
  },
  {
    name: "Water & Freeze Sensor",
    desc: "Water & temperature alerts",
    img: "https://www.vivint.com/sites/default/files/image/2024-07/productViewAll_water_sensor.png",
    longDesc: "Talk with Roger about monitoring areas where water leaks or cold temperatures are a concern, and confirm placement and alert options.",
    features: ["Leak awareness", "Cold-temperature awareness", "Sensor placement planning"]
  }
];

export const NEXTDOOR_REVIEWS = [
  "https://images.travelprox.com/techrahj/nd1.png",
  "https://images.travelprox.com/techrahj/nd2.png",
  "https://images.travelprox.com/techrahj/nd3.png",
  "https://images.travelprox.com/techrahj/nd4.png",
  "https://images.travelprox.com/techrahj/nd5.png"
];
