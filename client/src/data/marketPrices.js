// Static educational sample dataset for Market Price Dashboard & Recharts demonstration.
// Clearly labeled as educational sample records — NOT live APMC or today's market prices.

export const marketPrices = [
  // Cotton
  { id: 'mp-1', cropSlug: 'cotton', cropName: { en: 'Cotton', gu: 'કપાસ' }, district: 'Rajkot', market: 'Rajkot', marketName: { en: 'Rajkot APMC', gu: 'રાજકોટ APMC' }, minPrice: 6450, maxPrice: 7380, modalPrice: 7020, recordDate: '2026-10-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-2', cropSlug: 'cotton', cropName: { en: 'Cotton', gu: 'કપાસ' }, district: 'Rajkot', market: 'Rajkot', marketName: { en: 'Rajkot APMC', gu: 'રાજકોટ APMC' }, minPrice: 6520, maxPrice: 7450, modalPrice: 7100, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-3', cropSlug: 'cotton', cropName: { en: 'Cotton', gu: 'કપાસ' }, district: 'Rajkot', market: 'Gondal', marketName: { en: 'Gondal APMC', gu: 'ગોંડલ APMC' }, minPrice: 6400, maxPrice: 7320, modalPrice: 6960, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-4', cropSlug: 'cotton', cropName: { en: 'Cotton', gu: 'કપાસ' }, district: 'Amreli', market: 'Amreli', marketName: { en: 'Amreli APMC', gu: 'અમરેલી APMC' }, minPrice: 6350, maxPrice: 7280, modalPrice: 6900, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },

  // Groundnut
  { id: 'mp-5', cropSlug: 'groundnut', cropName: { en: 'Groundnut', gu: 'મગફળી' }, district: 'Junagadh', market: 'Junagadh', marketName: { en: 'Junagadh APMC', gu: 'જૂનાગઢ APMC' }, minPrice: 5500, maxPrice: 6580, modalPrice: 6120, recordDate: '2026-10-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-6', cropSlug: 'groundnut', cropName: { en: 'Groundnut', gu: 'મગફળી' }, district: 'Junagadh', market: 'Junagadh', marketName: { en: 'Junagadh APMC', gu: 'જૂનાગઢ APMC' }, minPrice: 5620, maxPrice: 6690, modalPrice: 6210, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-7', cropSlug: 'groundnut', cropName: { en: 'Groundnut', gu: 'મગફળી' }, district: 'Rajkot', market: 'Gondal', marketName: { en: 'Gondal APMC', gu: 'ગોંડલ APMC' }, minPrice: 5560, maxPrice: 6620, modalPrice: 6150, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-8', cropSlug: 'groundnut', cropName: { en: 'Groundnut', gu: 'મગફળી' }, district: 'Rajkot', market: 'Rajkot', marketName: { en: 'Rajkot APMC', gu: 'રાજકોટ APMC' }, minPrice: 5590, maxPrice: 6710, modalPrice: 6240, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },

  // Cumin
  { id: 'mp-9', cropSlug: 'cumin', cropName: { en: 'Cumin (Jeera)', gu: 'જીરું' }, district: 'Mehsana', market: 'Unjha', marketName: { en: 'Unjha APMC', gu: 'ઊંઝા APMC' }, minPrice: 21500, maxPrice: 25400, modalPrice: 23600, recordDate: '2026-10-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-10', cropSlug: 'cumin', cropName: { en: 'Cumin (Jeera)', gu: 'જીરું' }, district: 'Mehsana', market: 'Unjha', marketName: { en: 'Unjha APMC', gu: 'ઊંઝા APMC' }, minPrice: 21900, maxPrice: 25950, modalPrice: 24100, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-11', cropSlug: 'cumin', cropName: { en: 'Cumin (Jeera)', gu: 'જીરું' }, district: 'Mehsana', market: 'Mehsana', marketName: { en: 'Mehsana APMC', gu: 'મહેસાણા APMC' }, minPrice: 21200, maxPrice: 25100, modalPrice: 23400, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },

  // Wheat
  { id: 'mp-12', cropSlug: 'wheat', cropName: { en: 'Wheat', gu: 'ઘઉં' }, district: 'Ahmedabad', market: 'Ahmedabad', marketName: { en: 'Ahmedabad APMC', gu: 'અમદાવાદ APMC' }, minPrice: 2380, maxPrice: 2790, modalPrice: 2580, recordDate: '2026-10-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-13', cropSlug: 'wheat', cropName: { en: 'Wheat', gu: 'ઘઉં' }, district: 'Ahmedabad', market: 'Ahmedabad', marketName: { en: 'Ahmedabad APMC', gu: 'અમદાવાદ APMC' }, minPrice: 2410, maxPrice: 2820, modalPrice: 2620, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-14', cropSlug: 'wheat', cropName: { en: 'Wheat', gu: 'ઘઉં' }, district: 'Anand', market: 'Anand', marketName: { en: 'Anand APMC', gu: 'આણંદ APMC' }, minPrice: 2350, maxPrice: 2740, modalPrice: 2550, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },

  // Castor & Mustard
  { id: 'mp-15', cropSlug: 'castor', cropName: { en: 'Castor', gu: 'એરંડા' }, district: 'Mehsana', market: 'Mehsana', marketName: { en: 'Mehsana APMC', gu: 'મહેસાણા APMC' }, minPrice: 5650, maxPrice: 6180, modalPrice: 5940, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-16', cropSlug: 'mustard', cropName: { en: 'Mustard', gu: 'રાઈ' }, district: 'Banaskantha', market: 'Deesa', marketName: { en: 'Deesa APMC', gu: 'ડીસા APMC' }, minPrice: 5180, maxPrice: 5690, modalPrice: 5450, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },

  // Onion & Potato
  { id: 'mp-17', cropSlug: 'onion', cropName: { en: 'Onion', gu: 'ડુંગળી' }, district: 'Bhavnagar', market: 'Bhavnagar', marketName: { en: 'Bhavnagar APMC', gu: 'ભાવનગર APMC' }, minPrice: 1380, maxPrice: 2210, modalPrice: 1820, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-18', cropSlug: 'potato', cropName: { en: 'Potato', gu: 'બટાકા' }, district: 'Banaskantha', market: 'Deesa', marketName: { en: 'Deesa APMC', gu: 'ડીસા APMC' }, minPrice: 1200, maxPrice: 1740, modalPrice: 1480, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },

  // Chickpea & Bajra
  { id: 'mp-19', cropSlug: 'chickpea', cropName: { en: 'Chickpea (Gram)', gu: 'ચણા' }, district: 'Junagadh', market: 'Junagadh', marketName: { en: 'Junagadh APMC', gu: 'જૂનાગઢ APMC' }, minPrice: 5360, maxPrice: 5990, modalPrice: 5710, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
  { id: 'mp-20', cropSlug: 'bajra', cropName: { en: 'Bajra (Pearl Millet)', gu: 'બાજરી' }, district: 'Mehsana', market: 'Mehsana', marketName: { en: 'Mehsana APMC', gu: 'મહેસાણા APMC' }, minPrice: 2180, maxPrice: 2560, modalPrice: 2370, recordDate: '2026-11-15', unit: '₹ / Quintal', recordType: 'educational_sample', isLive: false },
];
