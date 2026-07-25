// ─── portfolioService.js ──────────────────────────────────────────────────────
// Fetches portfolio data from the public JSON file (mirrors Angular's HTTP service)

const DATA_URL = '/assets/data/personal-data.json';

export async function fetchPortfolioData() {
  const response = await fetch(DATA_URL);
  if (!response.ok) throw new Error(`Failed to fetch portfolio data: ${response.status}`);
  return response.json();
}

// emailjs send — install: npm install @emailjs/browser
// import emailjs from '@emailjs/browser';
// import { EMAILJS } from '../utils/constants';
export async function sendContactEmail(formRef) {
  // return emailjs.sendForm(
  //   EMAILJS.serviceId,
  //   EMAILJS.templateId,
  //   formRef.current,
  //   EMAILJS.publicKey
  // );
  return Promise.resolve({ status: 200, text: 'OK' });
}

export function getChatBotResponse(message) {
  const lc = message.toLowerCase();
  if (lc.includes('hello'))     return 'Hello! How can I assist you today?';
  if (lc.includes('portfolio')) return 'You can view my portfolio by navigating to the Portfolio section on this site.';
  if (lc.includes('contact'))   return 'You can contact me via the contact form on this page or by emailing arvindyadav.20062005@gmail.com';
  if (lc.includes('about'))     return 'I am a Full Stack developer with experience in MERN and Advance Java and building custom solutions. What would you like to know more about?';
  return "I'm sorry, I don't understand that. Can you please rephrase?";
}
