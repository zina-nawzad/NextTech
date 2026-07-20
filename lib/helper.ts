import { CountryType, ProductType } from "@/type/type";

export const ADMIN_ROLES = [
  { value: "super_admin", labelKey: "superAdmin" },
  { value: "catalog_brand_admin", labelKey: "catalogAndBrandAdmin" },
  { value: "product_admin", labelKey: "productAdmin" },
];

export const ACCOUNT_STATUSES = [
  { value: "active", labelKey: "active" },
  { value: "suspended", labelKey: "suspended" },
  { value: "pending", labelKey: "pending" },
];


export const DEPARTMENTS = [
  { value: "management", labelKey: "management" },
  { value: "operations", labelKey: "operations" },
  { value: "marketing", labelKey: "marketing" },
  { value: "customer_success", labelKey: "customerSuccess" },
];

export const JOB_TITLES = [
  { value: "senior_admin", labelKey: "seniorAdminTitle" },
  { value: "catalog_manager", labelKey: "catalogManagerTitle" },
  { value: "editor_lead", labelKey: "editorLeadTitle" },
  { value: "support_agent", labelKey: "supportAgentTitle" },
];

export const SIM_Card_Slots : ProductType[] = [
  { value: "Single_SIM_Nano_SIM", labelKey: "SingleSIM(Nano-SIM)" },
  { value: "Single_SIM_eSIM", labelKey: "SingleSIM(eSIM)" },
  { value: "Dual_SIM_Nano_SIM", labelKey: "DualSIM(Nano-SIM)" },
  { value: "Dual_SIM_Nano_SIM_Dual_Standby", labelKey: "DualSIM(Nano-SIM,DualStandby)" },
  { value: "Hybrid_Dual_SIM_Nano_SIM_MicroSD", labelKey: "HybridDualSIM(Nano-SIM/MicroSD)" },
  { value: "Dual_SIM_Nano_SIM_plus_eSIM", labelKey: "DualSIM(Nano-SIM+eSIM)" },
  { value: "Dual_eSIM", labelKey: "DualeSIM" },
  { value: "Triple_SIM_Two_Nano_SIM_plus_eSIM", labelKey: "TripleSIM(2Nano-SIM+eSIM)" },
];

export const Battery_Capacity: ProductType[] = [
  { value: "300_mAh", labelKey: "300mAh" },
  { value: "400_mAh", labelKey: "400mAh" },
  { value: "500_mAh", labelKey: "500mAh" },
  { value: "600_mAh", labelKey: "600mAh" },
  { value: "800_mAh", labelKey: "800mAh" },
  { value: "3000_mAh", labelKey: "3000mAh" },
  { value: "3500_mAh", labelKey: "3500mAh" },
  { value: "4000_mAh", labelKey: "4000mAh" },
  { value: "4200_mAh", labelKey: "4200mAh" },
  { value: "4300_mAh", labelKey: "4300mAh" },
  { value: "4400_mAh", labelKey: "4400mAh" },
  { value: "4500_mAh", labelKey: "4500mAh" },
  { value: "4600_mAh", labelKey: "4600mAh" },
  { value: "4700_mAh", labelKey: "4700mAh" },
  { value: "4800_mAh", labelKey: "4800mAh" },
  { value: "4820_mAh", labelKey: "4820mAh" },
  { value: "4900_mAh", labelKey: "4900mAh" },
  { value: "5000_mAh", labelKey: "5000mAh" },
  { value: "5020_mAh", labelKey: "5020mAh" }, 
  { value: "5050_mAh", labelKey: "5050mAh" }, 
  { value: "5100_mAh", labelKey: "5100mAh" },
  { value: "5200_mAh", labelKey: "5200mAh" },
  { value: "5300_mAh", labelKey: "5300mAh" },
  { value: "5400_mAh", labelKey: "5400mAh" },
  { value: "5500_mAh", labelKey: "5500mAh" },
  { value: "5600_mAh", labelKey: "5600mAh" },
  { value: "5800_mAh", labelKey: "5800mAh" },
  { value: "6000_mAh", labelKey: "6000mAh" },
  { value: "6100_mAh", labelKey: "6100mAh" },
  { value: "6150_mAh", labelKey: "6150mAh" },
  { value: "6200_mAh", labelKey: "6200mAh" },
  { value: "6500_mAh", labelKey: "6500mAh" },
  { value: "7000_mAh", labelKey: "7000mAh" },
  { value: "7040_mAh", labelKey: "7040mAh" },
  { value: "7100_mAh", labelKey: "7100mAh" },
  { value: "7500_mAh", labelKey: "7500mAh" },
  { value: "8000_mAh", labelKey: "8000mAh" },
  { value: "8300_mAh", labelKey: "8300mAh" },
  { value: "8500_mAh", labelKey: "8500mAh" },
  { value: "9000_mAh", labelKey: "9000mAh" },
  { value: "9800_mAh", labelKey: "9800mAh" },
  { value: "10000_mAh", labelKey: "10000mAh" },
  { value: "11000_mAh", labelKey: "11000mAh" },
  { value: "12000_mAh", labelKey: "12000mAh" },
  { value: "15000_mAh", labelKey: "15000mAh" },
  { value: "20000_mAh", labelKey: "20000mAh" },
  { value: "22000_mAh", labelKey: "22000mAh" },
  { value: "25000_mAh", labelKey: "25000mAh" },
  { value: "30000_mAh", labelKey: "30000mAh" },
  { value: "40000_mAh", labelKey: "40000mAh" },
  { value: "50000_mAh", labelKey: "50000mAh" },
  { value: "30_Wh", labelKey: "30Wh" },
  { value: "45_Wh", labelKey: "45Wh" },
  { value: "50_Wh", labelKey: "50Wh" },
  { value: "60_Wh", labelKey: "60Wh" },
  { value: "70_Wh", labelKey: "70Wh" },
  { value: "80_Wh", labelKey: "80Wh" },
  { value: "99_Wh", labelKey: "99Wh" } 
];

export const Display_Size : ProductType[] = [
  { value: "1_2_inches", labelKey: "1_2inches" },
  { value: "1_4_inches", labelKey: "1_4inches" },
  { value: "1_7_inches", labelKey: "1_7inches" },
  { value: "1_9_inches", labelKey: "1_9inches" },
  { value: "4_7_inches", labelKey: "4_7inches" },
  { value: "5_4_inches", labelKey: "5_4inches" },
  { value: "5_8_inches", labelKey: "5_8inches" },
  { value: "6_0_inches", labelKey: "6_0inches" },
  { value: "6_1_inches", labelKey: "6_1inches" },
  { value: "6_2_inches", labelKey: "6_2inches" },
  { value: "6_3_inches", labelKey: "6_3inches" },
  { value: "6_4_inches", labelKey: "6_4inches" },
  { value: "6_5_inches", labelKey: "6_5inches" },
  { value: "6_6_inches", labelKey: "6_6inches" },
  { value: "6_67_inches", labelKey: "6_67inches" },
  { value: "6_7_inches", labelKey: "6_7inches" },
  { value: "6_78_inches", labelKey: "6_78inches" },
  { value: "6_79_inches", labelKey: "6_79inches" },
  { value: "6_8_inches", labelKey: "6_8inches" },
  { value: "6_9_inches", labelKey: "6_9inches" },
  { value: "7_6_inches", labelKey: "7_6inches" },
  { value: "8_0_inches", labelKey: "8_0inches" },
  { value: "8_3_inches", labelKey: "8_3inches" },
  { value: "8_7_inches", labelKey: "8_7inches" },
  { value: "10_1_inches", labelKey: "10_1inches" },
  { value: "10_2_inches", labelKey: "10_2inches" },
  { value: "10_9_inches", labelKey: "10_9inches" },
  { value: "11_0_inches", labelKey: "11_0inches" },
  { value: "12_4_inches", labelKey: "12_4inches" },
  { value: "12_9_inches", labelKey: "12_9inches" },
  { value: "14_6_inches", labelKey: "14_6inches" },
  { value: "13_3_inches", labelKey: "13_3inches" },
  { value: "14_0_inches", labelKey: "14_0inches" },
  { value: "15_6_inches", labelKey: "15_6inches" },
  { value: "16_0_inches", labelKey: "16_0inches" },
  { value: "24_0_inches", labelKey: "24_0inches" },
  { value: "27_0_inches", labelKey: "27_0inches" },
  { value: "32_0_inches", labelKey: "32_0inches" },
];

export const RAM_Capacity: ProductType[] = [
  { value: "512_Megabytes", labelKey: "512Megabytes" },
  { value: "1_Gigabyte", labelKey: "1Gigabyte" },
  { value: "2_Gigabytes", labelKey: "2Gigabytes" },
  { value: "3_Gigabytes", labelKey: "3Gigabytes" },
  { value: "4_Gigabytes", labelKey: "4Gigabytes" },
  { value: "4+4_Gigabytes", labelKey: "4Plus4Gigabytes" },
  { value: "6_Gigabytes", labelKey: "6Gigabytes" },
  { value: "6+6_Gigabytes", labelKey: "6Plus6Gigabytes" },
  { value: "8_Gigabytes", labelKey: "8Gigabytes" },
  { value: "8+8_Gigabytes", labelKey: "8Plus8Gigabytes" },
  { value: "12_Gigabytes", labelKey: "12Gigabytes" },
  { value: "12+12_Gigabytes", labelKey: "12Plus12Gigabytes" },
  { value: "16_Gigabytes", labelKey: "16Gigabytes" },
  { value: "16+8_Gigabytes", labelKey: "16Plus8Gigabytes" },
  { value: "16+16_Gigabytes", labelKey: "16Plus16Gigabytes" },
  { value: "24_Gigabytes", labelKey: "24Gigabytes" },
  { value: "32_Gigabytes", labelKey: "32Gigabytes" },
  { value: "32+32_Gigabytes", labelKey: "32Plus32Gigabytes" },
  { value: "48_Gigabytes", labelKey: "48Gigabytes" },
  { value: "64_Gigabytes", labelKey: "64Gigabytes" },
  { value: "64+64_Gigabytes", labelKey: "64Plus64Gigabytes" },
  { value: "96_Gigabytes", labelKey: "96Gigabytes" },
  { value: "128_Gigabytes", labelKey: "128Gigabytes" },
  { value: "128+128_Gigabytes", labelKey: "128Plus128Gigabytes" },
  { value: "256_Gigabytes", labelKey: "256Gigabytes" },
];


export const Refresh_Rate : ProductType[] = [
  { value: "30_Hz", labelKey: "30Hz" },
  { value: "60_Hz", labelKey: "60Hz" },
  { value: "90_Hz", labelKey: "90Hz" },
  { value: "120_Hz", labelKey: "120Hz" },
  { value: "144_Hz", labelKey: "144Hz" },
  { value: "165_Hz", labelKey: "165Hz" },
  { value: "175_Hz", labelKey: "175Hz" },
  { value: "180_Hz", labelKey: "180Hz" },
  { value: "240_Hz", labelKey: "240Hz" },
  { value: "360_Hz", labelKey: "360Hz" },
  { value: "480_Hz", labelKey: "480Hz" },
  { value: "540_Hz", labelKey: "540Hz" },
];



export const countries: CountryType[] = [
  {
    value: "iraq",
    label: "iraq",
    code: "IQ",
    states: [
      {
        value: "erbil",
        label: "erbil",
        cities: [
          { value: "erbil_center", label: "erbil_center" },
          { value: "shaqlawa", label: "shaqlawa" },
          { value: "koya", label: "koya" },
          { value: "rawanduz", label: "rawanduz" },
          { value: "choman", label: "choman" },
          { value: "margasor", label: "margasor" },
          { value: "soran", label: "soran" },
          { value: "makhmur", label: "makhmur" },
        ],
      },
      {
        value: "sulaymaniyah",
        label: "sulaymaniyah",
        cities: [
          { value: "sulaymaniyah_center", label: "sulaymaniyah_center" },
          { value: "pishdar", label: "pishdar" },
          { value: "sharbazher", label: "sharbazher" },
          { value: "darbandikhan", label: "darbandikhan" },
          { value: "ranya", label: "ranya" },
          { value: "kalar", label: "kalar" },
          { value: "kifri", label: "kifri" },
          { value: "chamchamal", label: "chamchamal" },
        ],
      },
      {
        value: "dahuk",
        label: "dahuk",
        cities: [
          { value: "dahuk_center", label: "dahuk_center" },
          { value: "zakho", label: "zakho" },
          { value: "amadiya", label: "amadiya" },
          { value: "sumel", label: "sumel" },
          { value: "shiladze", label: "shiladze" },
          { value: "batifa", label: "batifa" },
          { value: "berwari", label: "berwari" },
        ],
      },
      {
        value: "halabja",
        label: "halabja",
        cities: [
          { value: "halabja_center", label: "halabja_center" },
          { value: "sayid_sadiq", label: "sayid_sadiq" },
          { value: "khurmal", label: "khurmal" },
          { value: "as_sulayman_bek", label: "as_sulayman_bek" },
        ],
      },
      {
        value: "baghdad",
        label: "baghdad",
        cities: [
          { value: "karkh", label: "karkh" },
          { value: "rusafa", label: "rusafa" },
          { value: "adhamiya", label: "adhamiya" },
          { value: "kadhimiyah", label: "kadhimiyah" },
          { value: "mansour", label: "mansour" },
          { value: "karrada", label: "karrada" },
          { value: "sadr_city", label: "sadr_city" },
          { value: "dora", label: "dora" },
          { value: "abu_ghraib", label: "abu_ghraib" },
          { value: "taji", label: "taji" },
          { value: "mahmudiya", label: "mahmudiya" },
          { value: "latifiya", label: "latifiya" },
          { value: "yusufiya", label: "yusufiya" },
          { value: "iskan", label: "iskan" },
          { value: "zayouna", label: "zayouna" },
          { value: "jihad", label: "jihad" },
          { value: "amiriyat_al_fallujah", label: "amiriyat_al_fallujah" },
        ],
      },
      {
        value: "basra",
        label: "basra",
        cities: [
          { value: "basra_center", label: "basra_center" },
          { value: "fao", label: "fao" },
          { value: "abdan", label: "abdan" },
          { value: "shatt_al_arab", label: "shatt_al_arab" },
          { value: "qurna", label: "qurna" },
          { value: "zubayr", label: "zubayr" },
          { value: "um_qasr", label: "um_qasr" },
          { value: "khor_al_zubair", label: "khor_al_zubair" },
          { value: "shuaiba", label: "shuaiba" },
          { value: "medina", label: "medina" },
          { value: "hartha", label: "hartha" },
          { value: "tannuma", label: "tannuma" },
          { value: "jubaila", label: "jubaila" },
        ],
      },
      {
        value: "nineveh",
        label: "nineveh",
        cities: [
          { value: "mosul", label: "mosul" },
          { value: "tel_afar", label: "tel_afar" },
          { value: "sinjar", label: "sinjar" },
          { value: "tel_kaif", label: "tel_kaif" },
          { value: "al_hamdaniya", label: "al_hamdaniya" },
          { value: "al_baaj", label: "al_baaj" },
          { value: "hatra", label: "hatra" },
          { value: "al_shikhan", label: "al_shikhan" },
          { value: "al_mosul_al_jadida", label: "al_mosul_al_jadida" },
          { value: "al_qayyarah", label: "al_qayyarah" },
          { value: "al_hadar", label: "al_hadar" },
          { value: "rabia", label: "rabia" },
          { value: "zumar", label: "zumar" },
          { value: "al_ayyathiya", label: "al_ayyathiya" },
        ],
      },
      {
        value: "kirkuk",
        label: "kirkuk",
        cities: [
          { value: "kirkuk_center", label: "kirkuk_center" },
          { value: "dibis", label: "dibis" },
          { value: "al_hawija", label: "al_hawija" },
          { value: "dakuk", label: "dakuk" },
          { value: "al_abbasi", label: "al_abbasi" },
          { value: "al_ryadh", label: "al_ryadh" },
          { value: "al_zab", label: "al_zab" },
          { value: "al_multaqa", label: "al_multaqa" },
        ],
      },
      {
        value: "salah_ad_din",
        label: "salah_ad_din",
        cities: [
          { value: "tikrit", label: "tikrit" },
          { value: "samarra", label: "samarra" },
          { value: "al_dour", label: "al_dour" },
          { value: "al_alam", label: "al_alam" },
          { value: "al_shirqat", label: "al_shirqat" },
          { value: "balad", label: "balad" },
          { value: "duluiya", label: "duluiya" },
          { value: "al_ishaqi", label: "al_ishaqi" },
          { value: "al_faris", label: "al_faris" },
          { value: "al_mutasim", label: "al_mutasim" },
          { value: "al_yathrib", label: "al_yathrib" },
          { value: "al_aziziyah", label: "al_aziziyah" },
        ],
      },
      {
        value: "anbar",
        label: "anbar",
        cities: [
          { value: "ramadi", label: "ramadi" },
          { value: "fallujah", label: "fallujah" },
          { value: "al_qaim", label: "al_qaim" },
          { value: "al_rumadi", label: "al_rumadi" },
          { value: "al_anah", label: "al_anah" },
          { value: "al_haditha", label: "al_haditha" },
          { value: "al_karmah", label: "al_karmah" },
          { value: "al_amiriyah", label: "al_amiriyah" },
          { value: "al_saqlawiyah", label: "al_saqlawiyah" },
          { value: "al_habbaniyah", label: "al_habbaniyah" },
        ],
      },
      {
        value: "babil",
        label: "babil",
        cities: [
          { value: "hilla", label: "hilla" },
          { value: "al_hashimiyah", label: "al_hashimiyah" },
          { value: "al_mahawil", label: "al_mahawil" },
          { value: "al_musayyib", label: "al_musayyib" },
          { value: "al_ishkandariyah", label: "al_ishkandariyah" },
          { value: "al_taal", label: "al_taal" },
        ],
      },
      {
        value: "karbala",
        label: "karbala",
        cities: [
          { value: "karbala_center", label: "karbala_center" },
          { value: "al_hindiya", label: "al_hindiya" },
          { value: "al_ain", label: "al_ain" },
        ],
      },
      {
        value: "najaf",
        label: "najaf",
        cities: [
          { value: "najaf_center", label: "najaf_center" },
          { value: "al_manathera", label: "al_manathera" },
          { value: "al_mishkhab", label: "al_mishkhab" },
          { value: "al_hamza", label: "al_hamza" },
          { value: "al_abbasiyah", label: "al_abbasiyah" },
        ],
      },
      {
        value: "qadisiyah",
        label: "qadisiyah",
        cities: [
          { value: "diwaniyah", label: "diwaniyah" },
          { value: "al_shamiya", label: "al_shamiya" },
          { value: "al_hamza", label: "al_hamza" },
          { value: "al_abbasiyah", label: "al_abbasiyah" },
        ],
      },
      {
        value: "wasit",
        label: "wasit",
        cities: [
          { value: "kut", label: "kut" },
          { value: "al_aziziyah", label: "al_aziziyah" },
          { value: "al_suwaira", label: "al_suwaira" },
          { value: "al_badra", label: "al_badra" },
        ],
      },
      {
        value: "maysan",
        label: "maysan",
        cities: [
          { value: "amarah", label: "amarah" },
          { value: "al_majar_al_kabir", label: "al_majar_al_kabir" },
          { value: "al_kahla", label: "al_kahla" },
        ],
      },
      {
        value: "dhi_qar",
        label: "dhi_qar",
        cities: [
          { value: "nasiriyah", label: "nasiriyah" },
          { value: "al_rifai", label: "al_rifai" },
          { value: "al_shatra", label: "al_shatra" },
        ],
      },
      {
        value: "muthanna",
        label: "muthanna",
        cities: [
          { value: "samawa", label: "samawa" },
          { value: "al_rumitha", label: "al_rumitha" },
          { value: "al_salman", label: "al_salman" },
        ],
      },
    ],
  },
  {
    value: "united_arab_emirates",
    label: "united_arab_emirates",
    code: "AE",
    states: [
      {
        value: "dubai",
        label: "dubai",
        cities: [
          { value: "dubai_center", label: "dubai_center" },
          { value: "downtown_dubai", label: "downtown_dubai" },
          { value: "jumeirah", label: "jumeirah" },
          { value: "deira", label: "deira" },
        ],
      },
      {
        value: "abu_dhabi",
        label: "abu_dhabi",
        cities: [
          { value: "abu_dhabi_center", label: "abu_dhabi_center" },
          { value: "al_ain", label: "al_ain" },
          { value: "al_gharbia", label: "al_gharbia" },
        ],
      },
    ],
  },
  {
    value: "saudi_arabia",
    label: "saudi_arabia",
    code: "SA",
    states: [
      {
        value: "riyadh",
        label: "riyadh",
        cities: [
          { value: "riyadh_center", label: "riyadh_center" },
          { value: "diriyah", label: "diriyah" },
          { value: "al_kharj", label: "al_kharj" },
          { value: "al_majmaah", label: "al_majmaah" },
          { value: "dawadmi", label: "dawadmi" },
        ],
      },
      {
        value: "makkah",
        label: "makkah",
        cities: [
          { value: "jeddah", label: "jeddah" },
          { value: "mecca", label: "mecca" },
          { value: "jeddah_center", label: "jeddah_center" },
          { value: "corniche", label: "corniche" },
          { value: "al_balad", label: "al_balad" },
          { value: "mecca_center", label: "mecca_center" },
          { value: "al_haram", label: "al_haram" },
          { value: "al_aziziyah", label: "al_aziziyah" },
          { value: "taif", label: "taif" },
          { value: "al_qunfudhah", label: "al_qunfudhah" },
        ],
      },
      {
        value: "al_madinah",
        label: "al_madinah",
        cities: [
          { value: "medina", label: "medina" },
          { value: "yanbu", label: "yanbu" },
          { value: "al_ula", label: "al_ula" },
          { value: "badr", label: "badr" },
        ],
      },
      {
        value: "eastern_province",
        label: "eastern_province",
        cities: [
          { value: "dammam", label: "dammam" },
          { value: "khobar", label: "khobar" },
          { value: "dhahran", label: "dhahran" },
          { value: "al_ahsa", label: "al_ahsa" },
          { value: "jubail", label: "jubail" },
          { value: "qatif", label: "qatif" },
        ],
      },
      {
        value: "al_qassim",
        label: "al_qassim",
        cities: [
          { value: "buraydah", label: "buraydah" },
          { value: "unayzah", label: "unayzah" },
          { value: "ras_tanura", label: "ras_tanura" },
        ],
      },
      {
        value: "hail",
        label: "hail",
        cities: [
          { value: "hail_city", label: "hail_city" },
          { value: "batha", label: "batha" },
        ],
      },
      {
        value: "northern_borders",
        label: "northern_borders",
        cities: [
          { value: "arar", label: "arar" },
          { value: "turayf", label: "turayf" },
        ],
      },
      {
        value: "asir",
        label: "asir",
        cities: [
          { value: "abha", label: "abha" },
          { value: "khamis_mushait", label: "khamis_mushait" },
        ],
      },
      {
        value: "jizan",
        label: "jizan",
        cities: [
          { value: "jizan_city", label: "jizan_city" },
          { value: "abu_arish", label: "abu_arish" },
        ],
      },
      {
        value: "najran",
        label: "najran",
        cities: [
          { value: "najran_city", label: "najran_city" },
          { value: "sharurah", label: "sharurah" },
        ],
      },
      {
        value: "al_bahah",
        label: "al_bahah",
        cities: [
          { value: "al_bahah_city", label: "al_bahah_city" },
          { value: "baljurashi", label: "baljurashi" },
        ],
      },
      {
        value: "al_jouf",
        label: "al_jouf",
        cities: [
          { value: "sakaka", label: "sakaka" },
          { value: "domat_al_jandal", label: "domat_al_jandal" },
        ],
      },
      {
        value: "tabuk",
        label: "tabuk",
        cities: [
          { value: "tabuk_city", label: "tabuk_city" },
          { value: "al_wajh", label: "al_wajh" },
        ],
      },
    ],
  },
  {
    value: "qatar",
    label: "qatar",
    code: "QA",
    states: [
      {
        value: "doha",
        label: "doha",
        cities: [
          { value: "doha_center", label: "doha_center" },
          { value: "west_bay", label: "west_bay" },
          { value: "the_pearl", label: "the_pearl" },
          { value: "katara", label: "katara" },
        ],
      },
    ],
  },
  {
    value: "kuwait",
    label: "kuwait",
    code: "KW",
    states: [
      {
        value: "kuwait_city",
        label: "kuwait_city",
        cities: [
          { value: "kuwait_center", label: "kuwait_center" },
          { value: "salmiya", label: "salmiya" },
          { value: "hawally", label: "hawally" },
        ],
      },
    ],
  },
  {
    value: "oman",
    label: "oman",
    code: "OM",
    states: [
      {
        value: "muscat",
        label: "muscat",
        cities: [
          { value: "muscat_center", label: "muscat_center" },
          { value: "mutrah", label: "mutrah" },
          { value: "ruwi", label: "ruwi" },
          { value: "al_ghubra", label: "al_ghubra" },
        ],
      },
    ],
  },
  {
    value: "bahrain",
    label: "bahrain",
    code: "BH",
    states: [
      {
        value: "manama",
        label: "manama",
        cities: [
          { value: "manama_center", label: "manama_center" },
          { value: "juffair", label: "juffair" },
          { value: "adliya", label: "adliya" },
        ],
      },
    ],
  },
  {
    value: "jordan",
    label: "jordan",
    code: "JO",
    states: [
      {
        value: "amman",
        label: "amman",
        cities: [
          { value: "amman_center", label: "amman_center" },
          { value: "abdoun", label: "abdoun" },
          { value: "sweifieh", label: "sweifieh" },
        ],
      },
    ],
  },
  {
    value: "lebanon",
    label: "lebanon",
    code: "LB",
    states: [
      {
        value: "beirut",
        label: "beirut",
        cities: [
          { value: "beirut_center", label: "beirut_center" },
          { value: "downtown_beirut", label: "downtown_beirut" },
          { value: "hamra", label: "hamra" },
          { value: "gemmayzeh", label: "gemmayzeh" },
        ],
      },
    ],
  },
  {
    value: "turkey",
    label: "turkey",
    code: "TR",
    states: [
      {
        value: "istanbul",
        label: "istanbul",
        cities: [
          { value: "istanbul_center", label: "istanbul_center" },
          { value: "sultanahmet", label: "sultanahmet" },
          { value: "taksim", label: "taksim" },
          { value: "kadikoy", label: "kadikoy" },
        ],
      },
    ],
  },
  {
    value: "egypt",
    label: "egypt",
    code: "EG",
    states: [
      {
        value: "cairo",
        label: "cairo",
        cities: [
          { value: "cairo_center", label: "cairo_center" },
          { value: "downtown_cairo", label: "downtown_cairo" },
          { value: "zamalek", label: "zamalek" },
          { value: "maadi", label: "maadi" },
        ],
      },
    ],
  },
  {
    value: "united_states",
    label: "united_states",
    code: "US",
    states: [
      {
        value: "new_york",
        label: "new_york",
        cities: [
          { value: "manhattan", label: "manhattan" },
          { value: "brooklyn", label: "brooklyn" },
          { value: "queens", label: "queens" },
          { value: "bronx", label: "bronx" },
          { value: "staten_island", label: "staten_island" },
        ],
      },
      {
        value: "california",
        label: "california",
        cities: [
          { value: "los_angeles", label: "los_angeles" },
          { value: "san_francisco", label: "san_francisco" },
          { value: "san_diego", label: "san_diego" },
          { value: "sacramento", label: "sacramento" },
        ],
      },
      {
        value: "texas",
        label: "texas",
        cities: [
          { value: "houston", label: "houston" },
          { value: "dallas", label: "dallas" },
          { value: "austin", label: "austin" },
          { value: "san_antonio", label: "san_antonio" },
        ],
      },
      {
        value: "florida",
        label: "florida",
        cities: [
          { value: "miami", label: "miami" },
          { value: "orlando", label: "orlando" },
          { value: "tampa", label: "tampa" },
          { value: "jacksonville", label: "jacksonville" },
        ],
      },
    ],
  },
  {
    value: "france",
    label: "france",
    code: "FR",
    states: [
      {
        value: "ile_de_france",
        label: "ile_de_france",
        cities: [
          { value: "paris", label: "paris" },
          { value: "versailles", label: "versailles" },
          { value: "saint_denis", label: "saint_denis" },
          { value: "boulogne_billancourt", label: "boulogne_billancourt" },
        ],
      },
      {
        value: "provence_alpes_cote_d_azur",
        label: "provence_alpes_cote_d_azur",
        cities: [
          { value: "marseille", label: "marseille" },
          { value: "nice", label: "nice" },
          { value: "toulon", label: "toulon" },
          { value: "aix_en_provence", label: "aix_en_provence" },
        ],
      },
      {
        value: "auvergne_rhone_alpes",
        label: "auvergne_rhone_alpes",
        cities: [
          { value: "lyon", label: "lyon" },
          { value: "grenoble", label: "grenoble" },
          { value: "saint_etienne", label: "saint_etienne" },
          { value: "annecy", label: "annecy" },
        ],
      },
    ],
  },
  {
    value: "germany",
    label: "germany",
    code: "DE",
    states: [
      {
        value: "bavaria",
        label: "bavaria",
        cities: [
          { value: "munich", label: "munich" },
          { value: "nuremberg", label: "nuremberg" },
          { value: "augsburg", label: "augsburg" },
          { value: "wurzburg", label: "wurzburg" },
        ],
      },
      {
        value: "north_rhine_westphalia",
        label: "north_rhine_westphalia",
        cities: [
          { value: "cologne", label: "cologne" },
          { value: "dusseldorf", label: "dusseldorf" },
          { value: "dortmund", label: "dortmund" },
          { value: "essen", label: "essen" },
        ],
      },
      {
        value: "berlin",
        label: "berlin",
        cities: [
          { value: "berlin_center", label: "berlin_center" },
          { value: "kreuzberg", label: "kreuzberg" },
          { value: "charlottenburg", label: "charlottenburg" },
          { value: "mitte", label: "mitte" },
        ],
      },
    ],
  },
  {
    value: "canada",
    label: "canada",
    code: "CA",
    states: [
      {
        value: "ontario",
        label: "ontario",
        cities: [
          { value: "toronto", label: "toronto" },
          { value: "ottawa", label: "ottawa" },
          { value: "mississauga", label: "mississauga" },
          { value: "brampton", label: "brampton" },
        ],
      },
      {
        value: "quebec",
        label: "quebec",
        cities: [
          { value: "montreal", label: "montreal" },
          { value: "quebec_city", label: "quebec_city" },
          { value: "laval", label: "laval" },
          { value: "gatineau", label: "gatineau" },
        ],
      },
      {
        value: "british_columbia",
        label: "british_columbia",
        cities: [
          { value: "vancouver", label: "vancouver" },
          { value: "victoria", label: "victoria" },
          { value: "surrey", label: "surrey" },
          { value: "burnaby", label: "burnaby" },
        ],
      },
    ],
  },
  {
    value: "united_kingdom",
    label: "united_kingdom",
    code: "GB",
    states: [
      {
        value: "england",
        label: "england",
        cities: [
          { value: "london", label: "london" },
          { value: "manchester", label: "manchester" },
          { value: "birmingham", label: "birmingham" },
          { value: "liverpool", label: "liverpool" },
        ],
      },
      {
        value: "scotland",
        label: "scotland",
        cities: [
          { value: "edinburgh", label: "edinburgh" },
          { value: "glasgow", label: "glasgow" },
          { value: "aberdeen", label: "aberdeen" },
          { value: "dundee", label: "dundee" },
        ],
      },
      {
        value: "wales",
        label: "wales",
        cities: [
          { value: "cardiff", label: "cardiff" },
          { value: "swansea", label: "swansea" },
          { value: "newport", label: "newport" },
          { value: "bangor", label: "bangor" },
        ],
      },
    ],
  },
  {
    value: "malaysia",
    label: "malaysia",
    code: "MY",
    states: [
      {
        value: "selangor",
        label: "selangor",
        cities: [
          { value: "shah_alam", label: "shah_alam" },
          { value: "petaling_jaya", label: "petaling_jaya" },
          { value: "subang_jaya", label: "subang_jaya" },
          { value: "klang", label: "klang" },
        ],
      },
      {
        value: "johor",
        label: "johor",
        cities: [
          { value: "johor_bahru", label: "johor_bahru" },
          { value: "batu_pahat", label: "batu_pahat" },
          { value: "muar", label: "muar" },
          { value: "kluang", label: "kluang" },
        ],
      },
      {
        value: "penang",
        label: "penang",
        cities: [
          { value: "george_town", label: "george_town" },
          { value: "butterworth", label: "butterworth" },
          { value: "bukit_mertajam", label: "bukit_mertajam" },
          { value: "bayan_lepas", label: "bayan_lepas" },
        ],
      },
    ],
  },
  {
    value: "syria",
    label: "syria",
    code: "SY",
    states: [
      {
        value: "damascus",
        label: "damascus",
        cities: [
          { value: "damascus_center", label: "damascus_center" },
          { value: "old_damascus", label: "old_damascus" },
          { value: "abu_rummaneh", label: "abu_rummaneh" },
          { value: "kafr_souseh", label: "kafr_souseh" },
        ],
      },
      {
        value: "aleppo",
        label: "aleppo",
        cities: [
          { value: "aleppo_center", label: "aleppo_center" },
          { value: "azaz", label: "azaz" },
          { value: "manbij", label: "manbij" },
          { value: "afrin", label: "afrin" },
        ],
      },
      {
        value: "homs",
        label: "homs",
        cities: [
          { value: "homs_center", label: "homs_center" },
          { value: "palmyra", label: "palmyra" },
          { value: "qusayr", label: "qusayr" },
          { value: "talkalakh", label: "talkalakh" },
        ],
      },
    ],
  },
  {
    value: "greece",
    label: "greece",
    code: "GR",
    states: [
      {
        value: "attica",
        label: "attica",
        cities: [
          { value: "athens", label: "athens" },
          { value: "piraeus", label: "piraeus" },
          { value: "peristeri", label: "peristeri" },
          { value: "acharnes", label: "acharnes" },
        ],
      },
      {
        value: "central_macedonia",
        label: "central_macedonia",
        cities: [
          { value: "thessaloniki", label: "thessaloniki" },
          { value: "katerini", label: "katerini" },
          { value: "veria", label: "veria" },
          { value: "giannitsa", label: "giannitsa" },
        ],
      },
      {
        value: "crete",
        label: "crete",
        cities: [
          { value: "heraklion", label: "heraklion" },
          { value: "chania", label: "chania" },
          { value: "rethymno", label: "rethymno" },
          { value: "agios_nikolaos", label: "agios_nikolaos" },
        ],
      },
    ],
  },
  {
    value: "kazakhstan",
    label: "kazakhstan",
    code: "KZ",
    states: [
      {
        value: "almaty",
        label: "almaty",
        cities: [
          { value: "almaty_center", label: "almaty_center" },
          { value: "medeu", label: "medeu" },
          { value: "bostandyk", label: "bostandyk" },
          { value: "alatau", label: "alatau" },
        ],
      },
      {
        value: "astana",
        label: "astana",
        cities: [
          { value: "astana_center", label: "astana_center" },
          { value: "saryarka", label: "saryarka" },
          { value: "almaty_district", label: "almaty_district" },
          { value: "esil", label: "esil" },
        ],
      },
      {
        value: "shymkent",
        label: "shymkent",
        cities: [
          { value: "shymkent_center", label: "shymkent_center" },
          { value: "abay", label: "abay" },
          { value: "al_farabi", label: "al_farabi" },
          { value: "enbekshi", label: "enbekshi" },
        ],
      },
    ],
  },
  {
    value: "spain",
    label: "spain",
    code: "ES",
    states: [
      {
        value: "andalusia",
        label: "Andalusia",
        cities: [
          { value: "seville", label: "Seville" },
          { value: "malaga", label: "Malaga" },
          { value: "granada", label: "Granada" },
          { value: "cadiz", label: "Cadiz" },
          { value: "cordoba", label: "Cordoba" },
          { value: "almeria", label: "Almeria" },
          { value: "huelva", label: "Huelva" },
          { value: "jaen", label: "Jaen" },
        ],
      },
      {
        value: "catalonia",
        label: "Catalonia",
        cities: [
          { value: "barcelona", label: "Barcelona" },
          { value: "tarragona", label: "Tarragona" },
          { value: "girona", label: "Girona" },
          { value: "lleida", label: "Lleida" },
        ],
      },
      {
        value: "madrid",
        label: "Madrid",
        cities: [
          { value: "madrid_center", label: "Madrid" },
          { value: "alcala_de_henares", label: "Alcala de Henares" },
          { value: "mostoles", label: "Mostoles" },
          { value: "fuenlabrada", label: "Fuenlabrada" },
        ],
      },
      {
        value: "valencian_community",
        label: "Valencian Community",
        cities: [
          { value: "valencia", label: "Valencia" },
          { value: "alicante", label: "Alicante" },
          { value: "castellon", label: "Castellon de la Plana" },
        ],
      },
      {
        value: "basque_country",
        label: "Basque Country",
        cities: [
          { value: "bilbao", label: "Bilbao" },
          { value: "vitoria_gasteiz", label: "Vitoria-Gasteiz" },
          { value: "san_sebastian", label: "San Sebastian" },
        ],
      },
      {
        value: "galicia",
        label: "Galicia",
        cities: [
          { value: "a_coruna", label: "A Coruna" },
          { value: "vigo", label: "Vigo" },
          { value: "santiago_de_compostela", label: "Santiago de Compostela" },
          { value: "pontevedra", label: "Pontevedra" },
        ],
      },
      {
        value: "castile_and_leon",
        label: "Castile and Leon",
        cities: [
          { value: "valladolid", label: "Valladolid" },
          { value: "salamanca", label: "Salamanca" },
          { value: "burgos", label: "Burgos" },
          { value: "leon", label: "Leon" },
          { value: "segovia", label: "Segovia" },
          { value: "avila", label: "Avila" },
        ],
      },
      {
        value: "canary_islands",
        label: "Canary Islands",
        cities: [
          { value: "las_palmas", label: "Las Palmas" },
          { value: "santa_cruz_de_tenerife", label: "Santa Cruz de Tenerife" },
        ],
      },
      {
        value: "balearic_islands",
        label: "Balearic Islands",
        cities: [
          { value: "palma_de_mallorca", label: "Palma de Mallorca" },
          { value: "mahon", label: "Mahon" },
        ],
      },
      {
        value: "murcia",
        label: "Murcia",
        cities: [
          { value: "murcia_center", label: "Murcia" },
          { value: "cartagena", label: "Cartagena" },
        ],
      },
      {
        value: "aragon",
        label: "Aragon",
        cities: [
          { value: "zaragoza", label: "Zaragoza" },
          { value: "huesca", label: "Huesca" },
          { value: "teruel", label: "Teruel" },
        ],
      },
      {
        value: "extremadura",
        label: "Extremadura",
        cities: [
          { value: "badajoz", label: "Badajoz" },
          { value: "caceres", label: "Caceres" },
          { value: "merida", label: "Merida" },
        ],
      },
    ],
  },
] ;