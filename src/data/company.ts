export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    full: string;
  };
  googleMapsUrl: string;
  manufacturing: {
    puneNote: string;
    suratNote: string;
    status: string;
  };
  disclaimers: {
    health: string;
    specifications: string;
    manufacturing: string;
  };
}

export const COMPANY_INFO: CompanyInfo = {
  name: "MIZUQI",
  tagline: "Advanced Water Technology. Engineered for Modern Living.",
  phone: "+919892932622",
  phoneDisplay: "+91 98929 32622",
  whatsapp: "919892932622",
  whatsappDisplay: "+91 98929 32622",
  email: "mukeshamal@gmail.com",
  address: {
    line1: "21, Khot Dongri CHS",
    line2: "Rani Sati Road, Near Passport Office",
    locality: "Malad East",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400097",
    country: "India",
    full: "21, Khot Dongri CHS, Rani Sati Road, Near Passport Office, Malad East, Mumbai - 400097"
  },
  googleMapsUrl: "https://www.google.com/maps/search/21%2C%20Khot%20Dongri%20CHS%2C%20Rani%20Sati%20Road%2C%20Near%20Passport%20Office%2C%20Malad%20East%2C%20Mumbai%20-%20400097/@19.1837,72.8549,17z?hl=en",
  manufacturing: {
    puneNote: "Pune Assembly & Calibration Facility (Operations details subject to client final confirmation)",
    suratNote: "Surat Component Engineering & Warehousing Unit (Operations details subject to client final confirmation)",
    status: "Manufacturing operations indicated in Pune & Surat. Pending final production audit publication."
  },
  disclaimers: {
    health: "Scientific Transparency Notice: MIZUQI purifiers and water ionizers are engineered for precision water filtration and electrolytic ionization. We do not make therapeutic claims that alkaline water cures, treats, or prevents any disease, boosts immunity, or detoxifies the human body. Water safety is achieved through verified contaminant reduction and rigorous physical filtration.",
    specifications: "Product Specifications Notice: All preliminary specifications and dimensions are marked as editable placeholders pending client documentation sign-off.",
    manufacturing: "Facility Note: Production details in Pune and Surat are based on initial company briefs and will be verified prior to commercial publication."
  }
};
