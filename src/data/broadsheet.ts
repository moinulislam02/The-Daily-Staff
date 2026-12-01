export const EDITION_INFO = {
  issueNumber: 215,
  dateLabel: "December 1, 2026",
  motto: "Dhaka's independent daily, every morning since 1991",
  address: "64–65 Kazi Nazrul Islam Avenue, Dhaka · letters@dailystaff.local",
  price: "৳20 in shops · free online",
  insideSummary:
    "Inside: coastal farmland warning; Padma rail freight; Dhaka letters; what's on.",
  weather:
    "The weather: crisp morning fog over the Buriganga, clearing after nine. High 25°C. Bring a light jacket to Mirpur.",
};

export interface WireDispatch {
  time: string;
  text: string;
  slug: string;
}

export const WIRE_DISPATCHES: WireDispatch[] = [
  {
    time: "09:40",
    text: "Coastal salinity mapping warns 15% of delta farmland faces pressure unless outer polders are reinforced.",
    slug: "bangladesh-could-lose-15-percent-farmland-climate-threats",
  },
  {
    time: "09:15",
    text: "River fog lifts along Paturia–Daulatdia; morning ferry crossings resume on schedule.",
    slug: "winter-fog-disrupts-northern-highway-ferry-crossings",
  },
  {
    time: "08:50",
    text: "Parliamentary panel approves tighter digital commerce escrow settlement windows.",
    slug: "parliament-committee-reviews-digital-commerce-oversight-bill",
  },
  {
    time: "08:10",
    text: "Metro Rail adds six evening peak train pairs between Uttara North and Motijheel.",
    slug: "metro-rail-night-frequency-extended-commuter-surge",
  },
];

export const THE_DAY_IN_NUMBERS = [
  { label: "Arable delta farmland exposed to salinity pressure", value: "15%" },
  { label: "Daily Dhaka Metro Rail ridership milestone", value: "410,000" },
  { label: "Cargo transit hours saved via Padma rail link", value: "5 hrs" },
  { label: "DSE daily turnover in Motijheel trading", value: "৳780 cr" },
  { label: "Grandmasters competing in Dhaka Chess Open", value: "18" },
  { label: "Formal November inward remittances", value: "$2.35B" },
  { label: "Districts covered by regional correspondents", value: "64" },
];

export const ON_THIS_DAY = [
  {
    year: "1952",
    text: "University presses in Old Dhaka begin typesetting the first bilingual civic pamphlets calling for mother-tongue schooling across Bengal.",
  },
  {
    year: "1971",
    text: "Volunteer radio engineers relay weather and river-crossing bulletins from hidden transmitters along the eastern border.",
  },
  {
    year: "1991",
    text: "The Daily Staff prints its inaugural twelve-page broadsheet edition from Karwan Bazar, selling out 4,000 copies before noon.",
  },
];

export const CLASSIFIEDS = [
  {
    lead: "LOST.",
    body: "Brass fountain pen with faded green barrel, near Curzon Hall steps Tuesday morning. Sentimental value; coffee reward at the campus canteen.",
  },
  {
    lead: "SITAR LESSONS.",
    body: "Patient classical teacher, beginner to intermediate, Thursday and Saturday evenings in Lalmatia. Your instrument or mine.",
  },
  {
    lead: "BOOKSHOP.",
    body: "Out-of-print histories of the Padma and Meghna rivers now catalogued at Nilkhet Stall 14. Open until 8 pm daily.",
  },
  {
    lead: "FOR SALE.",
    body: "Restored 1984 Hero bicycle, dark green frame, brass bell, new tyres. Ideal for quiet Dhanmondi lanes. ৳9,500 o.n.o.",
  },
  {
    lead: "WANTED.",
    body: "Two volunteer proofreaders for the Bangla-English community literacy evening at Green Road Library. Tea provided.",
  },
  {
    lead: "THANK YOU",
    body: "to whoever handed in my canvas camera satchel at Farmgate metro station with every memory card untouched.",
  },
];

export interface CorrectionItem {
  id: string;
  date: string;
  section: string;
  summary: string;
  detail: string;
}

export const CORRECTIONS: CorrectionItem[] = [
  {
    id: "corr-1",
    date: "December 1, 2026",
    section: "Business",
    summary:
      "Last week we reported the Sreemangal winter tea auction catalogued 60 lots. It catalogued 50 lots. We regret the extra ten.",
    detail:
      "In our November 24 Commodities brief on Sylhet tea auctions, a transcription error inflated the catalogue count from 50 to 60 lots. The corrected figure has been updated in the digital archive.",
  },
  {
    id: "corr-2",
    date: "November 28, 2026",
    section: "Bangladesh",
    summary:
      "An earlier print caption misidentified the Padma freight siding at Bhanga as Goalanda Ghat.",
    detail:
      "The photograph accompanying our November 28 railway dispatch showed newly installed signaling gantries at Bhanga Junction, not Goalanda Ghat.",
  },
  {
    id: "corr-3",
    date: "November 24, 2026",
    section: "Culture",
    summary:
      "The folk theatre retrospective at Shilpakala Academy opens on Friday at 6:30 pm, not 7:30 pm.",
    detail:
      "Weekend listings printed in our November 24 edition gave the curtain time one hour late due to a schedule revision from the festival secretariat.",
  },
  {
    id: "corr-4",
    date: "November 19, 2026",
    section: "Sports",
    summary:
      "A match summary misspelled the birthplace of veteran left-arm spinner Enamul Haque.",
    detail:
      "A profile note in our sports column misplaced his hometown; it has been corrected to Kushtia.",
  },
];
