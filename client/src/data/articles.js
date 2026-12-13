import { sourcesData } from './sources.js';

const SRC_MAP = Object.fromEntries(sourcesData.map((s) => [s.sourceId, s]));
const ref = (id = 'icar') => {
  const s = SRC_MAP[id] || SRC_MAP.icar;
  return {
    sourceId: s.sourceId,
    organization: s.organization.en,
    documentTitle: s.documentTitle,
    url: s.url,
    publicationDate: '',
    dateAccessed: '2026-12-13',
    region: s.region,
    verificationStatus: 'needs_verification',
  };
};

const CAT = {
  organic_farming: { en: 'Organic Farming', gu: 'સજીવ ખેતી' },
  natural_farming: { en: 'Natural Farming', gu: 'પ્રાકૃતિક ખેતી' },
  sustainable_ag: { en: 'Sustainable Agriculture', gu: 'ટકાઉ ખેતી' },
  crop_rotation: { en: 'Crop Rotation', gu: 'પાક ફેરબદલી' },
  intercropping: { en: 'Intercropping', gu: 'આંતરપાક પદ્ધતિ' },
  ipm: { en: 'Integrated Pest Management', gu: 'સંકલિત જીવાત વ્યવસ્થાપન (IPM)' },
  soil_conservation: { en: 'Soil Conservation', gu: 'જમીન સંરક્ષણ' },
  water_conservation: { en: 'Water Conservation', gu: 'પાણી સંરક્ષણ' },
  vermicomposting: { en: 'Vermicomposting', gu: 'વર્મીકમ્પોસ્ટ' },
  seed_treatment: { en: 'Seed Care', gu: 'બીજ માવજત' },
  mechanization: { en: 'Farm Mechanization', gu: 'ખેત યાંત્રિકીકરણ' },
  post_harvest: { en: 'Post-Harvest Care', gu: 'લણણી પછીની સંભાળ' },
  storage: { en: 'Safe Storage', gu: 'સુરક્ષિત સંગ્રહ' },
  marketing: { en: 'Agricultural Marketing', gu: 'કૃષિ બજાર' },
  climate_resilient: { en: 'Climate-Resilient Farming', gu: 'હવામાન-સહનશીલ ખેતી' },
};

function art({ slug, cat, enTitle, guTitle, enSum, guSum, enBody, guBody, enSteps, guSteps, crops = [], src = ['icar'] }) {
  return {
    slug,
    categoryKey: cat,
    categoryLabel: CAT[cat],
    title: { en: enTitle, gu: guTitle },
    summary: { en: enSum, gu: guSum },
    content: { en: enBody, gu: guBody },
    practicalSteps: { en: enSteps, gu: guSteps },
    relatedCrops: crops,
    image: '/images/fallback-farm.svg',
    sourceRefs: src.map(ref),
  };
}

export const articlesData = [
  art({
    slug: 'soil-health-card-basics', cat: 'soil_conservation',
    enTitle: 'How to Read Your Soil Health Card', guTitle: 'સોઈલ હેલ્થ કાર્ડ કેવી રીતે સમજવું',
    enSum: 'Learn what pH, EC, organic carbon, and NPK readings mean before buying fertilizers.',
    guSum: 'ખાતર ખરીદતા પહેલાં pH, EC, સેન્દ્રિય કાર્બન અને N-P-K નું મહત્વ સમજો.',
    enBody: [
      'A Soil Health Card reports your field’s nutrient balance rather than guessing blindly.',
      'pH shows whether soil is acidic (<6.5), neutral (6.5–7.5), or alkaline (>7.5). EC indicates salt levels.',
      'Low organic carbon weakens water retention and beneficial soil microbes.',
    ],
    guBody: [
      'સોઈલ હેલ્થ કાર્ડ અંદાજને બદલે તમારા ખેતરની સાચી સ્થિતિ બતાવે છે.',
      'pH એસિડિક/તટસ્થ/ક્ષારીય સ્થિતિ અને EC ક્ષારતા દર્શાવે છે.',
      'સેન્દ્રિય કાર્બન ઓછો હોય તો ભેજ અને સૂક્ષ્મજીવો ઘટે છે.',
    ],
    enSteps: ['Collect zig-zag topsoil samples after harvest', 'Send to nearest district Soil Testing Lab', 'Follow balanced nutrient guidance'],
    guSteps: ['લણણી પછી ખેતરમાં જુદી-જુદી જગ્યાએથી નમૂના લો', 'નજીકની જમીન ચકાસણી પ્રયોગશાળામાં મોકલો', 'સંતુલિત પોષણ મુજબ આયોજન કરો'],
    src: ['shc', 'icar'],
  }),
  art({
    slug: 'drip-irrigation-benefits', cat: 'water_conservation',
    enTitle: 'Why Drip Irrigation Saves Water in Gujarat', guTitle: 'ગુજરાતમાં ટપક સિંચાઈથી પાણીની બચત કેમ થાય છે',
    enSum: 'Delivering water slowly at the root zone cuts evaporation, weeds, and electricity usage.',
    guSum: 'મૂળ પાસે ધીમે પાણી આપવાથી બાષ્પીભવન, નીંદણ અને વીજળી ખર્ચ ઘટે છે.',
    enBody: [
      'Traditional flood irrigation loses substantial water to evaporation and deep percolation beyond roots.',
      'Drip emitters keep the root zone uniformly moist while inter-row soil stays dry, reducing weeds.',
    ],
    guBody: [
      'ધોરિયા/ખુલ્લી સિંચાઈમાં ઘણું પાણી બાષ્પીભવન અને નીચે ઉતરવામાં બગડે છે.',
      'ટપક પદ્ધતિથી માત્ર મૂળ પાસે જ ભેજ રહે છે અને નીંદણ ઘટે છે.',
    ],
    enSteps: ['Check water filtration regularly to avoid clogged emitters', 'Flush lateral lines periodically', 'Combine with organic mulching'],
    guSteps: ['ડ્રિપર જામ ન થાય તે માટે ફિલ્ટર સાફ રાખો', 'સમયાંતરે લાઈનો ફ્લશ કરો', 'મલ્ચિંગ સાથે ઉપયોગ કરો'],
    crops: ['cotton', 'sugarcane', 'pomegranate', 'banana', 'onion'], src: ['fao', 'guj_agri'],
  }),
  art({
    slug: 'crop-rotation-pulse-cereal', cat: 'crop_rotation',
    enTitle: 'Crop Rotation: Pulses + Cereals', guTitle: 'પાક ફેરબદલી: કઠોળ અને અનાજ',
    enSum: 'Rotating legumes like chickpea or moong with cereals restores soil nitrogen and breaks pest cycles.',
    guSum: 'ચણા કે મગ જેવા કઠોળ સાથે અનાજની ફેરબદલીથી નાઈટ્રોજન વધે છે અને રોગ-જીવાત ઘટે છે.',
    enBody: [
      'Growing the same crop year after year builds up host-specific soil diseases such as cumin wilt or castor wilt.',
      'Legume roots host Rhizobium bacteria that capture atmospheric nitrogen naturally.',
    ],
    guBody: [
      'એકનો એક પાક સતત વાવવાથી સુકારા જેવા જમીનના રોગો વધે છે.',
      'કઠોળના મૂળમાં રાઈઝોબિયમ જીવાણુ હવામાંથી નાઈટ્રોજન જમીનમાં લાવે છે.',
    ],
    enSteps: ['Avoid repeating the same crop family in successive seasons', 'Include at least one pulse or green manure crop annually'],
    guSteps: ['એક જ કુળનો પાક સતત ન વાવો', 'વર્ષમાં એકવાર કઠોળ અથવા લીલો પડવાશ લો'],
    crops: ['chickpea', 'green-gram', 'wheat', 'groundnut', 'cumin'], src: ['icar', 'jau'],
  }),
  art({
    slug: 'ipm-non-chemical-basics', cat: 'ipm',
    enTitle: 'Integrated Pest Management (IPM) First Steps', guTitle: 'સંકલિત જીવાત વ્યવસ્થાપન (IPM) ના સરળ પગલાં',
    enSum: 'Focus on monitoring, traps, resistant varieties, and natural predators before any intervention.',
    guSum: 'કોઈપણ દવા પહેલાં નિરીક્ષણ, ટ્રેપ, પ્રતિકારક જાત અને મિત્ર કીટકોને પ્રાથમિકતા આપો.',
    enBody: [
      'Not every insect in a field is a pest — ladybirds, lacewings, spiders, and birds eat harmful pests.',
      'Sticky traps (yellow for whitefly/aphids, blue for thrips) and pheromone traps help detect pests early.',
    ],
    guBody: [
      'ખેતરમાં દેખાતી દરેક જીવાત નુકસાનકારક નથી — દાળિયા, કરોળિયા અને પક્ષીઓ મિત્ર છે.',
      'પીળા/વાદળી ચીકણા ટ્રેપ અને ફેરોમોન ટ્રેપથી જીવાતની વહેલી જાણ થાય છે.',
    ],
    enSteps: ['Walk your field weekly inspecting leaf undersides', 'Install bird perches and sticky traps', 'Keep field bunds free from weed hosts'],
    guSteps: ['અઠવાડિયે એકવાર પાનની નીચેની બાજુ તપાસો', 'પક્ષીઓ બેસવા ખીલા અને ટ્રેપ લગાવો', 'શેઢા નીંદણમુક્ત રાખો'],
    crops: ['cotton', 'tomato', 'chilli', 'chickpea', 'onion'], src: ['icar'],
  }),
  art({
    slug: 'vermicompost-home-unit', cat: 'vermicomposting',
    enTitle: 'Making Vermicompost on the Farm', guTitle: 'ખેતરમાં વર્મીકમ્પોસ્ટ કેવી રીતે બનાવવું',
    enSum: 'Turn dry crop residues and cattle dung into nutrient-rich humus using earthworms.',
    guSum: 'પાકના અવશેષો અને છાણમાંથી અળસિયાની મદદથી ઉત્તમ સેન્દ્રિય ખાતર બનાવો.',
    enBody: [
      'Vermicompost boosts soil structure, water-holding capacity, and beneficial microbial life.',
      'Earthworms thrive in shaded, cool, moderately moist beds without standing water.',
    ],
    guBody: [
      'વર્મીકમ્પોસ્ટ જમીનનું બંધારણ, ભેજ ક્ષમતા અને સૂક્ષ્મજીવો વધારે છે.',
      'અળસિયાને છાંયડો, ઠંડક અને હળવો ભેજ અનુકૂળ આવે છે.',
    ],
    enSteps: ['Build shaded bed/pit with drainage', 'Layer partially decomposed dung and dry straw', 'Maintain light moisture and harvest dark granular castings'],
    guSteps: ['છાંયડામાં પાણી નિતારવાળો બેડ બનાવો', 'અર્ધ-કોહવાયેલું છાણ અને સૂકો કચરો પાથરો', 'હળવો ભેજ જાળવો અને તૈયાર ખાતર ચાળી લો'],
    src: ['icar'],
  }),
  art({
    slug: 'mulching-summer-moisture', cat: 'water_conservation',
    enTitle: 'Organic Mulching to Reduce Evaporation', guTitle: 'બાષ્પીભવન ઘટાડવા સેન્દ્રિય મલ્ચિંગ',
    enSum: 'Covering bare soil with straw or dry leaves keeps roots cooler and saves irrigation water.',
    guSum: 'ખુલ્લી જમીનને સૂકા ઘાસ કે પાંદડાથી ઢાંકવાથી ભેજ જળવાય છે.',
    enBody: [
      'In hot Gujarat summers, bare soil loses moisture rapidly and bakes roots.',
      'A 5–8 cm dry mulch layer blocks direct sun, suppresses weeds, and decomposes into humus.',
    ],
    guBody: [
      'ગરમ ઉનાળામાં ખુલ્લી જમીનમાંથી પાણી ઝડપથી ઊડી જાય છે.',
      'સૂકા પાંદડા/ઘાસનું આવરણ તડકો રોકે છે, નીંદણ ઘટાડે છે અને ખાતર બને છે.',
    ],
    enSteps: ['Apply dry straw/trash around plant rows after irrigation', 'Keep mulch slightly away from stem base to prevent rot'],
    guSteps: ['સિંચાઈ પછી ચાસ વચ્ચે સૂકું ઘાસ પાથરો', 'થડને અડીને ન રાખો જેથી સડો ન થાય'],
    crops: ['sugarcane', 'cotton', 'banana', 'tomato', 'pomegranate'], src: ['fao', 'icar'],
  }),
  art({
    slug: 'organic-farming-transition', cat: 'organic_farming',
    enTitle: 'Building Soil Life for Organic Farming', guTitle: 'સજીવ ખેતી માટે જમીનને જીવંત બનાવવી',
    enSum: 'Transitioning to organic systems begins with compost, green manures, crop diversity, and patience.',
    guSum: 'સજીવ ખેતીની શરૂઆત કમ્પોસ્ટ, લીલો પડવાશ અને પાક વિવિધતાથી થાય છે.',
    enBody: [
      'Organic farming feeds the soil ecosystem first so healthy soil naturally feeds the crop.',
      'Abruptly stopping all inputs without organic buildup can temporarily dip yields.',
    ],
    guBody: [
      'સજીવ ખેતીમાં પહેલાં જમીનના સૂક્ષ્મજીવોને પોષણ આપવામાં આવે છે.',
      'સેન્દ્રિય તત્વો વધાર્યા વગર અચાનક બધું બંધ કરવાથી શરૂઆતમાં ઉત્પાદન ઘટી શકે છે.',
    ],
    enSteps: ['Increase FYM/compost/vermicompost gradually', 'Use biofertilizers suited to each crop', 'Maintain crop residue cover'],
    guSteps: ['છાણિયું/કમ્પોસ્ટ ખાતર ક્રમશઃ વધારો', 'પાક મુજબ જૈવિક ખાતર વાપરો', 'પાક અવશેષો જમીનમાં ભેળવો'],
    src: ['icar', 'guj_agri'],
  }),
  art({
    slug: 'intercropping-benefits', cat: 'intercropping',
    enTitle: 'Intercropping to Reduce Weather & Pest Risk', guTitle: 'જોખમ ઘટાડવા આંતરપાક પદ્ધતિ',
    enSum: 'Growing two compatible crops together improves land efficiency and natural pest balance.',
    guSum: 'બે સુસંગત પાક સાથે ઉગાડવાથી જમીનનો પૂરો ઉપયોગ અને આવકની સુરક્ષા મળે છે.',
    enBody: [
      'Pairing a tall crop with a short legume (e.g., maize + green gram or cotton + pulse) maximizes sunlight and ground cover.',
      'If weather hurts one crop, the second provides partial income protection.',
    ],
    guBody: [
      'ઊંચા પાક સાથે ટૂંકા કઠોળ વાવવાથી તડકો અને ભેજનો ઉત્તમ ઉપયોગ થાય છે.',
      'હવામાન બગડે તો પણ એક પાકથી આર્થિક ટેકો રહે છે.',
    ],
    enSteps: ['Choose crops with different root depths and growth durations', 'Ensure spacing allows airflow and easy weeding'],
    guSteps: ['જુદી ઊંડાઈના મૂળવાળા પાક પસંદ કરો', 'હવા અને નીંદામણ માટે યોગ્ય અંતર રાખો'],
    crops: ['cotton', 'maize', 'green-gram', 'groundnut', 'pigeon-pea'], src: ['icar', 'jau'],
  }),
  art({
    slug: 'safe-grain-storage', cat: 'storage',
    enTitle: 'Safe Post-Harvest Drying & Storage', guTitle: 'લણણી પછી અનાજની સુરક્ષિત સૂકવણી અને સંગ્રહ',
    enSum: 'Drying grains completely before storing prevents mould, aflatoxin, and storage insects.',
    guSum: 'અનાજ પૂર્ણ સૂકવીને સંગ્રહ કરવાથી ફૂગ અને જીવાતથી રક્ષણ મળે છે.',
    enBody: [
      'Moisture trapped in groundnut pods, wheat, or pulses causes heating, mould growth, and quality loss.',
      'Cleaning storage rooms and raising sacks on wooden pallets keeps dampness away.',
    ],
    guBody: [
      'મગફળી કે અનાજમાં ભેજ રહી જાય તો ફૂગ અને બગાડ થાય છે.',
      'ભોંયથી ઊંચે લાકડાના પાટિયા પર કોથળા રાખવાથી ભેજ લાગતો નથી.',
    ],
    enSteps: ['Sun-dry produce on clean tarpaulin/floor', 'Cool before bagging', 'Store in clean dry sealed bins/sacks off the floor'],
    guSteps: ['સાફ તાડપત્રી પર પૂરતું સૂકવો', 'ઠંડું પડે પછી જ ભરો', 'ભોંયથી ઊંચે સૂકી જગ્યાએ સંગ્રહો'],
    crops: ['groundnut', 'wheat', 'chickpea', 'cumin', 'bajra'], src: ['icar'],
  }),
  art({
    slug: 'farm-pond-rainwater', cat: 'climate_resilient',
    enTitle: 'Farm Ponds for Drought Resilience', guTitle: 'દુષ્કાળ સામે રક્ષણ માટે ખેત-તલાવડી',
    enSum: 'Capturing monsoon runoff in small farm ponds gives life-saving water during dry spells.',
    guSum: 'ચોમાસાનું વહી જતું પાણી સંગ્રહી સૂકા સમયમાં જીવનરક્ષક સિંચાઈ મેળવો.',
    enBody: [
      'Erratic rainfall means dry gaps during critical flowering or pod-filling stages can sharply cut harvests.',
      'A lined or clay-packed farm pond stores runoff locally and also helps recharge nearby wells.',
    ],
    guBody: [
      'વરસાદ ખેંચાય ત્યારે ફૂલ કે ડોડવા બંધાવાના સમયે પાક બચાવવા ખેત-તલાવડી વરદાનરૂપ બને છે.',
      'તેનાથી આસપાસના કૂવા-બોર પણ રિચાર્જ થાય છે.',
    ],
    enSteps: ['Locate pond along natural gentle field slope', 'Build silt trap at inlet', 'Pair stored water with drip/sprinkler irrigation'],
    guSteps: ['ખેતરના કુદરતી ઢાળ પર બનાવો', 'પાણી આવવાના રસ્તે કાંપ અટકાવવાની વ્યવસ્થા કરો', 'ટપક/ફુવારા સાથે પાણી વાપરો'],
    src: ['fao', 'jau', 'guj_agri'],
  }),
  art({
    slug: 'seed-selection-quality', cat: 'seed_treatment',
    enTitle: 'Choosing Certified Seeds for Better Germination', guTitle: 'સારા ઉગાવા માટે પ્રમાણિત બિયારણની પસંદગી',
    enSum: 'Healthy, uniform germination begins with clean, certified, climate-suited seed varieties.',
    guSum: 'મજબૂત પાકની શરૂઆત સાફ, પ્રમાણિત અને વિસ્તારને અનુકૂળ બિયારણથી થાય છે.',
    enBody: [
      'Using damaged, damp, or uncertified seeds lowers germination and can introduce seed-borne diseases.',
      'Check variety suitability for your district, soil, and season before purchasing.',
    ],
    guBody: [
      'ભેજવાળું કે અપ્રમાણિત બિયારણ ઓછો ઉગાવો અને રોગ લાવી શકે છે.',
      'ખરીદતા પહેલાં તમારા જિલ્લા અને ઋતુને અનુકૂળ જાત તપાસો.',
    ],
    enSteps: ['Buy sealed certified bags with valid label & lot info', 'Store in cool dry place before sowing', 'Test a small germination sample if using saved seed'],
    guSteps: ['સીલબંધ પ્રમાણિત થેલી જ ખરીદો', 'વાવેતર પહેલાં સૂકી જગ્યાએ રાખો', 'ઘરનું બિયારણ હોય તો નાની ઉગાવો ચકાસણી કરો'],
    src: ['icar'],
  }),
  art({
    slug: 'natural-farming-principles', cat: 'natural_farming',
    enTitle: 'Core Principles of Natural Farming', guTitle: 'પ્રાકૃતિક ખેતીના મૂળભૂત સિદ્ધાંતો',
    enSum: 'Minimize soil disturbance, maintain living soil cover, diversify crops, and recycle local biomass.',
    guSum: 'જમીનને ઢાંકેલી રાખો, પાક વિવિધતા અપનાવો અને સ્થાનિક સેન્દ્રિય સંસાધનોનો ઉપયોગ કરો.',
    enBody: [
      'Natural farming emphasizes indigenous biological inputs, minimal external expenditure, and healthy soil food webs.',
      'Mulching, intercropping, and rainwater retention work together to build long-term resilience.',
    ],
    guBody: [
      'પ્રાકૃતિક ખેતીમાં ઓછા બાહ્ય ખર્ચે જમીનના સૂક્ષ્મજીવો અને કુદરતી ચક્રને મજબૂત બનાવાય છે.',
      'આચ્છાદન (મલ્ચિંગ), આંતરપાક અને પાણી સંગ્રહ તેનો આધાર છે.',
    ],
    enSteps: ['Keep soil covered with mulch or cover crops', 'Use local cow-based compost & bio-cultures', 'Diversify crops across seasons'],
    guSteps: ['જમીનને મલ્ચિંગ કે કવર ક્રોપથી ઢાંકો', 'દેશી ગાય આધારિત સેન્દ્રિય ખાતર વાપરો', 'જુદી-જુદી ઋતુમાં વિવિધ પાક લો'],
    src: ['guj_agri', 'icar'],
  }),
  art({
    slug: 'apmc-enam-marketing', cat: 'marketing',
    enTitle: 'Understanding APMC, Modal Price & eNAM', guTitle: 'APMC, મોડલ ભાવ અને eNAM ની સમજ',
    enSum: 'Learn what minimum, maximum, and modal prices mean when selling farm produce.',
    guSum: 'ઉપજ વેચતી વખતે લઘુત્તમ, મહત્તમ અને મોડલ (સરેરાશ) ભાવનો અર્થ સમજો.',
    enBody: [
      'Modal price is the price at which the highest quantity of a commodity was traded in that mandi on a reporting date.',
      'Clean, graded, uniformly dried produce generally receives stronger bidding than mixed damp lots.',
    ],
    guBody: [
      'મોડલ ભાવ એટલે જે ભાવે બજારમાં સૌથી વધુ માલનો વેપાર થયો હોય.',
      'સાફ, સૂકો અને ગ્રેડિંગ કરેલો માલ હંમેશા વધુ સારો ભાવ મેળવે છે.',
    ],
    enSteps: ['Compare prices across nearby mandis using official AGMARKNET/eNAM portals', 'Grade and dry produce properly before bringing to mandi'],
    guSteps: ['AGMARKNET/eNAM પરથી નજીકના બજારોના ભાવ સરખાવો', 'માલ સાફ અને ગ્રેડિંગ કરીને બજારમાં લઈ જાઓ'],
    src: ['agmarknet', 'enam'],
  }),
  art({
    slug: 'onion-curing-post-harvest', cat: 'post_harvest',
    enTitle: 'Proper Shade Curing for Onion & Garlic', guTitle: 'ડુંગળી અને લસણની છાંયડામાં યોગ્ય સૂકવણી',
    enSum: 'Curing after harvest seals the neck and skin, sharply extending storage life.',
    guSum: 'લણણી પછી છાંયડામાં સૂકવવાથી ડુંગળી-લસણ લાંબા સમય સુધી બગડતા નથી.',
    enBody: [
      'Direct harsh sun immediately after pulling can cause sunscald on bulbs.',
      'Letting bulbs cure in airy shade helps outer skins tighten and prevents neck rot.',
    ],
    guBody: [
      'ઉપાડ્યા પછી સીધા તડકામાં રાખવાથી ગાંઠ પર ડાઘ પડી શકે છે.',
      'હવાઉજાસવાળા છાંયડામાં સૂકવવાથી છાલ મજબૂત બને છે.',
    ],
    enSteps: ['Stop irrigation gradually before harvest', 'Cure in windrows/shade until necks dry tightly', 'Sort out damaged bulbs before storage'],
    guSteps: ['લણણી પહેલાં પાણી બંધ કરો', 'ડાંખળા સુકાય ત્યાં સુધી છાંયડામાં સૂકવો', 'સંગ્રહતા પહેલાં બગડેલી ગાંઠો અલગ કરો'],
    crops: ['onion', 'garlic'], src: ['jau', 'icar'],
  }),
  art({
    slug: 'precision-mechanization', cat: 'mechanization',
    enTitle: 'Benefits of Timely Farm Mechanization', guTitle: 'સમયસર ખેત યાંત્રિકીકરણના ફાયદા',
    enSum: 'Seed drills, inter-cultivators, and sprayers save labour time and improve sowing uniformity.',
    guSum: 'સીડ ડ્રિલ અને આંતરખેડના ઓજારો સમય બચાવે છે અને એકસરખું વાવેતર આપે છે.',
    enBody: [
      'Using calibrated seed drills gives uniform depth and spacing, leading to healthier crop stands.',
      'Check Gujarat’s i-Khedut portal for active equipment assistance windows.',
    ],
    guBody: [
      'સીડ ડ્રિલથી બીજ યોગ્ય ઊંડાઈ અને અંતરે પડતાં ઉગાવો એકસરખો મળે છે.',
      'ખેત ઓજાર સહાય માટે i-Khedut પોર્ટલ તપાસો.',
    ],
    enSteps: ['Maintain blades, belts, and calibration before each season', 'Consider shared custom hiring centres for expensive machines'],
    guSteps: ['દરેક ઋતુ પહેલાં ઓજારોની જાળવણી કરો', 'મોંઘા સાધનો માટે ભાડેથી સેવાનો ઉપયોગ કરો'],
    src: ['ikhedut', 'icar'],
  }),
];
