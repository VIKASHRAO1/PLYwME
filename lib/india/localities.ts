/**
 * Cities / towns for every state, with geo coordinates so the map can centre
 * anywhere in India, plus localities (area / region) for major cities.
 */

export interface CityInfo {
  name: string
  district: string
  lat: number
  lng: number
  /** Localities / areas / regions inside the city. */
  areas?: string[]
}

/** Generic areas used when a smaller town has no hand-curated locality list. */
export const GENERIC_AREAS = [
  "City Centre",
  "Civil Lines",
  "Station Road",
  "Main Market",
  "Old Town",
  "New Colony",
  "Industrial Area",
  "Ring Road",
  "Bypass Road",
  "Outer Zone",
]

export const CITIES: Record<string, CityInfo[]> = {
  "Andhra Pradesh": [
    {
      name: "Visakhapatnam",
      district: "Visakhapatnam",
      lat: 17.6868,
      lng: 83.2185,
      areas: [
        "MVP Colony", "Dwaraka Nagar", "Gajuwaka", "Madhurawada", "Seethammadhara", "Rushikonda",
        "Akkayyapalem", "Beach Road", "Kancharapalem", "Pendurthi",
      ],
    },
    {
      name: "Vijayawada",
      district: "NTR",
      lat: 16.5062,
      lng: 80.648,
      areas: [
        "Benz Circle", "Patamata", "Gunadala", "Labbipet", "Bhavanipuram", "Auto Nagar",
        "Machavaram", "Poranki", "Kanuru", "Ramavarappadu",
      ],
    },
    { name: "Guntur", district: "Guntur", lat: 16.3067, lng: 80.4365, areas: ["Brodipet", "Arundelpet", "Lakshmipuram", "Nallapadu", "Pattabhipuram", "Gorantla"] },
    { name: "Nellore", district: "Sri Potti Sriramulu Nellore", lat: 14.4426, lng: 79.9865, areas: ["Dargamitta", "Magunta Layout", "Ramalingapuram", "Vedayapalem"] },
    { name: "Tirupati", district: "Tirupati", lat: 13.6288, lng: 79.4192, areas: ["Alipiri", "Tiruchanoor", "Korlagunta", "Air Bypass Road", "SV University"] },
    { name: "Kurnool", district: "Kurnool", lat: 15.8281, lng: 78.0373, areas: ["Bellary Road", "Nandyal Checkpost", "Budhawarpet", "Kallur"] },
    { name: "Rajahmundry", district: "East Godavari", lat: 16.9891, lng: 81.7837 },
    { name: "Kakinada", district: "Kakinada", lat: 16.9891, lng: 82.2475 },
    { name: "Anantapur", district: "Ananthapuramu", lat: 14.6819, lng: 77.6006 },
    { name: "Kadapa", district: "YSR Kadapa", lat: 14.4674, lng: 78.8241 },
    { name: "Eluru", district: "Eluru", lat: 16.7107, lng: 81.0952 },
    { name: "Ongole", district: "Prakasam", lat: 15.5057, lng: 80.049 },
  ],
  "Arunachal Pradesh": [
    { name: "Itanagar", district: "Papum Pare", lat: 27.0844, lng: 93.6053, areas: ["Ganga Market", "Naharlagun", "Nirjuli", "Chandranagar"] },
    { name: "Naharlagun", district: "Papum Pare", lat: 27.1039, lng: 93.6957 },
    { name: "Pasighat", district: "East Siang", lat: 28.0667, lng: 95.3333 },
    { name: "Tawang", district: "Tawang", lat: 27.5859, lng: 91.8594 },
    { name: "Ziro", district: "Lower Subansiri", lat: 27.5449, lng: 93.8362 },
    { name: "Tezu", district: "Lohit", lat: 27.9167, lng: 96.1667 },
  ],
  Assam: [
    {
      name: "Guwahati",
      district: "Kamrup Metropolitan",
      lat: 26.1445,
      lng: 91.7362,
      areas: [
        "Dispur", "Beltola", "Zoo Road", "Six Mile", "Chandmari", "Paltan Bazaar", "Ganeshguri",
        "Hatigaon", "Maligaon", "Khanapara",
      ],
    },
    { name: "Dibrugarh", district: "Dibrugarh", lat: 27.4728, lng: 94.912, areas: ["Chowkidinghee", "Amolapatty", "Mancotta Road", "Naliapool"] },
    { name: "Silchar", district: "Cachar", lat: 24.8333, lng: 92.7789, areas: ["Ambicapatty", "Tarapur", "Meherpur", "Rangirkhari"] },
    { name: "Jorhat", district: "Jorhat", lat: 26.7509, lng: 94.2037 },
    { name: "Nagaon", district: "Nagaon", lat: 26.3464, lng: 92.6836 },
    { name: "Tinsukia", district: "Tinsukia", lat: 27.4922, lng: 95.3468 },
    { name: "Tezpur", district: "Sonitpur", lat: 26.6338, lng: 92.7926 },
    { name: "Bongaigaon", district: "Bongaigaon", lat: 26.4831, lng: 90.5583 },
  ],
  Bihar: [
    {
      name: "Patna",
      district: "Patna",
      lat: 25.5941,
      lng: 85.1376,
      areas: [
        "Boring Road", "Kankarbagh", "Patliputra Colony", "Rajendra Nagar", "Bailey Road",
        "Danapur", "Gandhi Maidan", "Ashok Rajpath", "Digha", "Phulwari Sharif",
      ],
    },
    { name: "Gaya", district: "Gaya", lat: 24.7955, lng: 85.0002, areas: ["Bodh Gaya", "Delha", "Chandauti", "Manpur"] },
    { name: "Bhagalpur", district: "Bhagalpur", lat: 25.2425, lng: 86.9842, areas: ["Adampur", "Tilkamanjhi", "Sabour", "Barari"] },
    { name: "Muzaffarpur", district: "Muzaffarpur", lat: 26.1197, lng: 85.3910, areas: ["Kalambagh Road", "Mithanpura", "Bela", "Motijheel"] },
    { name: "Darbhanga", district: "Darbhanga", lat: 26.1542, lng: 85.8918 },
    { name: "Purnia", district: "Purnia", lat: 25.7771, lng: 87.4753 },
    { name: "Begusarai", district: "Begusarai", lat: 25.4182, lng: 86.1272 },
    { name: "Ara", district: "Bhojpur", lat: 25.5541, lng: 84.6603 },
    { name: "Chhapra", district: "Saran", lat: 25.7815, lng: 84.7274 },
    { name: "Katihar", district: "Katihar", lat: 25.5388, lng: 87.5714 },
  ],
  Chhattisgarh: [
    {
      name: "Raipur",
      district: "Raipur",
      lat: 21.2514,
      lng: 81.6296,
      areas: ["Shankar Nagar", "Telibandha", "Pandri", "Devendra Nagar", "Amanaka", "New Rajendra Nagar", "Bhatagaon"],
    },
    { name: "Bhilai", district: "Durg", lat: 21.1938, lng: 81.3509, areas: ["Sector 6", "Nehru Nagar", "Supela", "Khursipar", "Smriti Nagar"] },
    { name: "Bilaspur", district: "Bilaspur", lat: 22.0797, lng: 82.1409, areas: ["Vyapar Vihar", "Sarkanda", "Tifra", "Mangla"] },
    { name: "Korba", district: "Korba", lat: 22.3595, lng: 82.7501 },
    { name: "Durg", district: "Durg", lat: 21.1901, lng: 81.2849 },
    { name: "Raigarh", district: "Raigarh", lat: 21.8974, lng: 83.395 },
    { name: "Jagdalpur", district: "Bastar", lat: 19.0748, lng: 82.0037 },
    { name: "Ambikapur", district: "Surguja", lat: 23.1204, lng: 83.1959 },
  ],
  Goa: [
    { name: "Panaji", district: "North Goa", lat: 15.4909, lng: 73.8278, areas: ["Miramar", "Dona Paula", "Campal", "Altinho", "Taleigao", "Ribandar"] },
    { name: "Margao", district: "South Goa", lat: 15.2832, lng: 73.9862, areas: ["Fatorda", "Aquem", "Davorlim", "Comba"] },
    { name: "Vasco da Gama", district: "South Goa", lat: 15.3981, lng: 73.8113, areas: ["Baina", "Chicalim", "Mangor Hill", "Sada"] },
    { name: "Mapusa", district: "North Goa", lat: 15.5937, lng: 73.8142, areas: ["Khorlim", "Peddem", "Duler"] },
    { name: "Calangute", district: "North Goa", lat: 15.5439, lng: 73.7553 },
    { name: "Ponda", district: "North Goa", lat: 15.4027, lng: 74.0078 },
  ],
  Gujarat: [
    {
      name: "Ahmedabad",
      district: "Ahmedabad",
      lat: 23.0225,
      lng: 72.5714,
      areas: [
        "Satellite", "Bopal", "Maninagar", "Navrangpura", "Vastrapur", "Prahlad Nagar", "SG Highway",
        "Chandkheda", "Naranpura", "Thaltej", "Gota", "Nikol",
      ],
    },
    {
      name: "Surat",
      district: "Surat",
      lat: 21.1702,
      lng: 72.8311,
      areas: ["Adajan", "Vesu", "Piplod", "Katargam", "Varachha", "Athwa", "Pal", "Dumas Road"],
    },
    {
      name: "Vadodara",
      district: "Vadodara",
      lat: 22.3072,
      lng: 73.1812,
      areas: ["Alkapuri", "Gotri", "Manjalpur", "Karelibaug", "Sayajigunj", "Waghodia Road", "Akota"],
    },
    { name: "Rajkot", district: "Rajkot", lat: 22.3039, lng: 70.8022, areas: ["Kalawad Road", "University Road", "Raiya Road", "Gondal Road", "Mavdi"] },
    { name: "Gandhinagar", district: "Gandhinagar", lat: 23.2156, lng: 72.6369, areas: ["Sector 21", "Infocity", "Kudasan", "Sargasan", "Randesan"] },
    { name: "Bhavnagar", district: "Bhavnagar", lat: 21.7645, lng: 72.1519 },
    { name: "Jamnagar", district: "Jamnagar", lat: 22.4707, lng: 70.0577 },
    { name: "Junagadh", district: "Junagadh", lat: 21.5222, lng: 70.4579 },
    { name: "Anand", district: "Anand", lat: 22.5645, lng: 72.9289 },
    { name: "Bharuch", district: "Bharuch", lat: 21.7051, lng: 72.9959 },
    { name: "Nadiad", district: "Kheda", lat: 22.6916, lng: 72.8634 },
    { name: "Mehsana", district: "Mehsana", lat: 23.588, lng: 72.3693 },
  ],
  Haryana: [
    {
      name: "Gurugram",
      district: "Gurugram",
      lat: 28.4595,
      lng: 77.0266,
      areas: [
        "DLF Cyber City", "Sector 29", "Sohna Road", "Golf Course Road", "MG Road", "Palam Vihar",
        "Sushant Lok", "New Gurugram", "Manesar", "Sector 56",
      ],
    },
    {
      name: "Faridabad",
      district: "Faridabad",
      lat: 28.4089,
      lng: 77.3178,
      areas: ["NIT", "Sector 15", "Ballabgarh", "Greater Faridabad", "Old Faridabad", "Sector 21C"],
    },
    { name: "Panchkula", district: "Panchkula", lat: 30.6942, lng: 76.8606, areas: ["Sector 5", "Sector 20", "Pinjore", "Kalka"] },
    { name: "Hisar", district: "Hisar", lat: 29.1492, lng: 75.7217 },
    { name: "Rohtak", district: "Rohtak", lat: 28.8955, lng: 76.6066 },
    { name: "Panipat", district: "Panipat", lat: 29.3909, lng: 76.9635 },
    { name: "Karnal", district: "Karnal", lat: 29.6857, lng: 76.9905 },
    { name: "Ambala", district: "Ambala", lat: 30.3782, lng: 76.7767 },
    { name: "Sonipat", district: "Sonipat", lat: 28.9931, lng: 77.0151 },
    { name: "Yamunanagar", district: "Yamunanagar", lat: 30.129, lng: 77.2674 },
  ],
  "Himachal Pradesh": [
    { name: "Shimla", district: "Shimla", lat: 31.1048, lng: 77.1734, areas: ["The Ridge", "Sanjauli", "Mall Road", "Summer Hill", "New Shimla", "Chhota Shimla"] },
    { name: "Dharamshala", district: "Kangra", lat: 32.219, lng: 76.3234, areas: ["McLeod Ganj", "Kotwali Bazaar", "Sidhbari", "Sidhpur"] },
    { name: "Solan", district: "Solan", lat: 30.9045, lng: 77.0967 },
    { name: "Mandi", district: "Mandi", lat: 31.7084, lng: 76.9319 },
    { name: "Kullu", district: "Kullu", lat: 31.9578, lng: 77.1093 },
    { name: "Manali", district: "Kullu", lat: 32.2432, lng: 77.1892 },
    { name: "Bilaspur", district: "Bilaspur", lat: 31.3324, lng: 76.7573 },
    { name: "Una", district: "Una", lat: 31.4685, lng: 76.2708 },
  ],
  Jharkhand: [
    {
      name: "Ranchi",
      district: "Ranchi",
      lat: 23.3441,
      lng: 85.3096,
      areas: ["Lalpur", "Harmu", "Doranda", "Kanke", "Hinoo", "Ashok Nagar", "Bariatu", "Argora"],
    },
    { name: "Jamshedpur", district: "East Singhbhum", lat: 22.8046, lng: 86.2029, areas: ["Bistupur", "Sakchi", "Kadma", "Sonari", "Mango", "Telco"] },
    { name: "Dhanbad", district: "Dhanbad", lat: 23.7957, lng: 86.4304, areas: ["Bank More", "Hirapur", "Saraidhela", "Jharia"] },
    { name: "Bokaro", district: "Bokaro", lat: 23.6693, lng: 86.1511, areas: ["Sector 4", "Sector 9", "Chas", "City Centre"] },
    { name: "Hazaribagh", district: "Hazaribagh", lat: 23.9925, lng: 85.3637 },
    { name: "Deoghar", district: "Deoghar", lat: 24.4823, lng: 86.6969 },
    { name: "Ramgarh", district: "Ramgarh", lat: 23.6307, lng: 85.5205 },
  ],
  Karnataka: [
    {
      name: "Bengaluru",
      district: "Bengaluru Urban",
      lat: 12.9716,
      lng: 77.5946,
      areas: [
        "Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Jayanagar", "Marathahalli",
        "Electronic City", "Rajajinagar", "Hebbal", "Yelahanka", "BTM Layout", "Bellandur",
        "Basavanagudi", "Malleshwaram", "JP Nagar", "Banashankari", "Sarjapur Road", "Kalyan Nagar",
      ],
    },
    {
      name: "Mysuru",
      district: "Mysuru",
      lat: 12.2958,
      lng: 76.6394,
      areas: ["Vijayanagar", "Kuvempunagar", "Saraswathipuram", "Gokulam", "Hebbal", "JP Nagar"],
    },
    { name: "Mangaluru", district: "Dakshina Kannada", lat: 12.9141, lng: 74.856, areas: ["Kadri", "Bejai", "Hampankatta", "Surathkal", "Kankanady", "Derebail"] },
    { name: "Hubballi", district: "Dharwad", lat: 15.3647, lng: 75.124, areas: ["Vidyanagar", "Gokul Road", "Keshwapur", "Unkal"] },
    { name: "Belagavi", district: "Belagavi", lat: 15.8497, lng: 74.4977, areas: ["Camp", "Tilakwadi", "Shahapur", "Udyambag"] },
    { name: "Davanagere", district: "Davanagere", lat: 14.4644, lng: 75.9218 },
    { name: "Ballari", district: "Ballari", lat: 15.1394, lng: 76.9214 },
    { name: "Kalaburagi", district: "Kalaburagi", lat: 17.3297, lng: 76.8343 },
    { name: "Shivamogga", district: "Shivamogga", lat: 13.9299, lng: 75.5681 },
    { name: "Tumakuru", district: "Tumakuru", lat: 13.3409, lng: 77.101 },
    { name: "Udupi", district: "Udupi", lat: 13.3409, lng: 74.7421 },
    { name: "Hassan", district: "Hassan", lat: 13.0072, lng: 76.0962 },
  ],
  Kerala: [
    {
      name: "Thiruvananthapuram",
      district: "Thiruvananthapuram",
      lat: 8.5241,
      lng: 76.9366,
      areas: ["Kowdiar", "Technopark", "Vazhuthacaud", "Pattom", "Kazhakoottam", "Sreekaryam", "Thampanoor"],
    },
    {
      name: "Kochi",
      district: "Ernakulam",
      lat: 9.9312,
      lng: 76.2673,
      areas: ["Kakkanad", "Fort Kochi", "Edappally", "Marine Drive", "Vyttila", "Palarivattom", "Aluva", "Kaloor"],
    },
    { name: "Kozhikode", district: "Kozhikode", lat: 11.2588, lng: 75.7804, areas: ["Mavoor Road", "Kallai", "Beypore", "Nadakkavu", "Medical College"] },
    { name: "Thrissur", district: "Thrissur", lat: 10.5276, lng: 76.2144, areas: ["Round East", "Ollur", "Ayyanthole", "Poothole"] },
    { name: "Kollam", district: "Kollam", lat: 8.8932, lng: 76.6141 },
    { name: "Alappuzha", district: "Alappuzha", lat: 9.4981, lng: 76.3388 },
    { name: "Palakkad", district: "Palakkad", lat: 10.7867, lng: 76.6548 },
    { name: "Kannur", district: "Kannur", lat: 11.8745, lng: 75.3704 },
    { name: "Kottayam", district: "Kottayam", lat: 9.5916, lng: 76.5222 },
    { name: "Malappuram", district: "Malappuram", lat: 11.041, lng: 76.0788 },
  ],
  "Madhya Pradesh": [
    {
      name: "Indore",
      district: "Indore",
      lat: 22.7196,
      lng: 75.8577,
      areas: [
        "Vijay Nagar", "Palasia", "Rau", "Bhawarkuan", "Sudama Nagar", "Scheme 78", "Rajendra Nagar",
        "Annapurna", "AB Road", "Khajrana",
      ],
    },
    {
      name: "Bhopal",
      district: "Bhopal",
      lat: 23.2599,
      lng: 77.4126,
      areas: ["Arera Colony", "MP Nagar", "Kolar Road", "Hoshangabad Road", "Shahpura", "Bairagarh", "Ayodhya Bypass"],
    },
    { name: "Jabalpur", district: "Jabalpur", lat: 23.1815, lng: 79.9864, areas: ["Wright Town", "Napier Town", "Vijay Nagar", "Ranjhi", "Gorakhpur"] },
    { name: "Gwalior", district: "Gwalior", lat: 26.2183, lng: 78.1828, areas: ["Lashkar", "Morar", "City Centre", "Thatipur", "Gola Ka Mandir"] },
    { name: "Ujjain", district: "Ujjain", lat: 23.1793, lng: 75.7849, areas: ["Freeganj", "Mahakal Area", "Nanakheda", "Agar Road"] },
    { name: "Sagar", district: "Sagar", lat: 23.8388, lng: 78.7378 },
    { name: "Dewas", district: "Dewas", lat: 22.9676, lng: 76.0534 },
    { name: "Satna", district: "Satna", lat: 24.5667, lng: 80.8333 },
    { name: "Rewa", district: "Rewa", lat: 24.5362, lng: 81.3037 },
    { name: "Ratlam", district: "Ratlam", lat: 23.3315, lng: 75.0367 },
  ],
  Maharashtra: [
    {
      name: "Mumbai",
      district: "Mumbai City",
      lat: 19.076,
      lng: 72.8777,
      areas: [
        "Andheri", "Bandra", "Dadar", "Colaba", "Powai", "Malad", "Borivali", "Goregaon", "Juhu",
        "Worli", "Lower Parel", "Chembur", "Ghatkopar", "Vile Parle", "Kurla", "Mulund", "Marine Lines",
      ],
    },
    {
      name: "Pune",
      district: "Pune",
      lat: 18.5204,
      lng: 73.8567,
      areas: [
        "Kothrud", "Hinjewadi", "Baner", "Viman Nagar", "Kharadi", "Aundh", "Wakad", "Hadapsar",
        "Camp", "Koregaon Park", "Pimpri", "Chinchwad", "Katraj", "Magarpatta",
      ],
    },
    {
      name: "Nagpur",
      district: "Nagpur",
      lat: 21.1458,
      lng: 79.0882,
      areas: ["Dharampeth", "Sadar", "Manish Nagar", "Wardha Road", "Hingna", "Civil Lines", "Pratap Nagar"],
    },
    { name: "Thane", district: "Thane", lat: 19.2183, lng: 72.9781, areas: ["Ghodbunder Road", "Wagle Estate", "Kolshet", "Majiwada", "Naupada"] },
    { name: "Navi Mumbai", district: "Thane", lat: 19.033, lng: 73.0297, areas: ["Vashi", "Nerul", "Belapur", "Kharghar", "Airoli", "Panvel"] },
    { name: "Nashik", district: "Nashik", lat: 19.9975, lng: 73.7898, areas: ["College Road", "Gangapur Road", "Indira Nagar", "Nashik Road", "Panchavati"] },
    { name: "Chhatrapati Sambhajinagar", district: "Chhatrapati Sambhajinagar", lat: 19.8762, lng: 75.3433, areas: ["CIDCO", "Garkheda", "Jalna Road", "Waluj"] },
    { name: "Solapur", district: "Solapur", lat: 17.6599, lng: 75.9064 },
    { name: "Kolhapur", district: "Kolhapur", lat: 16.705, lng: 74.2433 },
    { name: "Amravati", district: "Amravati", lat: 20.9374, lng: 77.7796 },
    { name: "Nanded", district: "Nanded", lat: 19.1383, lng: 77.321 },
    { name: "Sangli", district: "Sangli", lat: 16.8524, lng: 74.5815 },
    { name: "Jalgaon", district: "Jalgaon", lat: 21.0077, lng: 75.5626 },
    { name: "Latur", district: "Latur", lat: 18.4088, lng: 76.5604 },
  ],
  Manipur: [
    { name: "Imphal", district: "Imphal West", lat: 24.817, lng: 93.9368, areas: ["Thangal Bazar", "Sagolband", "Uripok", "Singjamei", "Lamphelpat"] },
    { name: "Thoubal", district: "Thoubal", lat: 24.6377, lng: 94.0119 },
    { name: "Bishnupur", district: "Bishnupur", lat: 24.6297, lng: 93.7757 },
    { name: "Churachandpur", district: "Churachandpur", lat: 24.3333, lng: 93.6833 },
    { name: "Ukhrul", district: "Ukhrul", lat: 25.0503, lng: 94.3623 },
  ],
  Meghalaya: [
    { name: "Shillong", district: "East Khasi Hills", lat: 25.5788, lng: 91.8933, areas: ["Police Bazar", "Laitumkhrah", "Nongthymmai", "Mawlai", "Upper Shillong"] },
    { name: "Tura", district: "West Garo Hills", lat: 25.5142, lng: 90.2026 },
    { name: "Jowai", district: "West Jaintia Hills", lat: 25.4405, lng: 92.1961 },
    { name: "Nongstoin", district: "West Khasi Hills", lat: 25.5167, lng: 91.2667 },
  ],
  Mizoram: [
    { name: "Aizawl", district: "Aizawl", lat: 23.7271, lng: 92.7176, areas: ["Chanmari", "Dawrpui", "Bawngkawn", "Zarkawt", "Ramhlun"] },
    { name: "Lunglei", district: "Lunglei", lat: 22.8879, lng: 92.7337 },
    { name: "Champhai", district: "Champhai", lat: 23.4565, lng: 93.3283 },
    { name: "Serchhip", district: "Serchhip", lat: 23.3416, lng: 92.8465 },
  ],
  Nagaland: [
    { name: "Kohima", district: "Kohima", lat: 25.6751, lng: 94.1086, areas: ["Razhu Point", "Dimapur Road", "Bayavu Hill", "Jail Colony"] },
    { name: "Dimapur", district: "Dimapur", lat: 25.9063, lng: 93.7276, areas: ["City Tower", "Purana Bazar", "Chumukedima", "Duncan Basti"] },
    { name: "Mokokchung", district: "Mokokchung", lat: 26.3167, lng: 94.5167 },
    { name: "Wokha", district: "Wokha", lat: 26.0929, lng: 94.2611 },
  ],
  Odisha: [
    {
      name: "Bhubaneswar",
      district: "Khordha",
      lat: 20.2961,
      lng: 85.8245,
      areas: ["Patia", "Saheed Nagar", "Chandrasekharpur", "Jaydev Vihar", "Khandagiri", "Nayapalli", "Rasulgarh"],
    },
    { name: "Cuttack", district: "Cuttack", lat: 20.4625, lng: 85.8828, areas: ["Link Road", "Buxi Bazaar", "Chauliaganj", "Bidanasi"] },
    { name: "Rourkela", district: "Sundargarh", lat: 22.2604, lng: 84.8536, areas: ["Civil Township", "Basanti Colony", "Uditnagar", "Panposh"] },
    { name: "Berhampur", district: "Ganjam", lat: 19.3149, lng: 84.7941 },
    { name: "Sambalpur", district: "Sambalpur", lat: 21.4669, lng: 83.9812 },
    { name: "Puri", district: "Puri", lat: 19.8135, lng: 85.8312 },
    { name: "Balasore", district: "Balasore", lat: 21.4934, lng: 86.9335 },
  ],
  Punjab: [
    {
      name: "Ludhiana",
      district: "Ludhiana",
      lat: 30.901,
      lng: 75.8573,
      areas: ["Sarabha Nagar", "Model Town", "Dugri", "Civil Lines", "Ferozepur Road", "Pakhowal Road", "Jamalpur"],
    },
    { name: "Amritsar", district: "Amritsar", lat: 31.634, lng: 74.8723, areas: ["Ranjit Avenue", "Lawrence Road", "Majitha Road", "Hall Bazaar", "Green Avenue"] },
    { name: "Jalandhar", district: "Jalandhar", lat: 31.326, lng: 75.5762, areas: ["Model Town", "Urban Estate", "Nakodar Road", "Cantt", "Bhagat Singh Colony"] },
    { name: "Patiala", district: "Patiala", lat: 30.3398, lng: 76.3869, areas: ["Urban Estate", "Tripuri", "Rajpura Road", "Leela Bhawan"] },
    { name: "Mohali", district: "Sahibzada Ajit Singh Nagar", lat: 30.7046, lng: 76.7179, areas: ["Phase 7", "Sector 70", "Kharar", "Zirakpur", "Aerocity"] },
    { name: "Bathinda", district: "Bathinda", lat: 30.211, lng: 74.9455 },
    { name: "Pathankot", district: "Pathankot", lat: 32.2643, lng: 75.6421 },
    { name: "Hoshiarpur", district: "Hoshiarpur", lat: 31.5322, lng: 75.9117 },
  ],
  Rajasthan: [
    {
      name: "Jaipur",
      district: "Jaipur",
      lat: 26.9124,
      lng: 75.7873,
      areas: [
        "Malviya Nagar", "Vaishali Nagar", "C-Scheme", "Mansarovar", "Jagatpura", "Tonk Road",
        "Raja Park", "Sodala", "Jhotwara", "Sanganer",
      ],
    },
    { name: "Jodhpur", district: "Jodhpur", lat: 26.2389, lng: 73.0243, areas: ["Sardarpura", "Shastri Nagar", "Ratanada", "Pal Road", "Mandore"] },
    { name: "Udaipur", district: "Udaipur", lat: 24.5854, lng: 73.7125, areas: ["Fatehpura", "Hiran Magri", "Sector 14", "Bhuwana", "Sukhadia Circle"] },
    { name: "Kota", district: "Kota", lat: 25.2138, lng: 75.8648, areas: ["Talwandi", "Vigyan Nagar", "Rajeev Gandhi Nagar", "Jhalawar Road", "Mahaveer Nagar"] },
    { name: "Ajmer", district: "Ajmer", lat: 26.4499, lng: 74.6399, areas: ["Vaishali Nagar", "Pushkar Road", "Civil Lines", "Adarsh Nagar"] },
    { name: "Bikaner", district: "Bikaner", lat: 28.0229, lng: 73.3119 },
    { name: "Alwar", district: "Alwar", lat: 27.5623, lng: 76.6252 },
    { name: "Bhilwara", district: "Bhilwara", lat: 25.3407, lng: 74.6313 },
    { name: "Sikar", district: "Sikar", lat: 27.6094, lng: 75.1399 },
    { name: "Sri Ganganagar", district: "Sri Ganganagar", lat: 29.9038, lng: 73.8772 },
  ],
  Sikkim: [
    { name: "Gangtok", district: "Gangtok", lat: 27.3314, lng: 88.6138, areas: ["MG Marg", "Development Area", "Tadong", "Ranipool", "Deorali"] },
    { name: "Namchi", district: "Namchi", lat: 27.1667, lng: 88.35 },
    { name: "Gyalshing", district: "Gyalshing", lat: 27.2833, lng: 88.2667 },
    { name: "Mangan", district: "Mangan", lat: 27.5079, lng: 88.5321 },
  ],
  "Tamil Nadu": [
    {
      name: "Chennai",
      district: "Chennai",
      lat: 13.0827,
      lng: 80.2707,
      areas: [
        "T. Nagar", "Anna Nagar", "Adyar", "Velachery", "OMR", "Guindy", "Mylapore", "Nungambakkam",
        "Porur", "Tambaram", "Ambattur", "Perungudi", "Besant Nagar", "Kilpauk",
      ],
    },
    {
      name: "Coimbatore",
      district: "Coimbatore",
      lat: 11.0168,
      lng: 76.9558,
      areas: ["RS Puram", "Peelamedu", "Saibaba Colony", "Gandhipuram", "Singanallur", "Vadavalli", "Ganapathy"],
    },
    { name: "Madurai", district: "Madurai", lat: 9.9252, lng: 78.1198, areas: ["Anna Nagar", "KK Nagar", "Villapuram", "Goripalayam", "Thirunagar"] },
    { name: "Tiruchirappalli", district: "Tiruchirappalli", lat: 10.7905, lng: 78.7047, areas: ["Srirangam", "Thillai Nagar", "Cantonment", "KK Nagar"] },
    { name: "Salem", district: "Salem", lat: 11.6643, lng: 78.146, areas: ["Fairlands", "Hasthampatti", "Ammapet", "Suramangalam"] },
    { name: "Tiruppur", district: "Tiruppur", lat: 11.1085, lng: 77.3411 },
    { name: "Vellore", district: "Vellore", lat: 12.9165, lng: 79.1325 },
    { name: "Erode", district: "Erode", lat: 11.341, lng: 77.7172 },
    { name: "Thoothukudi", district: "Thoothukudi", lat: 8.7642, lng: 78.1348 },
    { name: "Thanjavur", district: "Thanjavur", lat: 10.787, lng: 79.1378 },
    { name: "Tirunelveli", district: "Tirunelveli", lat: 8.7139, lng: 77.7567 },
  ],
  Telangana: [
    {
      name: "Hyderabad",
      district: "Hyderabad",
      lat: 17.385,
      lng: 78.4867,
      areas: [
        "Gachibowli", "Hitech City", "Banjara Hills", "Jubilee Hills", "Kukatpally", "Madhapur",
        "Secunderabad", "Begumpet", "Kondapur", "Ameerpet", "LB Nagar", "Uppal", "Manikonda", "Miyapur",
      ],
    },
    { name: "Warangal", district: "Warangal", lat: 17.9689, lng: 79.5941, areas: ["Hanamkonda", "Kazipet", "Subedari", "Balasamudram"] },
    { name: "Nizamabad", district: "Nizamabad", lat: 18.6725, lng: 78.094 },
    { name: "Karimnagar", district: "Karimnagar", lat: 18.4386, lng: 79.1288 },
    { name: "Khammam", district: "Khammam", lat: 17.2473, lng: 80.1514 },
    { name: "Ramagundam", district: "Peddapalli", lat: 18.7594, lng: 79.474 },
    { name: "Mahabubnagar", district: "Mahabubnagar", lat: 16.7488, lng: 77.9853 },
  ],
  Tripura: [
    { name: "Agartala", district: "West Tripura", lat: 23.8315, lng: 91.2868, areas: ["Krishna Nagar", "Ramnagar", "Banamalipur", "Bordowali", "Joynagar"] },
    { name: "Udaipur", district: "Gomati", lat: 23.5333, lng: 91.4833 },
    { name: "Dharmanagar", district: "North Tripura", lat: 24.3667, lng: 92.1667 },
    { name: "Kailashahar", district: "Unakoti", lat: 24.3167, lng: 92.0167 },
  ],
  "Uttar Pradesh": [
    {
      name: "Lucknow",
      district: "Lucknow",
      lat: 26.8467,
      lng: 80.9462,
      areas: [
        "Gomti Nagar", "Hazratganj", "Indira Nagar", "Aliganj", "Alambagh", "Jankipuram",
        "Chinhat", "Rajajipuram", "Aashiana", "Vibhuti Khand",
      ],
    },
    {
      name: "Kanpur",
      district: "Kanpur Nagar",
      lat: 26.4499,
      lng: 80.3319,
      areas: ["Swaroop Nagar", "Kidwai Nagar", "Govind Nagar", "Kalyanpur", "Civil Lines", "Panki"],
    },
    { name: "Noida", district: "Gautam Buddha Nagar", lat: 28.5355, lng: 77.391, areas: ["Sector 18", "Sector 62", "Sector 137", "Greater Noida", "Sector 50", "Noida Extension"] },
    { name: "Ghaziabad", district: "Ghaziabad", lat: 28.6692, lng: 77.4538, areas: ["Indirapuram", "Vaishali", "Raj Nagar Extension", "Kaushambi", "Crossings Republik"] },
    { name: "Agra", district: "Agra", lat: 27.1767, lng: 78.0081, areas: ["Sadar Bazaar", "Dayal Bagh", "Kamla Nagar", "Sikandra", "Taj Ganj"] },
    { name: "Varanasi", district: "Varanasi", lat: 25.3176, lng: 82.9739, areas: ["Lanka", "Sigra", "Bhelupur", "Sarnath", "Mahmoorganj", "Cantt"] },
    { name: "Prayagraj", district: "Prayagraj", lat: 25.4358, lng: 81.8463, areas: ["Civil Lines", "Georgetown", "Naini", "Jhunsi", "Rajapur"] },
    { name: "Meerut", district: "Meerut", lat: 28.9845, lng: 77.7064, areas: ["Shastri Nagar", "Ganga Nagar", "Pallavpuram", "Cantt"] },
    { name: "Bareilly", district: "Bareilly", lat: 28.367, lng: 79.4304 },
    { name: "Gorakhpur", district: "Gorakhpur", lat: 26.7606, lng: 83.3732 },
    { name: "Aligarh", district: "Aligarh", lat: 27.8974, lng: 78.088 },
    { name: "Moradabad", district: "Moradabad", lat: 28.8386, lng: 78.7733 },
    { name: "Jhansi", district: "Jhansi", lat: 25.4484, lng: 78.5685 },
    { name: "Ayodhya", district: "Ayodhya", lat: 26.7922, lng: 82.1998 },
    { name: "Mathura", district: "Mathura", lat: 27.4924, lng: 77.6737 },
    { name: "Saharanpur", district: "Saharanpur", lat: 29.968, lng: 77.5552 },
  ],
  Uttarakhand: [
    { name: "Dehradun", district: "Dehradun", lat: 30.3165, lng: 78.0322, areas: ["Rajpur Road", "Clement Town", "Vasant Vihar", "Sahastradhara", "Prem Nagar", "ISBT"] },
    { name: "Haridwar", district: "Haridwar", lat: 29.9457, lng: 78.1642, areas: ["Har Ki Pauri", "Jwalapur", "Kankhal", "Bhel", "Ranipur"] },
    { name: "Rishikesh", district: "Dehradun", lat: 30.0869, lng: 78.2676, areas: ["Tapovan", "Lakshman Jhula", "Muni Ki Reti", "Swarg Ashram"] },
    { name: "Haldwani", district: "Nainital", lat: 29.2183, lng: 79.5130 },
    { name: "Nainital", district: "Nainital", lat: 29.3919, lng: 79.4542 },
    { name: "Roorkee", district: "Haridwar", lat: 29.8543, lng: 77.888 },
    { name: "Rudrapur", district: "Udham Singh Nagar", lat: 28.9845, lng: 79.4141 },
    { name: "Almora", district: "Almora", lat: 29.5971, lng: 79.6591 },
  ],
  "West Bengal": [
    {
      name: "Kolkata",
      district: "Kolkata",
      lat: 22.5726,
      lng: 88.3639,
      areas: [
        "Salt Lake", "Park Street", "Ballygunge", "New Town", "Behala", "Dum Dum", "Howrah",
        "Jadavpur", "Tollygunge", "Garia", "Rajarhat", "Shyambazar", "Alipore", "Bhowanipore",
      ],
    },
    { name: "Howrah", district: "Howrah", lat: 22.5958, lng: 88.2636, areas: ["Shibpur", "Bally", "Salkia", "Santragachi"] },
    { name: "Siliguri", district: "Darjeeling", lat: 26.7271, lng: 88.3953, areas: ["Sevoke Road", "Hakimpara", "Pradhan Nagar", "Matigara"] },
    { name: "Durgapur", district: "Paschim Bardhaman", lat: 23.5204, lng: 87.3119, areas: ["City Centre", "Benachity", "Bidhannagar", "Steel Township"] },
    { name: "Asansol", district: "Paschim Bardhaman", lat: 23.6739, lng: 86.9524 },
    { name: "Darjeeling", district: "Darjeeling", lat: 27.041, lng: 88.2663 },
    { name: "Kharagpur", district: "Paschim Medinipur", lat: 22.346, lng: 87.2320 },
    { name: "Malda", district: "Malda", lat: 25.0119, lng: 88.1433 },
    { name: "Bardhaman", district: "Purba Bardhaman", lat: 23.2324, lng: 87.8615 },
  ],

  /* ---------------- Union Territories ---------------- */
  "Andaman and Nicobar Islands": [
    { name: "Port Blair", district: "South Andaman", lat: 11.6234, lng: 92.7265, areas: ["Aberdeen Bazaar", "Haddo", "Phoenix Bay", "Garacharma"] },
    { name: "Havelock", district: "South Andaman", lat: 12.0167, lng: 92.9833 },
    { name: "Diglipur", district: "North and Middle Andaman", lat: 13.2667, lng: 92.9833 },
    { name: "Car Nicobar", district: "Nicobar", lat: 9.1667, lng: 92.7833 },
  ],
  Chandigarh: [
    {
      name: "Chandigarh",
      district: "Chandigarh",
      lat: 30.7333,
      lng: 76.7794,
      areas: ["Sector 17", "Sector 22", "Sector 34", "Sector 43", "Manimajra", "Sector 15", "IT Park", "Sector 8"],
    },
  ],
  "Dadra and Nagar Haveli and Daman and Diu": [
    { name: "Silvassa", district: "Dadra and Nagar Haveli", lat: 20.2738, lng: 73.0083, areas: ["Amli", "Naroli", "Masat", "Dadra"] },
    { name: "Daman", district: "Daman", lat: 20.3974, lng: 72.8328, areas: ["Nani Daman", "Moti Daman", "Devka", "Jampore"] },
    { name: "Diu", district: "Diu", lat: 20.7144, lng: 70.9874 },
  ],
  Delhi: [
    {
      name: "New Delhi",
      district: "New Delhi",
      lat: 28.6139,
      lng: 77.209,
      areas: ["Connaught Place", "Chanakyapuri", "Karol Bagh", "Paharganj", "Sarojini Nagar", "Lodhi Road"],
    },
    {
      name: "South Delhi",
      district: "South Delhi",
      lat: 28.5245,
      lng: 77.1855,
      areas: ["Saket", "Hauz Khas", "Green Park", "Vasant Kunj", "Malviya Nagar", "Lajpat Nagar", "Defence Colony", "Chhatarpur"],
    },
    {
      name: "West Delhi",
      district: "West Delhi",
      lat: 28.6663,
      lng: 77.1031,
      areas: ["Janakpuri", "Rajouri Garden", "Tilak Nagar", "Punjabi Bagh", "Uttam Nagar", "Dwarka"],
    },
    {
      name: "North Delhi",
      district: "North Delhi",
      lat: 28.7041,
      lng: 77.1025,
      areas: ["Model Town", "Kamla Nagar", "Civil Lines", "Rohini", "Pitampura", "Ashok Vihar"],
    },
    {
      name: "East Delhi",
      district: "East Delhi",
      lat: 28.6279,
      lng: 77.2952,
      areas: ["Laxmi Nagar", "Preet Vihar", "Mayur Vihar", "Patparganj", "Shahdara", "Krishna Nagar"],
    },
    { name: "Dwarka", district: "South West Delhi", lat: 28.5921, lng: 77.046, areas: ["Sector 6", "Sector 10", "Sector 12", "Sector 21", "Najafgarh"] },
  ],
  "Jammu and Kashmir": [
    { name: "Srinagar", district: "Srinagar", lat: 34.0837, lng: 74.7973, areas: ["Lal Chowk", "Rajbagh", "Hazratbal", "Nishat", "Bemina", "Sanat Nagar"] },
    { name: "Jammu", district: "Jammu", lat: 32.7266, lng: 74.857, areas: ["Gandhi Nagar", "Trikuta Nagar", "Channi Himmat", "Bahu Plaza", "Talab Tillo"] },
    { name: "Anantnag", district: "Anantnag", lat: 33.7311, lng: 75.1487 },
    { name: "Baramulla", district: "Baramulla", lat: 34.1980, lng: 74.3636 },
    { name: "Udhampur", district: "Udhampur", lat: 32.9159, lng: 75.1416 },
    { name: "Katra", district: "Reasi", lat: 32.9917, lng: 74.9319 },
  ],
  Ladakh: [
    { name: "Leh", district: "Leh", lat: 34.1526, lng: 77.5771, areas: ["Main Bazaar", "Changspa", "Choglamsar", "Skara"] },
    { name: "Kargil", district: "Kargil", lat: 34.5539, lng: 76.1349 },
  ],
  Lakshadweep: [
    { name: "Kavaratti", district: "Lakshadweep", lat: 10.5593, lng: 72.6358 },
    { name: "Agatti", district: "Lakshadweep", lat: 10.8497, lng: 72.1953 },
    { name: "Minicoy", district: "Lakshadweep", lat: 8.2833, lng: 73.05 },
  ],
  Puducherry: [
    { name: "Puducherry", district: "Puducherry", lat: 11.9416, lng: 79.8083, areas: ["White Town", "Lawspet", "Muthialpet", "Reddiarpalayam", "Auroville"] },
    { name: "Karaikal", district: "Karaikal", lat: 10.9254, lng: 79.8380 },
    { name: "Mahe", district: "Mahe", lat: 11.7011, lng: 75.5367 },
    { name: "Yanam", district: "Yanam", lat: 16.7333, lng: 82.2167 },
  ],
}

export function getCities(state: string): CityInfo[] {
  return CITIES[state] ?? []
}

export function getCitiesForDistrict(state: string, district: string): CityInfo[] {
  const all = getCities(state)
  const matched = all.filter((c) => c.district === district)
  // Districts without a curated city fall back to a city named after the district.
  if (matched.length) return matched
  const st = all[0]
  return [
    {
      name: district,
      district,
      lat: st ? st.lat : 22.9734,
      lng: st ? st.lng : 78.6569,
    },
  ]
}

export function getAreas(state: string, city: string): string[] {
  const found = getCities(state).find((c) => c.name === city)
  return found?.areas?.length ? found.areas : GENERIC_AREAS
}

export function getCityGeo(state: string, city: string): { lat: number; lng: number } {
  const found = getCities(state).find((c) => c.name === city)
  if (found) return { lat: found.lat, lng: found.lng }
  const first = getCities(state)[0]
  return first ? { lat: first.lat, lng: first.lng } : { lat: 22.9734, lng: 78.6569 }
}

export const TOTAL_CITIES = Object.values(CITIES).reduce((n, c) => n + c.length, 0)
