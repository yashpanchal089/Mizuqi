export interface FAQItem {
  id: string;
  category: 'General' | 'Ionization' | 'Purification' | 'Service & Installation';
  question: string;
  answer: string;
}

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is a water ionizer?',
    answer:
      'A water ionizer is an appliance that uses the process of electrolysis, changing the structure of water at the molecular level to simultaneously create antioxidant-rich ionized alkaline water and an oxidizing ionized acidic stream. Water ionization (electrolysis) concentrates alkaline and acidic minerals by separating hydrogen and oxygen ions—offering an electron-rich alkaline medium for drinking and an oxidizing acidic stream for external antibacterial and cleansing uses.',
  },
  {
    id: 'faq-2',
    category: 'Ionization',
    question: 'What is Alkaline Ionized Water (AIW)?',
    answer:
      'Through electrolysis, the water ionizer separates hydrogen ions and natural minerals into two distinct streams: Alkaline and Acidic. The mineral-rich alkaline stream produced for daily hydration and cooking is known as Alkaline Ionized Water (AIW).',
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'What is the pH value of water?',
    answer:
      'pH (potential of Hydrogen) indicates the acidity or alkalinity of water measured on a scale from 1 to 14, where pH 7 is neutral. Each numerical increment represents a 10x change in alkalinity or acidity. The World Health Organization (WHO) prefers the optimum pH of drinking water to be in the range of 7.5 pH to 9.5 pH.',
  },
  {
    id: 'faq-4',
    category: 'Ionization',
    question: 'What are the benefits of high pH Alkaline Ionized Water (AIW)?',
    answer:
      'Alkaline Ionized Water helps support acid-alkaline balance in daily hydration, provides antioxidant potential to help counter oxidative stress, supports immune wellness and healthy aging, and—at higher alkaline settings (10.5+ pH)—helps strip oil-based pesticide residues from fruits and vegetables.',
  },
  {
    id: 'faq-5',
    category: 'Ionization',
    question: 'Why does AIW have high antioxidants, and what are their benefits?',
    answer:
      'AIW exhibits high antioxidant potential due to its negative ORP (Oxidation-Reduction Potential)—the more negative the ORP (typically -50 mV to -400 mV and above), the greater its electron-donating antioxidant capacity. Antioxidants help neutralize free radicals, reduce oxidative cellular stress, and support natural detoxification.',
  },
  {
    id: 'faq-6',
    category: 'Ionization',
    question: 'Why is AIW mineral-rich without artificial additives?',
    answer:
      'During electrolysis, AIW concentrates natural ionic minerals already present in your source water—such as Calcium, Potassium, and Magnesium—at the alkaline cathode. No artificial chemicals are added; these dissolved ionic minerals are easily absorbed by the body.',
  },
  {
    id: 'faq-7',
    category: 'Service & Installation',
    question: 'What exactly does the MIZUQI 30-day guarantee promise?',
    answer:
      'Try out a MIZUQI water ionizer and experience the benefits for 30 days. MIZUQI offers a risk-free 30-day trial period: if you are not satisfied, return the unit in "As New" condition (unscratched, undamaged, and complete with all parts) for a 100% refund. Call our support team at 9892932622 for return instructions.',
  },
  {
    id: 'faq-8',
    category: 'Service & Installation',
    question: 'What are the usual repairs or maintenance issues on water ionizers?',
    answer:
      'The most common service issue is calcium scale buildup inside the electrolysis chamber when source water has high hardness or heavy mineral content (similar to scale in a kettle). Regular automatic reverse-cleaning cycles, proper pre-filtration, and periodic descaling guided by our customer care team prevent clogging and keep plates performing optimally.',
  },
  {
    id: 'faq-9',
    category: 'Purification',
    question: 'What if my water is very soft (low TDS) or very hard (high TDS)?',
    answer:
      'If your source water is very soft (very low TDS / few minerals), an ionizer needs sufficient minerals to perform stable electrolysis—small calcium or remineralizing cartridges can be added to supply those minerals. Conversely, if your water is very hard with excessive calcium/minerals, we recommend installing a de-scaler pre-filter (required to maintain warranty) to protect the ionizer.',
  },
  {
    id: 'faq-10',
    category: 'Purification',
    question: 'I have well or borewell water—is it compatible with a water ionizer?',
    answer:
      'Most well or borewell water can be made compatible with a MIZUQI ionizer. First, obtain a water quality report (checking hardness, calcium, iron, and TDS) so our team can specify the exact pre-filtration or RO + remineralization setup needed before the ionizer.',
  },
  {
    id: 'faq-11',
    category: 'Purification',
    question: 'What does the internal/external filter take out of my water?',
    answer:
      'The Sediment and Pre-Carbon filter removes chlorine, chloramines, organic and inorganic chemicals, pesticides, herbicides, sediments, and microbial contaminants before the water enters the electrolysis chamber.',
  },
  {
    id: 'faq-12',
    category: 'Ionization',
    question: 'I am experiencing mild detox symptoms after starting alkaline water—what should I do?',
    answer:
      'Start slowly. Set your ionizer to the lowest alkaline level and drink 1 to 3 glasses per day. As your body adjusts, gradually increase your intake and ionization intensity. Levels up to 9.0–9.5 pH are ideal for drinking, while the highest pH settings (10.0+ pH) should be reserved for cooking and washing produce. Starting gradually helps avoid temporary headaches or bowel adjustments.',
  },
  {
    id: 'faq-13',
    category: 'General',
    question: 'Is it safe for children and pets to drink ionized water?',
    answer:
      'Yes. Alkaline water is safe for everyone, including children and pets (such as dogs, cats, and livestock). For children, start at a mild alkaline level and step up gradually over a week. However, always use the neutral "Purified Water" (7.0 pH) setting when taking medication or preparing infant formula.',
  },
  {
    id: 'faq-14',
    category: 'Ionization',
    question: 'How can I use the acidic ionized water stream?',
    answer:
      'Acidic ionized water is astringent and naturally antibacterial. At home it is ideal for facial and hair care (matching skin acidity around pH 5.5), kitchen surface cleansing, sterilizing utensils, and watering plants or keeping cut flowers fresh longer. Commercially, it is used in nurseries, food preparation areas, florists, and clinics.',
  },
  {
    id: 'faq-15',
    category: 'Service & Installation',
    question: 'I noticed white mineral buildup on my water bottles and pitcher—is this a bad sign?',
    answer:
      'No, it is completely normal and indicates you are receiving 20–30% more concentrated alkaline minerals (calcium and magnesium) than in ordinary tap water. To clean bottles or pitchers, fill them with water and a few tablespoons of white vinegar, soak for a few hours or overnight, and scrub lightly.',
  },
  {
    id: 'faq-16',
    category: 'Ionization',
    question: 'How does the electrolytic cell produce alkaline and acidic water simultaneously?',
    answer:
      'Direct current (DC) is supplied to positive (+) and negative (−) poles separated by an ion-exchange diaphragm. At the positive pole, hydrogen ions (H⁺) and dissolved oxygen concentrate to form acidic water; at the negative pole, hydroxyl ions (OH⁻) and alkaline minerals concentrate to form alkaline drinking water.',
  },
  {
    id: 'faq-17',
    category: 'Ionization',
    question: 'What are the key structural features of alkaline ionized water (micro-clustering, active minerals, active oxygen)?',
    answer:
      'Alkaline ionized water features smaller molecular water clusters (often called hexagonal or micro-clustered water) for brisk motility and smooth hydration, abundant ionized active minerals (Ca, Mg, K) for easy absorption, support for beneficial gut flora balance, and negative ORP to help eliminate oxidizing active oxygen (free radicals).',
  },
  {
    id: 'faq-18',
    category: 'General',
    question: 'Where are water ionizers manufactured, and how long have they been on the market?',
    answer:
      'Quality water ionizers are primarily manufactured in Japan and Taiwan, with over 40 years of history in Asia. Popularized in Japan in the mid-1980s after agricultural and medical studies starting in the 1950s, they are now widely adopted in homes and clinics worldwide.',
  },
  {
    id: 'faq-19',
    category: 'Service & Installation',
    question: 'Should a water ionizer use a fuse or circuit breaker, and what about electrical safety?',
    answer:
      'A quality water ionizer should feature a proper three-prong grounded plug and heavy-duty wiring to prevent overheating. MIZUQI uses an advanced SMPS (Switching Mode Power Supply) that converts 50Hz–60Hz AC to regulated high-frequency DC and automatically blocks power in the event of leakage, short-circuit, over-current, or over-voltage.',
  },
  {
    id: 'faq-20',
    category: 'Ionization',
    question: 'Why do water ionizers offer multiple intensity levels and flow-rate control?',
    answer:
      'Having at least 3 to 4 alkaline intensity levels lets first-time users build tolerance gradually from mild to higher pH. Additionally, running water slower through the ionizer increases contact time with the electrodes, producing stronger pH and ORP; faster flow produces milder ionization.',
  },
  {
    id: 'faq-21',
    category: 'Ionization',
    question: 'Do water ionizers have a Calcium Port, and why is it useful?',
    answer:
      'Some water ionizers include a calcium/mineral port where calcium, magnesium, and trace minerals can be added to boost ionization intensity when incoming source water is too soft. Because electrolysis requires dissolved minerals, pure distilled or un-remineralized RO water cannot be ionized effectively without adding minerals back.',
  },
  {
    id: 'faq-22',
    category: 'Ionization',
    question: 'What are the electrodes made of, and are "solid platinum" plates real?',
    answer:
      'High-grade ionizer electrodes are made of hard, durable titanium coated (dipped) in platinum—never stainless steel and never "solid platinum." Pure platinum is too soft for structural longevity and would triple the cost without improving performance. Platinum-coated titanium mesh provides maximum conductivity, broad surface area, and multi-year durability.',
  },
  {
    id: 'faq-23',
    category: 'Purification',
    question: 'Why do carbon filters use silver impregnation, and is UV light needed inside an ionizer?',
    answer:
      'Continuous-flow ionizers use silver-impregnated activated carbon to inhibit bacterial growth inside the filter media without leaching into drinking water. Built-in UV lamps inside an ionizer chamber are generally unnecessary on chlorinated municipal supplies (since carbon removes chlorine and UV sleeves quickly foul with mineral film), whereas dedicated standalone UV purifiers are designed specifically for microbial disinfection.',
  },
  {
    id: 'faq-24',
    category: 'Purification',
    question: 'Do water ionizers completely remove fluoride from water?',
    answer:
      'No—ionization changes electrical charge rather than physically filtering dissolved ions out of water. While up to ~50% of fluoride may migrate to the acidic waste stream during electrolysis, an ionizer does NOT completely remove fluoride from the alkaline side. If fluoride removal is required, use an appropriate Reverse Osmosis (RO) pre-filtration stage.',
  },
  {
    id: 'faq-25',
    category: 'Service & Installation',
    question: 'How does the free home/office product demo work in Mumbai?',
    answer:
      'When you book a demo with MIZUQI, our water technology specialist visits your location in Mumbai or coordinates an online video consultation. We conduct a live baseline water test of your tap water (measuring pH, TDS, and chlorine levels), demonstrate the MIZUQI appliance in real time, and recommend the exact configuration suited to your incoming water source.',
  },
  {
    id: 'faq-26',
    category: 'Service & Installation',
    question: 'What is your product warranty and return policy?',
    answer:
      'Warranty: MIZUQI provides a 30-day no-questions-asked return policy and a 1-year parts and labor warranty starting from the day of purchase. After the initial 30 days, if the machine fails during the first year, we will repair it free of charge (customer pays all shipping charges, duties, and taxes). Return Policy: To be eligible for a refund, the product must be returned within 30 calendar days of purchase in the exact same, undamaged condition. A 3% restocking fee applies to cover non-refunded selling fees, and the customer is responsible for shipping costs equal to the original shipping fee. Once inspected by our team, refunds are issued to your original payment method (credit card refunds may take 5 to 10 business days to appear on your statement). Products that are damaged or returned after 30 calendar days are not eligible for a refund.',
  },
];
