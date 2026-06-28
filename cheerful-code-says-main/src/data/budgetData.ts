import type { CentralBudget, StateBudget, CitizenComment, EconomicIndicator } from "@/types/budget";

// List of Indian states
export const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal"
];

// Central Budget Data
export const centralBudgetData: CentralBudget[] = [
  {
    id: "cb-2020",
    year: 2020,
    totalRevenue: 2020000,
    totalExpenditure: 3042230,
    fiscalDeficit: 1022230,
    gdpPercentage: 9.5,
    categories: {
      "Defense": 471378,
      "Agriculture": 142762,
      "Education": 99312,
      "Health": 69000,
      "Transport": 170624,
      "IT & Telecom": 87910,
      "Rural Development": 122398,
    },
    details: []
  },
  {
    id: "cb-2021",
    year: 2021,
    totalRevenue: 1788424,
    totalExpenditure: 3483236,
    fiscalDeficit: 1694812,
    gdpPercentage: 9.3,
    categories: {
      "Defense": 478196,
      "Agriculture": 148301,
      "Education": 93224,
      "Health": 73932,
      "Transport": 233083,
      "IT & Telecom": 58322,
      "Rural Development": 133689,
    },
    details: []
  },
  {
    id: "cb-2022",
    year: 2022,
    totalRevenue: 2204422,
    totalExpenditure: 3944909,
    fiscalDeficit: 1740487,
    gdpPercentage: 6.9,
    categories: {
      "Defense": 525166,
      "Agriculture": 151521,
      "Education": 104278,
      "Health": 86606,
      "Transport": 311300,
      "IT & Telecom": 84567,
      "Rural Development": 138204,
    },
    details: []
  },
  {
    id: "cb-2023",
    year: 2023,
    totalRevenue: 2633653,
    totalExpenditure: 4505279,
    fiscalDeficit: 1771626,
    gdpPercentage: 5.9,
    categories: {
      "Defense": 586364,
      "Agriculture": 157600,
      "Education": 112899,
      "Health": 89155,
      "Transport": 317700,
      "IT & Telecom": 97579,
      "Rural Development": 152732,
    },
    details: []
  },
  {
    id: "cb-2024",
    year: 2024,
    totalRevenue: 2954701,
    totalExpenditure: 4610363,
    fiscalDeficit: 1655662,
    gdpPercentage: 5.1,
    categories: {
      "Defense": 611855,
      "Agriculture": 168023,
      "Education": 121702,
      "Health": 89155,
      "Transport": 325100,
      "IT & Telecom": 106322,
      "Rural Development": 170989,
    },
    details: []
  }
];

// State Budget Data
export const stateBudgetData: StateBudget[] = [
  // Maharashtra
  {
    id: "sb-mh-2020",
    stateName: "Maharashtra",
    year: 2020,
    totalRevenue: 347457,
    totalExpenditure: 422568,
    fiscalDeficit: 75111,
    gsdpPercentage: 2.1,
    categories: {
      "Agriculture": 38031,
      "Education": 76062,
      "Health": 16903,
      "Transport": 25354,
      "Urban Development": 42257,
      "Energy": 21128,
      "Rural Development": 33805,
    },
    details: []
  },
  {
    id: "sb-mh-2021",
    stateName: "Maharashtra",
    year: 2021,
    totalRevenue: 335675,
    totalExpenditure: 420501,
    fiscalDeficit: 84826,
    gsdpPercentage: 2.2,
    categories: {
      "Agriculture": 37845,
      "Education": 75690,
      "Health": 21025,
      "Transport": 25230,
      "Urban Development": 42050,
      "Energy": 21025,
      "Rural Development": 33640,
    },
    details: []
  },
  {
    id: "sb-mh-2022",
    stateName: "Maharashtra",
    year: 2022,
    totalRevenue: 403427,
    totalExpenditure: 486618,
    fiscalDeficit: 83191,
    gsdpPercentage: 2.0,
    categories: {
      "Agriculture": 43796,
      "Education": 87591,
      "Health": 24331,
      "Transport": 29197,
      "Urban Development": 48662,
      "Energy": 24331,
      "Rural Development": 38929,
    },
    details: []
  },
  {
    id: "sb-mh-2023",
    stateName: "Maharashtra",
    year: 2023,
    totalRevenue: 430731,
    totalExpenditure: 547116,
    fiscalDeficit: 116385,
    gsdpPercentage: 2.5,
    categories: {
      "Agriculture": 49240,
      "Education": 98481,
      "Health": 27356,
      "Transport": 32827,
      "Urban Development": 54712,
      "Energy": 27356,
      "Rural Development": 43769,
    },
    details: []
  },
  {
    id: "sb-mh-2024",
    stateName: "Maharashtra",
    year: 2024,
    totalRevenue: 469276,
    totalExpenditure: 596280,
    fiscalDeficit: 127004,
    gsdpPercentage: 2.5,
    categories: {
      "Agriculture": 53665,
      "Education": 107330,
      "Health": 29814,
      "Transport": 35777,
      "Urban Development": 59628,
      "Energy": 29814,
      "Rural Development": 47702,
    },
    details: []
  },

  // Tamil Nadu
  {
    id: "sb-tn-2020",
    stateName: "Tamil Nadu",
    year: 2020,
    totalRevenue: 198829,
    totalExpenditure: 238594,
    fiscalDeficit: 39765,
    gsdpPercentage: 2.8,
    categories: {
      "Agriculture": 21473,
      "Education": 42947,
      "Health": 11930,
      "Transport": 14316,
      "Urban Development": 23859,
      "Energy": 11930,
      "Rural Development": 19088,
    },
    details: []
  },
  {
    id: "sb-tn-2021",
    stateName: "Tamil Nadu",
    year: 2021,
    totalRevenue: 194447,
    totalExpenditure: 237647,
    fiscalDeficit: 43200,
    gsdpPercentage: 3.0,
    categories: {
      "Agriculture": 21388,
      "Education": 42776,
      "Health": 14259,
      "Transport": 14259,
      "Urban Development": 23765,
      "Energy": 11882,
      "Rural Development": 19012,
    },
    details: []
  },
  {
    id: "sb-tn-2022",
    stateName: "Tamil Nadu",
    year: 2022,
    totalRevenue: 232127,
    totalExpenditure: 274756,
    fiscalDeficit: 42629,
    gsdpPercentage: 2.7,
    categories: {
      "Agriculture": 24728,
      "Education": 49456,
      "Health": 16485,
      "Transport": 16485,
      "Urban Development": 27476,
      "Energy": 13738,
      "Rural Development": 21980,
    },
    details: []
  },
  {
    id: "sb-tn-2023",
    stateName: "Tamil Nadu",
    year: 2023,
    totalRevenue: 246779,
    totalExpenditure: 304096,
    fiscalDeficit: 57317,
    gsdpPercentage: 3.2,
    categories: {
      "Agriculture": 27369,
      "Education": 54737,
      "Health": 18246,
      "Transport": 18246,
      "Urban Development": 30410,
      "Energy": 15205,
      "Rural Development": 24328,
    },
    details: []
  },
  {
    id: "sb-tn-2024",
    stateName: "Tamil Nadu",
    year: 2024,
    totalRevenue: 270684,
    totalExpenditure: 331584,
    fiscalDeficit: 60900,
    gsdpPercentage: 3.3,
    categories: {
      "Agriculture": 29843,
      "Education": 59685,
      "Health": 19895,
      "Transport": 19895,
      "Urban Development": 33158,
      "Energy": 16579,
      "Rural Development": 26527,
    },
    details: []
  },

  // Karnataka
  {
    id: "sb-ka-2020",
    stateName: "Karnataka",
    year: 2020,
    totalRevenue: 175896,
    totalExpenditure: 211076,
    fiscalDeficit: 35180,
    gsdpPercentage: 2.5,
    categories: {
      "Agriculture": 18997,
      "Education": 37994,
      "Health": 10554,
      "Transport": 12664,
      "Urban Development": 21108,
      "Energy": 10554,
      "Rural Development": 16886,
    },
    details: []
  },
  {
    id: "sb-ka-2021",
    stateName: "Karnataka",
    year: 2021,
    totalRevenue: 173109,
    totalExpenditure: 208971,
    fiscalDeficit: 35862,
    gsdpPercentage: 2.9,
    categories: {
      "Agriculture": 18807,
      "Education": 37615,
      "Health": 12538,
      "Transport": 12538,
      "Urban Development": 20897,
      "Energy": 10449,
      "Rural Development": 16718,
    },
    details: []
  },
  {
    id: "sb-ka-2022",
    stateName: "Karnataka",
    year: 2022,
    totalRevenue: 210689,
    totalExpenditure: 250659,
    fiscalDeficit: 39970,
    gsdpPercentage: 2.8,
    categories: {
      "Agriculture": 22559,
      "Education": 45119,
      "Health": 15040,
      "Transport": 15040,
      "Urban Development": 25066,
      "Energy": 12533,
      "Rural Development": 20053,
    },
    details: []
  },
  {
    id: "sb-ka-2023",
    stateName: "Karnataka",
    year: 2023,
    totalRevenue: 241294,
    totalExpenditure: 289553,
    fiscalDeficit: 48259,
    gsdpPercentage: 3.0,
    categories: {
      "Agriculture": 26060,
      "Education": 52120,
      "Health": 17373,
      "Transport": 17373,
      "Urban Development": 28955,
      "Energy": 14478,
      "Rural Development": 23164,
    },
    details: []
  },
  {
    id: "sb-ka-2024",
    stateName: "Karnataka",
    year: 2024,
    totalRevenue: 269661,
    totalExpenditure: 323594,
    fiscalDeficit: 53933,
    gsdpPercentage: 3.1,
    categories: {
      "Agriculture": 29123,
      "Education": 58247,
      "Health": 19416,
      "Transport": 19416,
      "Urban Development": 32359,
      "Energy": 16180,
      "Rural Development": 25888,
    },
    details: []
  },

  // Gujarat
  {
    id: "sb-gj-2020",
    stateName: "Gujarat",
    year: 2020,
    totalRevenue: 156059,
    totalExpenditure: 175370,
    fiscalDeficit: 19311,
    gsdpPercentage: 1.8,
    categories: {
      "Agriculture": 15783,
      "Education": 31567,
      "Health": 10522,
      "Transport": 10522,
      "Urban Development": 17537,
      "Energy": 8769,
      "Rural Development": 14030,
    },
    details: []
  },
  {
    id: "sb-gj-2021",
    stateName: "Gujarat",
    year: 2021,
    totalRevenue: 162104,
    totalExpenditure: 182515,
    fiscalDeficit: 20411,
    gsdpPercentage: 1.9,
    categories: {
      "Agriculture": 16426,
      "Education": 32853,
      "Health": 10951,
      "Transport": 10951,
      "Urban Development": 18252,
      "Energy": 9126,
      "Rural Development": 14601,
    },
    details: []
  },
  {
    id: "sb-gj-2022",
    stateName: "Gujarat",
    year: 2022,
    totalRevenue: 186380,
    totalExpenditure: 206650,
    fiscalDeficit: 20270,
    gsdpPercentage: 1.6,
    categories: {
      "Agriculture": 18599,
      "Education": 37197,
      "Health": 12399,
      "Transport": 12399,
      "Urban Development": 20665,
      "Energy": 10333,
      "Rural Development": 16532,
    },
    details: []
  },
  {
    id: "sb-gj-2023",
    stateName: "Gujarat",
    year: 2023,
    totalRevenue: 208807,
    totalExpenditure: 228865,
    fiscalDeficit: 20058,
    gsdpPercentage: 1.6,
    categories: {
      "Agriculture": 20598,
      "Education": 41196,
      "Health": 13732,
      "Transport": 13732,
      "Urban Development": 22887,
      "Energy": 11443,
      "Rural Development": 18309,
    },
    details: []
  },
  {
    id: "sb-gj-2024",
    stateName: "Gujarat",
    year: 2024,
    totalRevenue: 231456,
    totalExpenditure: 251256,
    fiscalDeficit: 19800,
    gsdpPercentage: 1.5,
    categories: {
      "Agriculture": 22613,
      "Education": 45226,
      "Health": 15075,
      "Transport": 15075,
      "Urban Development": 25126,
      "Energy": 12563,
      "Rural Development": 20100,
    },
    details: []
  },

  // Uttar Pradesh
  {
    id: "sb-up-2020",
    stateName: "Uttar Pradesh",
    year: 2020,
    totalRevenue: 235687,
    totalExpenditure: 276773,
    fiscalDeficit: 41086,
    gsdpPercentage: 3.5,
    categories: {
      "Agriculture": 24910,
      "Education": 49819,
      "Health": 16606,
      "Transport": 16606,
      "Urban Development": 27677,
      "Energy": 13839,
      "Rural Development": 22142,
    },
    details: []
  },
  {
    id: "sb-up-2021",
    stateName: "Uttar Pradesh",
    year: 2021,
    totalRevenue: 249738,
    totalExpenditure: 292134,
    fiscalDeficit: 42396,
    gsdpPercentage: 3.4,
    categories: {
      "Agriculture": 26292,
      "Education": 52584,
      "Health": 17528,
      "Transport": 17528,
      "Urban Development": 29213,
      "Energy": 14607,
      "Rural Development": 23371,
    },
    details: []
  },
  {
    id: "sb-up-2022",
    stateName: "Uttar Pradesh",
    year: 2022,
    totalRevenue: 275982,
    totalExpenditure: 314924,
    fiscalDeficit: 38942,
    gsdpPercentage: 3.3,
    categories: {
      "Agriculture": 28343,
      "Education": 56686,
      "Health": 18895,
      "Transport": 18895,
      "Urban Development": 31492,
      "Energy": 15746,
      "Rural Development": 25194,
    },
    details: []
  },
  {
    id: "sb-up-2023",
    stateName: "Uttar Pradesh",
    year: 2023,
    totalRevenue: 301645,
    totalExpenditure: 335818,
    fiscalDeficit: 34173,
    gsdpPercentage: 3.2,
    categories: {
      "Agriculture": 30224,
      "Education": 60447,
      "Health": 20149,
      "Transport": 20149,
      "Urban Development": 33582,
      "Energy": 16791,
      "Rural Development": 26865,
    },
    details: []
  },
  {
    id: "sb-up-2024",
    stateName: "Uttar Pradesh",
    year: 2024,
    totalRevenue: 328793,
    totalExpenditure: 360421,
    fiscalDeficit: 31628,
    gsdpPercentage: 3.1,
    categories: {
      "Agriculture": 32438,
      "Education": 64876,
      "Health": 21625,
      "Transport": 21625,
      "Urban Development": 36042,
      "Energy": 18021,
      "Rural Development": 28834,
    },
    details: []
  },

  // West Bengal
  {
    id: "sb-wb-2020",
    stateName: "West Bengal",
    year: 2020,
    totalRevenue: 131564,
    totalExpenditure: 147512,
    fiscalDeficit: 15948,
    gsdpPercentage: 2.9,
    categories: {
      "Agriculture": 13276,
      "Education": 26552,
      "Health": 8851,
      "Transport": 8851,
      "Urban Development": 14751,
      "Energy": 7376,
      "Rural Development": 11801,
    },
    details: []
  },
  {
    id: "sb-wb-2021",
    stateName: "West Bengal",
    year: 2021,
    totalRevenue: 140667,
    totalExpenditure: 154876,
    fiscalDeficit: 14209,
    gsdpPercentage: 2.8,
    categories: {
      "Agriculture": 13939,
      "Education": 27878,
      "Health": 9293,
      "Transport": 9293,
      "Urban Development": 15488,
      "Energy": 7744,
      "Rural Development": 12390,
    },
    details: []
  },
  {
    id: "sb-wb-2022",
    stateName: "West Bengal",
    year: 2022,
    totalRevenue: 158952,
    totalExpenditure: 175396,
    fiscalDeficit: 16444,
    gsdpPercentage: 2.7,
    categories: {
      "Agriculture": 15786,
      "Education": 31571,
      "Health": 10524,
      "Transport": 10524,
      "Urban Development": 17540,
      "Energy": 8770,
      "Rural Development": 14032,
    },
    details: []
  },
  {
    id: "sb-wb-2023",
    stateName: "West Bengal",
    year: 2023,
    totalRevenue: 186541,
    totalExpenditure: 201088,
    fiscalDeficit: 14547,
    gsdpPercentage: 2.6,
    categories: {
      "Agriculture": 18098,
      "Education": 36196,
      "Health": 12065,
      "Transport": 12065,
      "Urban Development": 20109,
      "Energy": 10054,
      "Rural Development": 16087,
    },
    details: []
  },
  {
    id: "sb-wb-2024",
    stateName: "West Bengal",
    year: 2024,
    totalRevenue: 205493,
    totalExpenditure: 219874,
    fiscalDeficit: 14381,
    gsdpPercentage: 2.5,
    categories: {
      "Agriculture": 19789,
      "Education": 39577,
      "Health": 13192,
      "Transport": 13192,
      "Urban Development": 21987,
      "Energy": 10994,
      "Rural Development": 17590,
    },
    details: []
  },

  // Rajasthan
  {
    id: "sb-rj-2023",
    stateName: "Rajasthan",
    year: 2023,
    totalRevenue: 195762,
    totalExpenditure: 221963,
    fiscalDeficit: 26201,
    gsdpPercentage: 2.9,
    categories: {
      "Agriculture": 19977,
      "Education": 39953,
      "Health": 13318,
      "Transport": 13318,
      "Urban Development": 22196,
      "Energy": 11098,
      "Rural Development": 17757,
    },
    details: []
  },

  // Kerala
  {
    id: "sb-kl-2023",
    stateName: "Kerala",
    year: 2023,
    totalRevenue: 146594,
    totalExpenditure: 159647,
    fiscalDeficit: 13053,
    gsdpPercentage: 3.1,
    categories: {
      "Agriculture": 14368,
      "Education": 28736,
      "Health": 9579,
      "Transport": 9579,
      "Urban Development": 15965,
      "Energy": 7982,
      "Rural Development": 12772,
    },
    details: []
  },

  // Bihar
  {
    id: "sb-br-2023",
    stateName: "Bihar",
    year: 2023,
    totalRevenue: 186374,
    totalExpenditure: 203357,
    fiscalDeficit: 16983,
    gsdpPercentage: 3.0,
    categories: {
      "Agriculture": 18302,
      "Education": 36604,
      "Health": 12201,
      "Transport": 12201,
      "Urban Development": 20336,
      "Energy": 10168,
      "Rural Development": 16269,
    },
    details: []
  },

  // Punjab
  {
    id: "sb-pb-2023",
    stateName: "Punjab",
    year: 2023,
    totalRevenue: 95359,
    totalExpenditure: 107931,
    fiscalDeficit: 12572,
    gsdpPercentage: 3.8,
    categories: {
      "Agriculture": 9714,
      "Education": 19428,
      "Health": 6476,
      "Transport": 6476,
      "Urban Development": 10793,
      "Energy": 5397,
      "Rural Development": 8634,
    },
    details: []
  },

  // Andhra Pradesh
  {
    id: "sb-ap-2023",
    stateName: "Andhra Pradesh",
    year: 2023,
    totalRevenue: 163866,
    totalExpenditure: 188230,
    fiscalDeficit: 24364,
    gsdpPercentage: 2.8,
    categories: {
      "Agriculture": 16941,
      "Education": 33881,
      "Health": 11294,
      "Transport": 11294,
      "Urban Development": 18823,
      "Energy": 9412,
      "Rural Development": 15058,
    },
    details: []
  },

  // Telangana
  {
    id: "sb-tl-2023",
    stateName: "Telangana",
    year: 2023,
    totalRevenue: 139727,
    totalExpenditure: 152491,
    fiscalDeficit: 12764,
    gsdpPercentage: 2.2,
    categories: {
      "Agriculture": 13724,
      "Education": 27448,
      "Health": 9149,
      "Transport": 9149,
      "Urban Development": 15249,
      "Energy": 7625,
      "Rural Development": 12199,
    },
    details: []
  },

  // Odisha
  {
    id: "sb-od-2023",
    stateName: "Odisha",
    year: 2023,
    totalRevenue: 110657,
    totalExpenditure: 125874,
    fiscalDeficit: 15217,
    gsdpPercentage: 3.1,
    categories: {
      "Agriculture": 11329,
      "Education": 22657,
      "Health": 7552,
      "Transport": 7552,
      "Urban Development": 12587,
      "Energy": 6294,
      "Rural Development": 10070,
    },
    details: []
  },

  // Madhya Pradesh
  {
    id: "sb-mp-2023",
    stateName: "Madhya Pradesh",
    year: 2023,
    totalRevenue: 149372,
    totalExpenditure: 171256,
    fiscalDeficit: 21884,
    gsdpPercentage: 3.2,
    categories: {
      "Agriculture": 15413,
      "Education": 30826,
      "Health": 10275,
      "Transport": 10275,
      "Urban Development": 17126,
      "Energy": 8563,
      "Rural Development": 13700,
    },
    details: []
  },

  // Chhattisgarh
  {
    id: "sb-cg-2023",
    stateName: "Chhattisgarh",
    year: 2023,
    totalRevenue: 85763,
    totalExpenditure: 95281,
    fiscalDeficit: 9518,
    gsdpPercentage: 2.9,
    categories: {
      "Agriculture": 8575,
      "Education": 17151,
      "Health": 5717,
      "Transport": 5717,
      "Urban Development": 9528,
      "Energy": 4764,
      "Rural Development": 7622,
    },
    details: []
  },

  // Assam
  {
    id: "sb-as-2023",
    stateName: "Assam",
    year: 2023,
    totalRevenue: 79142,
    totalExpenditure: 89963,
    fiscalDeficit: 10821,
    gsdpPercentage: 3.4,
    categories: {
      "Agriculture": 8097,
      "Education": 16193,
      "Health": 5398,
      "Transport": 5398,
      "Urban Development": 8996,
      "Energy": 4498,
      "Rural Development": 7197,
    },
    details: []
  },

  // Haryana
  {
    id: "sb-hr-2023",
    stateName: "Haryana",
    year: 2023,
    totalRevenue: 84548,
    totalExpenditure: 97524,
    fiscalDeficit: 12976,
    gsdpPercentage: 2.8,
    categories: {
      "Agriculture": 8777,
      "Education": 17554,
      "Health": 5851,
      "Transport": 5851,
      "Urban Development": 9752,
      "Energy": 4876,
      "Rural Development": 7802,
    },
    details: []
  },

  // Jharkhand
  {
    id: "sb-jh-2023",
    stateName: "Jharkhand",
    year: 2023,
    totalRevenue: 73204,
    totalExpenditure: 81914,
    fiscalDeficit: 8710,
    gsdpPercentage: 2.9,
    categories: {
      "Agriculture": 7372,
      "Education": 14744,
      "Health": 4915,
      "Transport": 4915,
      "Urban Development": 8191,
      "Energy": 4096,
      "Rural Development": 6553,
    },
    details: []
  }
];

// Economic Indicators
export const economicIndicators: EconomicIndicator[] = [
  {
    year: 2020,
    gdp: 14569000,
    gdpGrowthRate: 4.0,
    perCapitaIncome: 107000,
    inflation: 6.2,
    unemploymentRate: 7.6
  },
  {
    year: 2021,
    gdp: 15513000,
    gdpGrowthRate: 6.5,
    perCapitaIncome: 113000,
    inflation: 5.5,
    unemploymentRate: 8.0
  },
  {
    year: 2022,
    gdp: 17950000,
    gdpGrowthRate: 8.7,
    perCapitaIncome: 129500,
    inflation: 6.7,
    unemploymentRate: 7.8
  },
  {
    year: 2023,
    gdp: 19583000,
    gdpGrowthRate: 7.0,
    perCapitaIncome: 140000,
    inflation: 5.7,
    unemploymentRate: 7.2
  },
  {
    year: 2024,
    gdp: 21023000,
    gdpGrowthRate: 7.3,
    perCapitaIncome: 150000,
    inflation: 4.5,
    unemploymentRate: 6.8
  }
];

// Sample citizen feedback
export const citizenFeedback: CitizenComment[] = [
  {
    id: "cf-001",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    state: "Maharashtra",
    budgetType: "central",
    year: 2023,
    category: "Healthcare",
    comment: "The healthcare budget allocation should be increased for better rural healthcare infrastructure.",
    sentiment: "negative",
    timestamp: "2023-02-15T09:30:00Z"
  },
  {
    id: "cf-002",
    name: "Priya Patel",
    email: "priyap@example.com",
    state: "Gujarat",
    budgetType: "central",
    year: 2023,
    category: "Education",
    comment: "I appreciate the increase in education spending, but we need more focus on digital education.",
    sentiment: "positive",
    timestamp: "2023-02-16T14:20:00Z"
  },
  {
    id: "cf-003",
    name: "Suresh Kumar",
    email: "sureshk@example.com",
    state: "Tamil Nadu",
    budgetType: "state",
    stateId: "Tamil Nadu",
    year: 2023,
    category: "Infrastructure",
    comment: "Tamil Nadu's infrastructure budget is well-balanced, but needs more focus on rural road development.",
    sentiment: "neutral",
    timestamp: "2023-02-17T10:45:00Z"
  },
  {
    id: "cf-004",
    name: "Ananya Singh",
    email: "ananya.s@example.com",
    state: "Karnataka",
    budgetType: "central",
    year: 2023,
    category: "Agriculture",
    comment: "The agricultural subsidies should be more targeted towards small farmers rather than large corporations.",
    sentiment: "negative",
    timestamp: "2023-02-18T16:50:00Z"
  },
  {
    id: "cf-005",
    name: "Vikram Desai",
    email: "vikram.d@example.com",
    state: "Maharashtra",
    budgetType: "state",
    stateId: "Maharashtra",
    year: 2023,
    category: "Overall Budget",
    comment: "Maharashtra's budget this year shows good fiscal discipline with controlled deficit.",
    sentiment: "positive",
    timestamp: "2023-02-19T11:25:00Z"
  },
  {
    id: "cf-006",
    name: "Deepa Reddy",
    email: "deepar@example.com",
    state: "Telangana",
    budgetType: "central",
    year: 2023,
    category: "Taxation",
    comment: "The GST simplification measures in this budget are welcome, but small businesses still need more relief.",
    sentiment: "neutral",
    timestamp: "2023-02-20T13:15:00Z"
  }
];
