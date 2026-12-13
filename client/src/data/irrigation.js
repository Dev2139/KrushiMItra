export const irrigationData = [
  {
    cropSlug: 'cotton',
    cropName: { en: 'Cotton', gu: 'કપાસ' },
    waterRequirementLevel: 'medium',
    generalWaterNeed: {
      en: 'Moderate total water requirement. Avoid standing water at roots while ensuring moisture during flowering and boll formation.',
      gu: 'મધ્યમ પાણીની જરૂરિયાત. મૂળ પાસે પાણી ભરાવા ન દો, પરંતુ ફૂલ અને ઝીંડવા બંધાતા સમયે ભેજ જાળવો.',
    },
    criticalStages: {
      en: ['Flowering stage', 'Boll formation stage', 'Boll development stage'],
      gu: ['ફૂલ આવવાનો તબક્કો', 'ઝીંડવા બંધાવાનો તબક્કો', 'ઝીંડવા વિકાસનો તબક્કો'],
    },
    suitableMethods: {
      en: ['Drip irrigation (saves water and boosts uniformity)', 'Alternate furrow irrigation'],
      gu: ['ટપક સિંચાઈ (પાણી બચાવે અને સમાન ભેજ આપે)', 'એકાંતરે ચાસ પદ્ધતિ'],
    },
    conservationTips: {
      en: ['Use straw or plastic mulching between rows', 'Irrigate early morning or evening to cut evaporation'],
      gu: ['ચાસ વચ્ચે સૂકા ઘાસનું મલ્ચિંગ કરો', 'બાષ્પીભવન ઘટાડવા સવારે કે સાંજે પાણી આપો'],
    },
    overwateringSigns: {
      en: ['Yellowing lower leaves', 'Excessive leafy growth with shedding flowers/bolls', 'Root rot in heavy clay patches'],
      gu: ['નીચેના પાન પીળા પડવા', 'ફૂલ-ઝીંડવા ખરી પડવા', 'કાળી જમીનમાં મૂળ સડવા'],
    },
    underwateringSigns: {
      en: ['Mid-day drooping that does not recover overnight', 'Small, prematurely opening bolls'],
      gu: ['સાંજે પણ છોડ મુરઝાયેલો રહેવો', 'ઝીંડવા નાના રહી વહેલા ખુલી જવા'],
    },
    typicalDepthMm: 50,
    source: 'ICAR / KVK Gujarat Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'groundnut',
    cropName: { en: 'Groundnut', gu: 'મગફળી' },
    waterRequirementLevel: 'medium',
    generalWaterNeed: {
      en: 'Needs moist, loose topsoil especially during pegging and pod development. Sensitive to waterlogging.',
      gu: 'સૂયા ઉતરવાના અને ડોડવા બંધાવાના સમયે ભેજવાળી ભરભરી જમીન જરૂરી છે. પાણી ભરાવું નુકસાનકારક છે.',
    },
    criticalStages: {
      en: ['Flowering', 'Pegging (gynophore entry)', 'Pod filling'],
      gu: ['ફૂલ આવવાનો સમય', 'સૂયા જમીનમાં ઉતરવાનો સમય', 'ડોડવા ભરાવાનો સમય'],
    },
    suitableMethods: {
      en: ['Sprinkler irrigation (ideal for sandy/loamy groundnut)', 'Drip irrigation'],
      gu: ['ફુવારા સિંચાઈ (રેતાળ/ગોરાડુ જમીન માટે ઉત્તમ)', 'ટપક સિંચાઈ'],
    },
    conservationTips: {
      en: ['Maintain loose soil surface with inter-cultivation', 'Stop irrigation before harvest so pods separate cleanly'],
      gu: ['આંતરખેડથી જમીન ભરભરી રાખો', 'લણણી પહેલાં પાણી બંધ કરો જેથી ડોડવા સાફ નીકળે'],
    },
    overwateringSigns: {
      en: ['Pale yellow plants', 'Collar or pod rot in soil', 'Fungal leaf spot outbreaks'],
      gu: ['છોડ પીળા પડવા', 'મૂળ કે ડોડવાનો સડો', 'પાન પર ફૂગના ડાઘ વધવા'],
    },
    underwateringSigns: {
      en: ['Hard soil surface stopping pegs from entering', 'Shrivelled kernels inside pods'],
      gu: ['જમીન કઠણ થવાથી સૂયા ઉતરતા અટકવા', 'ડોડવામાં દાણા ચીમળાઈ જવા'],
    },
    typicalDepthMm: 40,
    source: 'Junagadh Agricultural University Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'wheat',
    cropName: { en: 'Wheat', gu: 'ઘઉં' },
    waterRequirementLevel: 'medium',
    generalWaterNeed: {
      en: 'Requires timely light-to-medium irrigation during cool winter growth stages, especially crown root initiation.',
      gu: 'શિયાળામાં મહત્વના તબક્કાઓમાં સમયસર હળવીથી મધ્યમ સિંચાઈ જરૂરી છે.',
    },
    criticalStages: {
      en: ['Crown Root Initiation (CRI)', 'Tillering', 'Flowering', 'Grain filling (milking/dough)'],
      gu: ['મુગટ મૂળ અવસ્થા (CRI)', 'પીલા ફૂટવાનો સમય', 'ફૂલ / કંટી અવસ્થા', 'દાણા ભરાવાનો સમય'],
    },
    suitableMethods: {
      en: ['Border strip irrigation', 'Sprinkler irrigation (saves water on sandy soils)'],
      gu: ['ક્યારા પદ્ધતિ', 'ફુવારા સિંચાઈ (રેતાળ જમીનમાં પાણી બચાવે)'],
    },
    conservationTips: {
      en: ['Level the field before sowing for uniform water flow', 'Avoid watering during strong winds at grain ripening'],
      gu: ['વાવેતર પહેલાં જમીન સમતળ કરો', 'પાક પાકતી વખતે ભારે પવનમાં પાણી ન આપો'],
    },
    overwateringSigns: {
      en: ['Yellowish patches in low spots', 'Crop lodging (falling over)'],
      gu: ['નીચાણવાળી જગ્યાએ પાક પીળો પડવો', 'છોડ ઢળી પડવા'],
    },
    underwateringSigns: {
      en: ['Leaf rolling in afternoon', 'Fewer tillers and shrivelled grains'],
      gu: ['બપોરે પાન વળી જવા', 'પીલા ઓછા ફૂટવા અને દાણા બારીક રહેવા'],
    },
    typicalDepthMm: 50,
    source: 'ICAR-IIWBR Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'rice',
    cropName: { en: 'Rice (Paddy)', gu: 'ડાંગર' },
    waterRequirementLevel: 'high',
    generalWaterNeed: {
      en: 'High water requirement crop, though keeping fields constantly flooded is not always needed after establishment.',
      gu: 'વધુ પાણીની જરૂર ધરાવતો પાક. જોકે રોપણી પછી હંમેશા ઊંડું પાણી ભરી રાખવું જરૂરી નથી.',
    },
    criticalStages: {
      en: ['Transplanting & establishment', 'Active tillering', 'Panicle initiation & flowering'],
      gu: ['રોપણી અને સ્થાપન', 'પીલા ફૂટવાનો સમય', 'કંટી અને ફૂલ અવસ્થા'],
    },
    suitableMethods: {
      en: ['Alternate Wetting and Drying (AWD)', 'Bunded check basin irrigation'],
      gu: ['એકાંતરે ભીનું-સૂકું (AWD) પદ્ધતિ', 'પાળાવાળા ક્યારા'],
    },
    conservationTips: {
      en: ['Use AWD technique to cut water usage without stressing plants', 'Strengthen field bunds to prevent seepage loss'],
      gu: ['AWD પદ્ધતિથી પાણીની બચત કરો', 'પાળા મજબૂત રાખી પાણીનું ઝમણ અટકાવો'],
    },
    overwateringSigns: {
      en: ['Poor root aeration and dark rotten roots in stagnant fields', 'Wasted water and fertilizer runoff'],
      gu: ['બંધિયાર પાણીમાં મૂળ સડવા', 'પાણી અને ખાતરનો બગાડ'],
    },
    underwateringSigns: {
      en: ['Deep soil cracks during flowering', 'White unfilled panicles'],
      gu: ['ફૂલ સમયે જમીનમાં ઊંડી તિરાડો', 'ખાલી સફેદ કંટી'],
    },
    typicalDepthMm: 60,
    source: 'ICAR-NRRI Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'bajra',
    cropName: { en: 'Bajra (Pearl Millet)', gu: 'બાજરી' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Very drought-tolerant crop needing minimal supplemental water during dry spells.',
      gu: 'ખૂબ જ ઓછા પાણીએ થતો દુષ્કાળ સહનશીલ પાક.',
    },
    criticalStages: {
      en: ['Tillering', 'Booting / earhead emergence', 'Grain filling'],
      gu: ['પીલા ફૂટવાનો સમય', 'ડૂંડા નીકળવાનો સમય', 'દાણા ભરાવાનો સમય'],
    },
    suitableMethods: {
      en: ['Sprinkler irrigation', 'Rainfed with moisture conservation'],
      gu: ['ફુવારા સિંચાઈ', 'વરસાદ આધારિત ભેજ સંગ્રહ'],
    },
    conservationTips: {
      en: ['Harvest rainwater in farm ponds', 'Use mulch and wide spacing in dry areas'],
      gu: ['ખેત-તલાવડીમાં વરસાદી પાણી સંગ્રહો', 'સૂકા વિસ્તારોમાં મલ્ચિંગ કરો'],
    },
    overwateringSigns: {
      en: ['Root suffocation and downy mildew risk', 'Weak stems lodging easily'],
      gu: ['મૂળને નુકસાન અને ફૂગનો ખતરો', 'છોડ ઢળી પડવા'],
    },
    underwateringSigns: {
      en: ['Leaves folding tightly', 'Poor seed setting in earheads'],
      gu: ['પાન સંકોચાઈ જવા', 'ડૂંડામાં દાણા ઓછા બેસવા'],
    },
    typicalDepthMm: 35,
    source: 'ICAR Millet Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'maize',
    cropName: { en: 'Maize (Corn)', gu: 'મકાઈ' },
    waterRequirementLevel: 'medium',
    generalWaterNeed: {
      en: 'Sensitive to both drought during tasseling and standing water at any stage.',
      gu: 'ચમરી આવવાના સમયે પાણીની અછત અને કોઈપણ સમયે પાણી ભરાવવું મકાઈ માટે નુકસાનકારક છે.',
    },
    criticalStages: {
      en: ['Knee-high stage', 'Tasseling & silking', 'Grain filling'],
      gu: ['ઘૂંટણ સમા ઊંચાઈનો તબક્કો', 'ચમરી અને મોગરા અવસ્થા', 'દાણા ભરાવાનો તબક્કો'],
    },
    suitableMethods: {
      en: ['Furrow irrigation', 'Drip irrigation'],
      gu: ['ચાસ પદ્ધતિ', 'ટપક સિંચાઈ'],
    },
    conservationTips: {
      en: ['Keep furrows clear for quick drainage of heavy rain', 'Mulch between rows in summer/Rabi'],
      gu: ['ભારે વરસાદમાં પાણી નીકળી જાય તેવી ચાસ રાખો', 'મલ્ચિંગથી ભેજ બચાવો'],
    },
    overwateringSigns: {
      en: ['Yellow leaves near bottom', 'Stunted pale plants in wet pockets'],
      gu: ['નીચેના પાન પીળા પડવા', 'ભીના વિસ્તારમાં છોડની વૃદ્ધિ અટકવી'],
    },
    underwateringSigns: {
      en: ['Rolling leaves by late morning', 'Poorly filled cob tips'],
      gu: ['સવાર પછી પાન વળી જવા', 'ડોડાના છેડે દાણા ન ભરાવા'],
    },
    typicalDepthMm: 45,
    source: 'ICAR-IIMR Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'castor',
    cropName: { en: 'Castor', gu: 'એરંડા' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Deep-rooted hardy crop that tolerates dry spells well but benefits from scheduled moisture at spike development.',
      gu: 'ઊંડા મૂળવાળો સહનશીલ પાક, પરંતુ લૂમ બંધાવાના સમયે યોગ્ય ભેજથી સારી વૃદ્ધિ થાય છે.',
    },
    criticalStages: {
      en: ['Primary spike development', 'Secondary branching & capsule filling'],
      gu: ['મુખ્ય લૂમ વિકાસ', 'બીજી ડાળીઓ અને કેપ્સ્યુલ ભરાવાનો સમય'],
    },
    suitableMethods: {
      en: ['Drip irrigation (very effective for wide spacing)', 'Furrow irrigation'],
      gu: ['ટપક સિંચાઈ (પહોળા અંતર માટે ઉત્તમ)', 'ચાસ પદ્ધતિ'],
    },
    conservationTips: {
      en: ['Combine drip irrigation with inter-row mulch'],
      gu: ['ટપક સિંચાઈ સાથે મલ્ચિંગનો ઉપયોગ કરો'],
    },
    overwateringSigns: {
      en: ['Higher risk of wilt and root rot', 'Excessive vegetative height'],
      gu: ['સુકારો અને મૂળ સડાનો ખતરો વધે', 'માત્ર પાંદડાની વૃદ્ધિ વધે'],
    },
    underwateringSigns: {
      en: ['Dropping flowers and smaller capsules'],
      gu: ['ફૂલ ખરી પડવા અને દાણા નાના રહેવા'],
    },
    typicalDepthMm: 40,
    source: 'SDAU / ICAR Reference',
    isDemo: true,
  },
  {
    cropSlug: 'cumin',
    cropName: { en: 'Cumin (Jeera)', gu: 'જીરું' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Very low water requirement. Over-irrigation causes severe fungal blight and wilt.',
      gu: 'ખૂબ ઓછા પાણીની જરૂરિયાત. વધુ પાણી આપવાથી કાળિયો અને સુકારો રોગ લાગે છે.',
    },
    criticalStages: {
      en: ['Germination (very light irrigation)', 'Branching', 'Flowering / seed setting'],
      gu: ['ઉગાવો (ખૂબ હળવું પાણી)', 'ડાળીઓ ફૂટવાનો સમય', 'ફૂલ અને દાણા બંધાવાનો સમય'],
    },
    suitableMethods: {
      en: ['Light bed irrigation', 'Drip or micro-sprinkler where feasible'],
      gu: ['હળવી ક્યારા સિંચાઈ', 'ટપક અથવા માઈક્રો-સ્પ્રિંકલર'],
    },
    conservationTips: {
      en: ['Never irrigate during cloudy or foggy weather'],
      gu: ['વાદળછાયા કે ધુમ્મસવાળા હવામાનમાં પાણી બિલકુલ ન આપો'],
    },
    overwateringSigns: {
      en: ['Sudden wilting in patches', 'Dark blight spots spreading quickly'],
      gu: ['જગ્યાએ જગ્યાએ છોડ મુરઝાઈ જવા', 'કાળા ડાઘ ઝડપથી ફેલાવા'],
    },
    underwateringSigns: {
      en: ['Uneven germination', 'Light shrivelled seeds'],
      gu: ['અસમાન ઉગાવો', 'હલકા અને ચીમળાયેલા દાણા'],
    },
    typicalDepthMm: 30,
    source: 'SDAU Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'mustard',
    cropName: { en: 'Mustard', gu: 'રાઈ' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Requires minimal winter irrigation — ideal for water-scarce Rabi zones.',
      gu: 'શિયાળામાં ખૂબ ઓછી સિંચાઈથી ઉગતો ઉત્તમ તેલીબિયાં પાક.',
    },
    criticalStages: {
      en: ['Pre-flowering / rosette', 'Pod formation'],
      gu: ['ફૂલ આવતા પહેલાં', 'શીંગો બંધાવાના સમયે'],
    },
    suitableMethods: {
      en: ['Border strip / furrow', 'Sprinkler irrigation'],
      gu: ['ક્યારા / ચાસ પદ્ધતિ', 'ફુવારા સિંચાઈ'],
    },
    conservationTips: {
      en: ['Utilize residual monsoon moisture through timely sowing'],
      gu: ['સમયસર વાવેતર કરી જમીનના કુદરતી ભેજનો લાભ લો'],
    },
    overwateringSigns: {
      en: ['White rust and aphid buildup in damp crops', 'Stem lodging'],
      gu: ['વધુ ભેજથી સફેદ ગેરુ અને મોલો વધે', 'છોડ ઢળી પડવા'],
    },
    underwateringSigns: {
      en: ['Early flower drop and fewer pods'],
      gu: ['ફૂલ વહેલા ખરી પડવા અને શીંગો ઓછી બેસવી'],
    },
    typicalDepthMm: 35,
    source: 'ICAR-DRMR Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'chickpea',
    cropName: { en: 'Chickpea (Gram)', gu: 'ચણા' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Grows largely on conserved winter soil moisture with only light supplemental irrigation if needed.',
      gu: 'જમીનના સંગ્રહાયેલા ભેજ પર ઉગતો પાક; જરૂર હોય ત્યારે જ હળવું પાણી આપવું.',
    },
    criticalStages: {
      en: ['Branching', 'Pod formation'],
      gu: ['ડાળીઓ ફૂટતી વખતે', 'પોપટા બંધાતી વખતે'],
    },
    suitableMethods: {
      en: ['Sprinkler irrigation', 'Light furrow irrigation'],
      gu: ['ફુવારા સિંચાઈ', 'હળવી ચાસ પદ્ધતિ'],
    },
    conservationTips: {
      en: ['Avoid heavy irrigation during peak flowering'],
      gu: ['ફૂલ આવવાના સમયે ભારે પાણી ન આપો'],
    },
    overwateringSigns: {
      en: ['Excess leaf growth with poor pod set', 'Wilt and root rot'],
      gu: ['માત્ર પાંદડા વધે અને પોપટા ઓછા બેસે', 'સુકારો અને મૂળનો સડો'],
    },
    underwateringSigns: {
      en: ['Stunted plants with small dry pods'],
      gu: ['છોડ નાના રહે અને પોપટા સૂકાઈ જાય'],
    },
    typicalDepthMm: 35,
    source: 'ICAR-IIPR Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'sugarcane',
    cropName: { en: 'Sugarcane', gu: 'શેરડી' },
    waterRequirementLevel: 'high',
    generalWaterNeed: {
      en: 'Long-duration, high water-demand crop. Drip irrigation makes a major difference in conservation.',
      gu: 'લાંબા ગાળાનો અને વધુ પાણી માંગતો પાક. ટપક સિંચાઈથી પાણીની મોટી બચત થાય છે.',
    },
    criticalStages: {
      en: ['Germination', 'Tillering / formative stage', 'Grand growth stage'],
      gu: ['ઉગાવો', 'પીલા ફૂટવાનો સમય', 'મુખ્ય વૃદ્ધિનો તબક્કો'],
    },
    suitableMethods: {
      en: ['Drip irrigation (strongly recommended)', 'Furrow irrigation with trash mulching'],
      gu: ['ટપક સિંચાઈ (ખાસ ભલામણ)', 'પાળા-ચાસ અને સૂકા પાનનું મલ્ચિંગ'],
    },
    conservationTips: {
      en: ['Use sugarcane trash mulch to cut evaporation', 'Skip irrigation 2–3 weeks before harvest'],
      gu: ['શેરડીની પતરી (સૂકા પાન) નું મલ્ચિંગ કરો', 'કાપણીના ૨–૩ અઠવાડિયા પહેલાં પાણી બંધ કરો'],
    },
    overwateringSigns: {
      en: ['Waterlogging turns leaves yellow and encourages red rot'],
      gu: ['પાણી ભરાવાથી પાન પીળા પડે અને લાલ સડો વધે'],
    },
    underwateringSigns: {
      en: ['Short internodes and rolled leaves during summer heat'],
      gu: ['ઉનાળામાં પાન વળી જવા અને સાંઠાની ગાંઠો ટૂંકી રહેવી'],
    },
    typicalDepthMm: 60,
    source: 'NAU / ICAR-SBI Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'sesame',
    cropName: { en: 'Sesame (Til)', gu: 'તલ' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Short-duration, low-water crop that dislikes stagnant soil moisture.',
      gu: 'ટૂંકા ગાળાનો અને ઓછા પાણીનો પાક. ભરાયેલું પાણી બિલકુલ સહન કરતો નથી.',
    },
    criticalStages: {
      en: ['Flowering', 'Capsule development'],
      gu: ['ફૂલ અવસ્થા', 'બેડકી વિકાસ અવસ્થા'],
    },
    suitableMethods: {
      en: ['Rainfed / light furrow', 'Sprinkler irrigation in summer'],
      gu: ['વરસાદ આધારિત / હળવી ચાસ', 'ઉનાળામાં ફુવારા સિંચાઈ'],
    },
    conservationTips: {
      en: ['Keep soil surface well drained and weed-free'],
      gu: ['જમીનમાં પાણી નિતાર સારો રાખો અને નીંદણ દૂર કરો'],
    },
    overwateringSigns: {
      en: ['Rapid yellowing, drooping, and stem/root rot'],
      gu: ['પાન ઝડપથી પીળા પડી મૂળ-થડ સડવા'],
    },
    underwateringSigns: {
      en: ['Wilting buds and tiny light capsules'],
      gu: ['કળીઓ મુરઝાવવી અને બેડકી નાની રહેવી'],
    },
    typicalDepthMm: 35,
    source: 'ICAR Oilseeds Reference',
    isDemo: true,
  },
  {
    cropSlug: 'onion',
    cropName: { en: 'Onion', gu: 'ડુંગળી' },
    waterRequirementLevel: 'medium',
    generalWaterNeed: {
      en: 'Shallow root system needs frequent, light irrigation rather than heavy soaking.',
      gu: 'છીછરા મૂળ હોવાથી ભારે પાણીને બદલે વારંવાર હળવી સિંચાઈ જરૂરી છે.',
    },
    criticalStages: {
      en: ['Transplanting & establishment', 'Bulb initiation & enlargement'],
      gu: ['રોપણી અને સ્થાપન', 'ગાંઠ બંધાવા અને મોટી થવાનો સમય'],
    },
    suitableMethods: {
      en: ['Drip irrigation (keeps foliage dry and cuts fungal risk)', 'Sprinkler'],
      gu: ['ટપક સિંચાઈ (પાંદડા સૂકા રહેતા ફૂગ ઘટે છે)', 'ફુવારા પદ્ધતિ'],
    },
    conservationTips: {
      en: ['Stop irrigation gradually before harvest so bulbs cure and store better'],
      gu: ['લણણી પહેલાં પાણી બંધ કરવાથી ડુંગળી સારી સંગ્રહાય છે'],
    },
    overwateringSigns: {
      en: ['Bulb rot and purple blotch outbreaks'],
      gu: ['ગાંઠ સડવી અને જાંબલી ડાઘ વધવા'],
    },
    underwateringSigns: {
      en: ['Dry leaf tips and small, split bulbs'],
      gu: ['પાનના છેડા સૂકાવા અને ગાંઠ નાની રહેવી'],
    },
    typicalDepthMm: 30,
    source: 'ICAR-DOGR Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'potato',
    cropName: { en: 'Potato', gu: 'બટાટા' },
    waterRequirementLevel: 'medium',
    generalWaterNeed: {
      en: 'Needs steady, even soil moisture without waterlogging for smooth tuber growth.',
      gu: 'સારા અને એકસરખા બટાટા માટે ભેજનું સંતુલન ખૂબ જરૂરી છે.',
    },
    criticalStages: {
      en: ['Sprouting & early growth', 'Stolon & tuber initiation', 'Tuber bulking'],
      gu: ['ઉગાવો', 'કંદ બંધાવાની શરૂઆત', 'કંદ મોટા થવાનો સમય'],
    },
    suitableMethods: {
      en: ['Drip irrigation on ridges', 'Sprinkler irrigation'],
      gu: ['પાળા પર ટપક સિંચાઈ', 'ફુવારા સિંચાઈ'],
    },
    conservationTips: {
      en: ['Avoid evening overhead watering during foggy winter periods'],
      gu: ['ધુમ્મસવાળા શિયાળામાં સાંજે ઉપરથી પાણી ન આપો'],
    },
    overwateringSigns: {
      en: ['Blight risk and rotting tubers in wet furrows'],
      gu: ['બ્લાઈટ રોગ અને ભીના ચાસમાં બટાટા સડવા'],
    },
    underwateringSigns: {
      en: ['Knobby or cracked uneven tubers'],
      gu: ['બટાટામાં તિરાડો અને અસમાન આકાર'],
    },
    typicalDepthMm: 40,
    source: 'ICAR-CPRI Educational Reference',
    isDemo: true,
  },
  {
    cropSlug: 'green-gram',
    cropName: { en: 'Green Gram (Moong)', gu: 'મગ' },
    waterRequirementLevel: 'low',
    generalWaterNeed: {
      en: 'Short-duration pulse requiring low water; sensitive to standing water.',
      gu: 'ટૂંકા ગાળાનો ઓછા પાણીનો કઠોળ પાક; પાણી ભરાવાથી નુકસાન થાય છે.',
    },
    criticalStages: {
      en: ['Flowering', 'Pod filling'],
      gu: ['ફૂલ આવવાનો સમય', 'શીંગ ભરાવાનો સમય'],
    },
    suitableMethods: {
      en: ['Sprinkler irrigation', 'Light furrow irrigation'],
      gu: ['ફુવારા સિંચાઈ', 'હળવી ચાસ પદ્ધતિ'],
    },
    conservationTips: {
      en: ['Ideal short crop between major seasons to conserve resources'],
      gu: ['બે મુખ્ય પાક વચ્ચે ઓછા પાણીએ લઈ શકાય તેવો ઉત્તમ પાક'],
    },
    overwateringSigns: {
      en: ['Excess leafiness with few pods', 'Root rot in heavy soils'],
      gu: ['માત્ર પાંદડા વધે અને શીંગો ઓછી બેસે', 'મૂળનો સડો'],
    },
    underwateringSigns: {
      en: ['Flower drop and shrivelled pods'],
      gu: ['ફૂલ ખરી પડવા અને શીંગો સૂકાવી'],
    },
    typicalDepthMm: 30,
    source: 'ICAR-IIPR Educational Reference',
    isDemo: true,
  },
];
