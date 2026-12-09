export interface Medicine {
    id: number;
    name: string;
    pack: string;
    price: number;
    stock: number;
    category:
      | "Pain & Inflammation"
      | "Infections & Immunity"
      | "Heart, Blood & Breathing"
      | "Digestion & Hormones"
      | "Brain & Mental Health"
      | "Rare & Orphan Drugs";
    description?: string;
  }
  
  export const MEDICINES: Medicine[] = [
    // 1. Pain and inflammation (9 items)
    { id: 1, name: "Paracetamol 500mg", pack: "Tablets (1000 pack)", price: 240.0, stock: 120, category: "Pain & Inflammation" },
    { id: 2, name: "Ibuprofen 400mg", pack: "Tablets (500 pack)", price: 210.0, stock: 0, category: "Pain & Inflammation" },
    { id: 3, name: "Diclofenac Sodium 50mg", pack: "Tablets (100 pack)", price: 145.0, stock: 85, category: "Pain & Inflammation" },
    { id: 4, name: "Naproxen 500mg", pack: "Tablets (100 pack)", price: 190.0, stock: 42, category: "Pain & Inflammation" },
    { id: 5, name: "Tramadol 50mg", pack: "Capsules (100 pack)", price: 310.0, stock: 30, category: "Pain & Inflammation" },
    { id: 6, name: "Celecoxib 200mg", pack: "Capsules (60 pack)", price: 420.0, stock: 25, category: "Pain & Inflammation" },
    { id: 7, name: "Meloxicam 15mg", pack: "Tablets (100 pack)", price: 265.0, stock: 54, category: "Pain & Inflammation" },
    { id: 8, name: "Aspirin 300mg", pack: "Tablets (500 pack)", price: 130.0, stock: 150, category: "Pain & Inflammation" },
    { id: 9, name: "Ketorolac 30mg/mL", pack: "IV/IM Ampoules (10 pack)", price: 380.0, stock: 18, category: "Pain & Inflammation" },
  
    // 2. Infections and immunity (9 items)
    { id: 10, name: "Amoxicillin 500mg", pack: "Capsules (100 pack)", price: 185.0, stock: 45, category: "Infections & Immunity" },
    { id: 11, name: "Ceftriaxone 1g", pack: "IV Vial (10 pack)", price: 650.0, stock: 12, category: "Infections & Immunity" },
    { id: 12, name: "Azithromycin 500mg", pack: "Tablets (30 pack)", price: 290.0, stock: 64, category: "Infections & Immunity" },
    { id: 13, name: "Ciprofloxacin 500mg", pack: "Tablets (100 pack)", price: 340.0, stock: 50, category: "Infections & Immunity" },
    { id: 14, name: "Doxycycline 100mg", pack: "Capsules (100 pack)", price: 220.0, stock: 75, category: "Infections & Immunity" },
    { id: 15, name: "Acyclovir 400mg", pack: "Tablets (100 pack)", price: 410.0, stock: 38, category: "Infections & Immunity" },
    { id: 16, name: "Fluconazole 150mg", pack: "Capsules (30 pack)", price: 275.0, stock: 40, category: "Infections & Immunity" },
    { id: 17, name: "Metronidazole 400mg", pack: "Tablets (250 pack)", price: 195.0, stock: 90, category: "Infections & Immunity" },
    { id: 18, name: "Azathioprine 50mg", pack: "Tablets (100 pack)", price: 780.0, stock: 15, category: "Infections & Immunity" },
  
    // 3. Heart, blood, and breathing (9 items)
    { id: 19, name: "Amlodipine 5mg", pack: "Tablets (100 pack)", price: 160.0, stock: 110, category: "Heart, Blood & Breathing" },
    { id: 20, name: "Losartan 50mg", pack: "Tablets (100 pack)", price: 215.0, stock: 95, category: "Heart, Blood & Breathing" },
    { id: 21, name: "Enalapril 10mg", pack: "Tablets (100 pack)", price: 175.0, stock: 88, category: "Heart, Blood & Breathing" },
    { id: 22, name: "Atorvastatin 20mg", pack: "Tablets (100 pack)", price: 280.0, stock: 70, category: "Heart, Blood & Breathing" },
    { id: 23, name: "Warfarin 5mg", pack: "Tablets (100 pack)", price: 245.0, stock: 44, category: "Heart, Blood & Breathing" },
    { id: 24, name: "Enoxaparin 40mg/0.4mL", pack: "Prefilled Syringes (10 pack)", price: 1150.0, stock: 22, category: "Heart, Blood & Breathing" },
    { id: 25, name: "Salbutamol 100mcg", pack: "MDI Inhaler (200 doses)", price: 140.0, stock: 130, category: "Heart, Blood & Breathing" },
    { id: 26, name: "Budesonide 200mcg", pack: "Inhaler (200 doses)", price: 490.0, stock: 35, category: "Heart, Blood & Breathing" },
    { id: 27, name: "Dextromethorphan 15mg/5mL", pack: "Syrup (100mL x 12 pack)", price: 360.0, stock: 60, category: "Heart, Blood & Breathing" },
  
    // 4. Digestion and hormones (9 items)
    { id: 28, name: "Omeprazole 20mg", pack: "Capsules (100 pack)", price: 195.0, stock: 140, category: "Digestion & Hormones" },
    { id: 29, name: "Pantoprazole 40mg", pack: "IV Vial (10 pack)", price: 520.0, stock: 28, category: "Digestion & Hormones" },
    { id: 30, name: "Lactulose 3.3g/5mL", pack: "Solution (500mL x 6 pack)", price: 450.0, stock: 32, category: "Digestion & Hormones" },
    { id: 31, name: "Loperamide 2mg", pack: "Capsules (100 pack)", price: 155.0, stock: 95, category: "Digestion & Hormones" },
    { id: 32, name: "Insulin Glargine 100U/mL", pack: "SoloStar Pens (5 pack)", price: 1450.0, stock: 20, category: "Digestion & Hormones" },
    { id: 33, name: "Insulin Regular 100U/mL", pack: "Vial 10mL (5 pack)", price: 890.0, stock: 26, category: "Digestion & Hormones" },
    { id: 34, name: "Metformin 850mg", pack: "Tablets (100 pack)", price: 170.0, stock: 160, category: "Digestion & Hormones" },
    { id: 35, name: "Levothyroxine 100mcg", pack: "Tablets (100 pack)", price: 210.0, stock: 72, category: "Digestion & Hormones" },
    { id: 36, name: "Estradiol 2mg", pack: "Tablets (84 pack)", price: 390.0, stock: 24, category: "Digestion & Hormones" },
  
    // 5. Brain and mental health (8 items)
    { id: 37, name: "Sertraline 50mg", pack: "Tablets (100 pack)", price: 295.0, stock: 65, category: "Brain & Mental Health" },
    { id: 38, name: "Fluoxetine 20mg", pack: "Capsules (100 pack)", price: 230.0, stock: 80, category: "Brain & Mental Health" },
    { id: 39, name: "Amitriptyline 25mg", pack: "Tablets (100 pack)", price: 150.0, stock: 105, category: "Brain & Mental Health" },
    { id: 40, name: "Alprazolam 0.5mg", pack: "Tablets (100 pack)", price: 340.0, stock: 40, category: "Brain & Mental Health" },
    { id: 41, name: "Diazepam 10mg/2mL", pack: "IV/IM Ampoules (10 pack)", price: 310.0, stock: 25, category: "Brain & Mental Health" },
    { id: 42, name: "Carbamazepine 200mg", pack: "Tablets (100 pack)", price: 260.0, stock: 58, category: "Brain & Mental Health" },
    { id: 43, name: "Sodium Valproate 500mg", pack: "Tablets (100 pack)", price: 480.0, stock: 46, category: "Brain & Mental Health" },
    { id: 44, name: "Zolpidem 10mg", pack: "Tablets (30 pack)", price: 275.0, stock: 34, category: "Brain & Mental Health" },
  
    // 6. Rare medicines / Orphan drugs (6 items -> Total = 50)
    {
      id: 45,
      name: "Vimizim (elosulfase alfa)",
      pack: "5mg/5mL IV Vial (1 pack)",
      price: 18500.0,
      stock: 4,
      category: "Rare & Orphan Drugs",
      description: "Enzyme replacement therapy for Morquio A syndrome (MPS IVA).",
    },
    {
      id: 46,
      name: "Soliris (eculizumab)",
      pack: "300mg/30mL IV Vial (1 pack)",
      price: 89000.0,
      stock: 2,
      category: "Rare & Orphan Drugs",
      description: "Monoclonal antibody for paroxysmal nocturnal hemoglobinuria (PNH) and aHUS.",
    },
    {
      id: 47,
      name: "Cablivi (caplacizumab)",
      pack: "11mg Injection Kit (1 pack)",
      price: 64000.0,
      stock: 3,
      category: "Rare & Orphan Drugs",
      description: "Targeted nanobody for acquired thrombotic thrombocytopenic purpura (aTTP).",
    },
    {
      id: 48,
      name: "Crysvita (burosumab)",
      pack: "20mg/mL Subcutaneous Vial (1 pack)",
      price: 52000.0,
      stock: 3,
      category: "Rare & Orphan Drugs",
      description: "FGF23-blocking antibody for X-linked hypophosphatemic rickets (XLH).",
    },
    {
      id: 49,
      name: "Daybue (trofinetide)",
      pack: "200mg/mL Oral Solution (450mL)",
      price: 71000.0,
      stock: 2,
      category: "Rare & Orphan Drugs",
      description: "Oral synthetic analog indicated for Rett syndrome.",
    },
    {
      id: 50,
      name: "Kymriah (tisagenlecleucel)",
      pack: "Cryopreserved CAR-T Infusion Bag",
      price: 145000.0,
      stock: 1,
      category: "Rare & Orphan Drugs",
      description: "Autologous CAR-T cell immunotherapy for refractory B-cell lymphomas and ALL.",
    },
  ];
  