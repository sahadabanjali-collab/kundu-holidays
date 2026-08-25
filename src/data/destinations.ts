import { Destination } from '../types';
import { ASSETS } from '../assets/images';

export const DESTINATIONS: Destination[] = [
  {
    id: 'sundarban',
    slug: 'sundarban',
    name: 'Sundarban',
    category: 'Domestic',
    stateOrCountry: 'West Bengal, India',
    tagline: 'Mangrove Forests, Delta Rivers & Special Ilish Utsav',
    heroImage: ASSETS.destinations.sundarban,
    thumbnailImage: ASSETS.destinations.sundarban,
    posterImage: ASSETS.destinations.sundarbanIlishPoster,
    featuredPrice: '₹5,999/- P.P',
    festivalPackage: {
      title: 'Sundarban Ilish Utsav (Hilsa Festival Special Tour)',
      bengaliTitle: 'সুন্দরবনে ইলিশ উৎসব',
      duration: '3 Days / 2 Nights',
      price: '₹5,999/-',
      priceSubtitle: 'P.P (Kolkata to Kolkata by AC Luxury Coach)',
      travelDates: '14, 15, 16 August, 2026 (Upcoming Seasonal Batches Available)',
      tagline: 'প্রকৃতি, নদী আর ইলিশের এক অপূর্ব উৎসব (A wonderful celebration of nature, river, and authentic Hilsa delicacies)',
      transport: 'AC Luxury Coach (Kolkata to Kolkata round trip) & Tourist Boat Safari',
      hotelStay: 'Comfortable Hotel / Tourist Lodge Stay in Sundarban',
      meals: 'Morning Tea, Breakfast, Grand Lunch with Hilsa Specialities, Evening Snacks & Dinner',
      safari: 'Thrilling Mangrove Delta Boat Safari & Watch Tower Sightseeing',
      menuHighlight: 'ইলিশের স্বাদে ভরপুর বিশেষ মেনু (Special Hilsa Menu filled with Shorshe Ilish, Bhapa Ilish & more)',
      posterImage: ASSETS.destinations.sundarbanIlishPoster,
      phones: ['9051177785', '9836137742', '7001198306'],
      email: 'kunduholidays.events@gmail.com',
      branches: ['Laketown', 'Rajarhat', 'Kolkata']
    },
    overviewPlaceholder: 'Experience the magic of Sundarban with Kundu Holidays & Events! Featuring our special 3-Day Sundarban Ilish Utsav (সুন্দরবনে ইলিশ উৎসব), celebrate the enchanting mangrove forests, river delta waterways, Royal Bengal Tiger habitats, traditional Baul / tribal cultural folk dance, and a lavish authentic Hilsa fish menu.',
    highlightsPlaceholder: [
      'Sundarban Mangrove Delta & Core Area Boat Safari',
      'Watch Tower Visits (Sajnekhali, Sudhanyakhali, Dobanki)',
      'Special Ilish Utsav Grand Feast & Authentic Bengali Menu',
      'AC Luxury Coach Pick-up & Drop (Kolkata to Kolkata)',
      'Evening Cultural Folk Dance & Music Programme',
      'Experienced Tour Manager & Government Forest Entry Permits'
    ],
    itineraryPlaceholder: [
      {
        day: 'Day 1',
        title: 'Kolkata Departure, Ferry Boarding & Delta Arrival',
        description: 'Morning departure from Kolkata via AC Luxury Coach. Scenic drive to Godkhali ghat, board our motorized luxury tourist boat, welcome drinks & delicious hot lunch with fresh fish. Check-in to resort/lodge, evening village walk, and vibrant cultural folk dance performance.'
      },
      {
        day: 'Day 2',
        title: 'Full Day Deep Mangrove Safari & Watch Tower Visits',
        description: 'Early morning boat cruise through deep river channels (Pirkhali, Gazikhali, Panchamukhani). Visit Sajnekhali & Sudhanyakhali Watchtowers for wildlife and Royal Bengal Tiger spotting. Relish the signature Ilish Utsav special multi-course lunch on boat. Evening tea & snacks with sunset views.'
      },
      {
        day: 'Day 3',
        title: 'Dobanki Canopy Walk, Village Exploration & Return to Kolkata',
        description: 'Morning boat ride to Dobanki Canopy Walk for aerial mangrove views. Final delicious lunch, departure cruise back to Godkhali, and return transfer to Kolkata via AC Luxury Coach with sweet memories.'
      }
    ],
    packageTypesPlaceholder: [
      'Sundarban Ilish Utsav (3 Days / 2 Nights) - ₹5,999/- P.P',
      'Standard Weekend Delta Safari (2 Days / 1 Night)',
      'Customized Group & Corporate Sundarban Tour'
    ],
    inclusionsPlaceholder: [
      'Train Fare (Sleeper Class)',
      'Hotel Stay (Triple & Double Sharing Basic or Family room)',
      'Food (Tea/Breakfast/Lunch/Coffee or tea & Snacks/Dinner)',
      'All mention sightseeing (Bus/Tempo point to point basic)'
    ],
    exclusionsPlaceholder: [
      'No Train Food',
      'Porter charges, Camera charges',
      'Entry Fees',
      'Boating etc',
      'Extra Blanket charges'
    ],
    faqPlaceholder: [
      {
        question: 'What is included in the Sundarban Ilish Utsav package (₹5,999/- P.P)?',
        answer: 'The ₹5,999/- per person package includes Kolkata to Kolkata AC luxury coach transfers, hotel/lodge stay, thrilling boat safari, all meals with special Hilsa fish menu, watch tower visits, cultural program, and forest guide & permits.'
      },
      {
        question: 'What are the journey dates for the Ilish Utsav tour?',
        answer: 'Our highlighted dates are 14, 15, 16 August, 2026, with multiple weekend seasonal batches operating throughout the monsoon & festival season. Early booking is advised due to limited seats!'
      },
      {
        question: 'Where can we board the bus in Kolkata?',
        answer: 'Pickup points are arranged from convenient Kolkata locations including Laketown, Rajarhat, and central hubs. Contact our helpline at 9051177785 / 9836137742 / 7001198306 for pickup point details.'
      }
    ]
  },
  {
    id: 'chardham',
    slug: 'chardham',
    name: 'Chardham',
    category: 'Domestic',
    stateOrCountry: 'Uttarakhand, India',
    tagline: 'A Journey to Moksha — Sacred Himalayan 15 Days Divine Yatra',
    heroImage: ASSETS.destinations.chardham,
    thumbnailImage: ASSETS.destinations.chardham,
    posterImage: ASSETS.destinations.chardhamYatraPoster,
    featuredPrice: '₹36,499/- P.P',
    festivalPackage: {
      title: 'Chardham Yatra — A Journey to Moksha (15 Days)',
      bengaliTitle: 'চারধাম যাত্রা — আধ্যাত্মিক ও পুণ্যতীর্থ ভ্রমণ',
      duration: '15 Days Divine Yatra',
      price: '₹36,499/-',
      priceSubtitle: 'per person (Blessed Yatra... Safe Yatra... Memorable Yatra...)',
      travelDates: '19/09/2026 (19th September 2026 Departure)',
      tagline: 'Kedarnath | Badrinath | Gangotri | Yamunotri | Pancho Prayag | Haridwar | Rishikesh & More',
      transport: 'SL. Train Ticket Included + Dedicated Luxury/Deluxe Coach Transportation throughout Uttarakhand',
      hotelStay: 'Deluxe Hotel Accommodation with Family-Wise Rooms at every Dham & transit stop',
      meals: 'Complete Meal Plan: Morning Tea, Breakfast, Lunch, Evening Snacks & Dinner',
      safari: 'Sacred Temple Darshans, Pancho Prayag Sangam, Haridwar Ganga Aarti, Rishikesh Laxman Jhula',
      menuHighlight: 'Pure vegetarian, hygienically prepared nutritious 4-time hot meals cooked with care',
      posterImage: ASSETS.destinations.chardhamYatraPoster,
      phones: ['9051177785 (Subhojit)', '9836137742 (Ashim)', '7001198306 (Samrat)'],
      email: 'kunduholidays.events@gmail.com',
      branches: ['Laketown, Rajarhat, Kolkata - 700089']
    },
    overviewPlaceholder: 'Embark on a sacred spiritual pilgrimage with Kundu Holidays & Events for the comprehensive 15 Days Chardham Yatra (চারধাম যাত্রা) — A Journey to Moksha. Covering all 4 holy Himalayan dhams: Yamunotri, Gangotri, Kedarnath, and Badrinath, along with the divine Pancho Prayag (Vishnuprayag, Nandaprayag, Karnaprayag, Rudraprayag, Devprayag), Haridwar Har Ki Pauri Ganga Aarti, and Rishikesh. Package includes Sleeper Class train tickets, family-wise deluxe hotel rooms, all 4-time meals, dedicated transportation, and expert yatra guides.',
    highlightsPlaceholder: [
      'Darshan of All 4 Sacred Dhams: Kedarnath, Badrinath, Gangotri & Yamunotri',
      'Pancho Prayag Sacred Confluences (Devprayag, Rudraprayag, Karnaprayag, Nandaprayag, Vishnuprayag)',
      'Haridwar World-Famous Evening Ganga Aarti at Har Ki Pauri',
      'Rishikesh Ram Jhula, Laxman Jhula & Divine Ashrams',
      'Sleeper Class (SL) Train Tickets Included from Kolkata / Howrah',
      'Family-Wise Rooms in Deluxe Hotel Accommodations',
      'Daily 4-Time Pure Vegetarian Meals (Breakfast, Lunch, Evening Snacks & Dinner)',
      'Experienced Tour Guides & Dedicated Kundu Holidays Yatra Management'
    ],
    itineraryPlaceholder: [
      {
        day: 'Day 1–3',
        title: 'Train Journey from Kolkata to Haridwar & Drive to Barkot (Yamunotri Base)',
        description: 'Board train from Howrah/Kolkata. Arrive at Haridwar, witness divine evening Ganga Aarti at Har Ki Pauri. Next morning proceed along scenic Yamuna valley to Barkot/Jankichatti for Yamunotri preparation.'
      },
      {
        day: 'Day 4–5',
        title: 'Yamunotri Dham Darshan & Transfer to Uttarkashi',
        description: 'Trek to holy Yamunotri Temple, take holy dip in Surya Kund thermal spring, offer prayers at Divya Shila and sacred temple. Return to base and drive to Uttarkashi along Bhagirathi river, visit Kashi Vishwanath temple.'
      },
      {
        day: 'Day 6–7',
        title: 'Gangotri Dham Darshan & Drive to Guptkashi / Sitapur',
        description: 'Early morning drive through picturesque Harsil valley to white marble Gangotri Temple on Bhagirathi banks. Perform puja and holy dip. Next day scenic mountain drive towards Guptkashi/Sitapur (Kedarnath base).'
      },
      {
        day: 'Day 8–10',
        title: 'Kedarnath Dham Trek, Divine Darshan & Return to Guptkashi',
        description: 'Transfer to Sonprayag/Gaurikund and trek to Kedarnath Dham nestled beneath majestic snow-clad Himalayan peaks. Evening and morning Rudra Abhishek & VIP Darshan at Kedarnath Jyotirlinga. Trek down to base and rest at hotel.'
      },
      {
        day: 'Day 11–13',
        title: 'Badrinath Dham Darshan, Mana Village & Pancho Prayag Route',
        description: 'Drive via Chopta / Joshimath to Badrinath Dham. Take holy bath at Tapt Kund, darshan of Lord Badri Vishal. Visit Mana Village (India’s first village), Vyas Gufa, and Ganesh Gufa. Return journey visiting holy Pancho Prayag confluences.'
      },
      {
        day: 'Day 14–15',
        title: 'Rishikesh Sightseeing & Return Train Journey to Kolkata',
        description: 'Explore Rishikesh (Ram Jhula, Laxman Jhula, Triveni Ghat). Transfer to Haridwar railway station to board return train to Howrah/Kolkata with divine blessings and sacred memories.'
      }
    ],
    packageTypesPlaceholder: [
      'Complete 15-Day Chardham Yatra (All Inclusive) - ₹36,499/- P.P',
      'Do Dham Yatra (Kedarnath & Badrinath Special)',
      'Customized Helicopter & VIP Darshan Packages'
    ],
    inclusionsPlaceholder: [
      'Train Fare (Sleeper Class)',
      'Hotel Stay (Triple & Double Sharing Basic or Family room)',
      'Food (Tea/Breakfast/Lunch/Coffee or tea & Snacks/Dinner)',
      'All mention sightseeing (Bus/Tempo point to point basic)'
    ],
    exclusionsPlaceholder: [
      'No Train Food',
      'Porter charges, Camera charges',
      'Entry Fees',
      'Boating etc',
      'Extra Blanket charges'
    ],
    faqPlaceholder: [
      {
        question: 'What is included in the 15-Day Chardham Yatra (₹36,499/- P.P)?',
        answer: 'The ₹36,499/- per person package includes roundtrip Sleeper Class (SL) train tickets from Kolkata, family-wise deluxe hotel rooms, dedicated coach transportation throughout Uttarakhand, daily 4-time pure vegetarian meals (breakfast, lunch, evening snacks, dinner), all 4 Dhams, Pancho Prayag, Haridwar & Rishikesh sightseeing, and dedicated tour management.'
      },
      {
        question: 'What is the date of journey for the 15-Day Chardham Yatra?',
        answer: 'The fixed auspicious journey date is 19/09/2026 (19th September 2026). Early booking is advised as train tickets and deluxe hotel allotments require advance reservations.'
      },
      {
        question: 'Are rooms shared with other families or provided family-wise?',
        answer: 'We provide individual family-wise deluxe rooms for complete privacy, comfort, and safety for your family and elderly parents.'
      },
      {
        question: 'How do we register and book seats?',
        answer: 'You can contact Subhojit at 9051177785, Ashim at 9836137742, or Samrat at 7001198306, or submit an enquiry via this portal.'
      }
    ]
  },
  {
    id: 'kerala',
    slug: 'kerala',
    name: 'Kerala',
    category: 'Domestic',
    stateOrCountry: 'Kerala & Tamil Nadu, India',
    tagline: 'God’s Own Country — 13 Days Grand Kerala & Kanyakumari Tour',
    heroImage: ASSETS.destinations.kerala,
    thumbnailImage: ASSETS.destinations.kerala,
    posterImage: ASSETS.destinations.keralaTourPoster,
    featuredPrice: '₹24,499/- P.P',
    festivalPackage: {
      title: 'Kerala (13 Days) — God’s Own Country',
      bengaliTitle: 'কেরালা ভ্রমণ — ১৩ দিনের স্বর্গীয় যাত্রা',
      duration: '13 Days Memorable Tour',
      price: '₹24,499/-',
      priceSubtitle: 'per person (+ Train Ticket)',
      travelDates: '25-12-2026 (Christmas & New Year Festive Departure)',
      tagline: 'Cochin | Munnar | Thekkady | Periyar (Jungle Safari) | Alleppey (Back Water River Cruise) | Trivandrum | Kovalam | Kanyakumari',
      transport: 'AC Dedicated Transportation for all sightseeing & transfers (+ Train Ticket)',
      hotelStay: 'Deluxe Hotel Accommodation across Cochin, Munnar, Thekkady, Alleppey, Kovalam & Kanyakumari',
      meals: 'Complete 4-Time Meals: Breakfast, Lunch, Evening Snacks & Dinner',
      safari: 'Thekkady Periyar Jungle Safari, Alleppey Backwater Cruise, Kovalam Lighthouse Beach & Kanyakumari Sunset',
      menuHighlight: 'Freshly cooked delicious 4-time hot meals served daily by Kundu Holidays team',
      posterImage: ASSETS.destinations.keralaTourPoster,
      phones: ['9051177785 (Subhojit)', '9836137742 (Ashim)', '7001198306 (Samrat)'],
      email: 'kunduholidays.events@gmail.com',
      branches: [
        'Reg. Off.: 2.no Niranjanpally, Kolkata, P.o- Rajarhat Gopalpur, P.s- Narayanpur, Pincode-700136',
        'Branches: Laketown, Kolkata | Begumpur (Hooghly)'
      ]
    },
    overviewPlaceholder: 'Immerse yourself in the emerald beauty of God’s Own Country with Kundu Holidays & Events on a 13 Days grand Kerala & Kanyakumari holiday! Experience the vibrant port city of Cochin with ancient Chinese fishing nets, misty tea hills of Munnar, wildlife wonderland of Thekkady Periyar Tiger Reserve, serene Alleppey backwater river cruise, capital Trivandrum with Padmanabhaswamy Temple, golden sands of Kovalam Lighthouse Beach, and the magical sunrise/sunset at the confluence of three oceans in Kanyakumari. Package includes Deluxe Hotel stays, AC transportation, 4-time meals, and experienced Tour Managers.',
    highlightsPlaceholder: [
      'Cochin Marine Drive, Fort Kochi & Iconic Chinese Fishing Nets',
      'Munnar Rolling Tea Gardens, Mattupetty Dam & Echo Point',
      'Thekkady Periyar Wildlife Sanctuary Jungle Safari & Spice Gardens',
      'Alleppey Famous Backwater River Cruise amidst coconut groves',
      'Trivandrum Sree Padmanabhaswamy Temple Heritage Darshan',
      'Kovalam Lighthouse Beach & Arabian Sea Coastline',
      'Kanyakumari Vivekananda Rock Memorial & Thiruvalluvar Statue',
      'Deluxe Hotel Stays & AC Dedicated Vehicle for Entire Tour',
      'Daily 4-Time Fresh Meals (Breakfast, Lunch, Evening Snacks & Dinner)',
      'Experienced Tour Guides & Dedicated Kundu Holidays Management'
    ],
    itineraryPlaceholder: [
      {
        day: 'Day 1–3',
        title: 'Train Journey from Kolkata/Howrah to Ernakulam / Cochin',
        description: 'Board train from Howrah/Kolkata. Arrive at Ernakulam/Cochin. Warm reception by Kundu Holidays tour team. Check into Deluxe Hotel. Evening visit to Fort Kochi to see the historic Chinese fishing nets and Marine Drive.'
      },
      {
        day: 'Day 4–5',
        title: 'Cochin to Munnar (Queen of Hill Stations)',
        description: 'Scenic uphill drive through Cheeyappara and Valara waterfalls to Munnar. Explore expansive lush green tea plantations, Tata Tea Museum, Mattupetty Dam, Echo Point, and Kundala Lake.'
      },
      {
        day: 'Day 6–7',
        title: 'Munnar to Thekkady & Periyar Jungle Safari',
        description: 'Drive through Cardamom hills to Thekkady. Experience Periyar National Park jungle boat safari for spotting wild elephants, bison, and rare birds. Visit spice plantations and enjoy an evening martial arts / Kathakali show.'
      },
      {
        day: 'Day 8–9',
        title: 'Thekkady to Alleppey Backwaters & Kovalam Beach',
        description: 'Proceed to Alleppey (Venice of the East). Enjoy an enchanting backwater river cruise through winding palm-fringed canals and lagoons. Drive to the world-famous crescent beaches of Kovalam.'
      },
      {
        day: 'Day 10–11',
        title: 'Trivandrum Sightseeing & Kanyakumari Confluence',
        description: 'Visit Sree Padmanabhaswamy Temple and Napier Museum in Trivandrum. Proceed to Kanyakumari (Land’s End). Visit Vivekananda Rock Memorial, Thiruvalluvar Statue via ferry, and witness spectacular sunset over the tri-sea confluence.'
      },
      {
        day: 'Day 12–13',
        title: 'Kanyakumari Sunrise & Return Train to Kolkata',
        description: 'Witness the unforgettable Kanyakumari sunrise. Transfer to Kanyakumari / Trivandrum railway station to board return train to Kolkata with lifelong memories of God’s Own Country.'
      }
    ],
    packageTypesPlaceholder: [
      'Complete 13-Day Kerala & Kanyakumari Circuit - ₹24,499/- P.P (+ Train Ticket)',
      'Munnar & Alleppey Backwaters Special',
      'Honeymoon & Luxury Houseboat Holiday',
      'Customized Family Kerala Package'
    ],
    inclusionsPlaceholder: [
      'Train Fare (Sleeper Class)',
      'Hotel Stay (Triple & Double Sharing Basic or Family room)',
      'Food (Tea/Breakfast/Lunch/Coffee or tea & Snacks/Dinner)',
      'All mention sightseeing (Bus/Tempo point to point basic)'
    ],
    exclusionsPlaceholder: [
      'No Train Food',
      'Porter charges, Camera charges',
      'Entry Fees',
      'Boating etc',
      'Extra Blanket charges'
    ],
    faqPlaceholder: [
      {
        question: 'What is included in the 13-Day Kerala package (₹24,499/- P.P)?',
        answer: 'The ₹24,499/- per person package covers 13 Days across Cochin, Munnar, Thekkady, Periyar, Alleppey, Trivandrum, Kovalam, and Kanyakumari with deluxe hotel accommodations, AC transportation, 4-time meals daily, backwater cruise, and dedicated tour managers. Train tickets are extra as per your preferred travel class.'
      },
      {
        question: 'What is the date of journey for this Kerala tour?',
        answer: 'The fixed journey departure date is 25-12-2026 (25th December 2026 - Christmas & Year-End holiday special). Advance booking is essential due to high festive season demand.'
      },
      {
        question: 'Is transportation air-conditioned during the tour?',
        answer: 'Yes, AC transportation is provided for all transfers and sightseeing throughout Kerala and Kanyakumari.'
      },
      {
        question: 'How do we book and what are the contact details?',
        answer: 'Contact Subhojit at 9051177785, Ashim at 9836137742, or Samrat at 7001198306, email kunduholidays.events@gmail.com, or visit our office at 2.no Niranjanpally, Kolkata, PIN-700136 (Branches: Laketown, Kolkata | Begumpur, Hooghly).'
      }
    ]
  },
  {
    id: 'rajasthan',
    slug: 'rajasthan',
    name: 'Rajasthan',
    category: 'Domestic',
    stateOrCountry: 'Rajasthan, India',
    tagline: 'Experience Royal Rajasthan — 14 Days A Journey to Remember!',
    heroImage: ASSETS.destinations.rajasthan,
    thumbnailImage: ASSETS.destinations.rajasthan,
    posterImage: ASSETS.destinations.rajasthanTourPoster,
    featuredPrice: '₹25,499/- P.P',
    festivalPackage: {
      title: 'Experience Royal Rajasthan — A Journey to Remember (14 Days)',
      bengaliTitle: 'রাজস্থান ভ্রমণ — ১৪ দিনের অবিস্মরণীয় রাজকীয় সফর',
      duration: '14 Days Royal Tour',
      price: '₹25,499/-',
      priceSubtitle: 'per person (+ Train Ticket)',
      travelDates: '15/11/2026 & 10/12/2026 (Winter Holiday Departures)',
      tagline: 'Jodhpur | Jaisalmer | Mount Abu | Udaipur | Chittorgarh | Pushkar | Ajmer | Jaipur',
      transport: 'Dedicated comfortable transportation throughout Rajasthan (+ Train Ticket)',
      hotelStay: 'Deluxe Hotel Accommodation with Family Wise Rooms across all heritage cities',
      meals: 'Complete 4-Time Meals: Breakfast, Lunch, Evening Snacks & Dinner with Own Bengali Cook',
      safari: 'Jaisalmer Sam Sand Dunes & Camel Safari, Lake Pichola Boating, Dilwara Temples, Pushkar Lake',
      menuHighlight: 'Delicious, freshly cooked homestyle meals prepared daily by Kundu Holidays Own Cook',
      posterImage: ASSETS.destinations.rajasthanTourPoster,
      phones: ['9051177785 (Subhojit)', '9836137742 (Ashim)', '7001198306 (Samrat)'],
      email: 'kunduholidays.events@gmail.com',
      branches: [
        'Reg. Off.: 2.no Niranjanpally, Kolkata, P.o- Rajarhat Gopalpur, P.s- Narayanpur, Pincode-700136',
        'Branches: Laketown, Kolkata | Begumpur (Hooghly)'
      ]
    },
    overviewPlaceholder: 'Step into a world of royal grandeur, golden sand dunes, and vibrant folklore with Kundu Holidays & Events on a 14 Days memorable Rajasthan journey! Explore the iconic royal heritage circuit: Blue City Jodhpur & Mehrangarh Fort, Golden City Jaisalmer & Thar Desert dunes, lush hill retreat Mount Abu & Dilwara Jain temples, City of Lakes Udaipur & Chittorgarh Fort, sacred Brahma temple in Pushkar, Ajmer Sharif Dargah, and Pink City Jaipur with Hawa Mahal and Amer Fort. Includes Deluxe Hotel stays (Family Wise Rooms), comfortable transportation, 4-time meals cooked fresh by our Own Cook, and experienced Tour Managers.',
    highlightsPlaceholder: [
      'Jodhpur Sun City, Mehrangarh Fort & Umaid Bhawan Palace',
      'Jaisalmer Golden Fort, Patwon Ki Haveli & Thar Desert Camel Safari',
      'Mount Abu Hill Station, Nakki Lake & Dilwara Jain Marble Temples',
      'Udaipur City Palace, Saheliyon Ki Bari & Lake Pichola Views',
      'Historic Chittorgarh Fort (Rani Padmini Palace & Vijay Stambh)',
      'Pushkar Sacred Brahma Temple & Holy Sarovar Lake',
      'Ajmer Sharif Khwaja Moinuddin Chishti Dargah',
      'Jaipur Pink City, Hawa Mahal, City Palace & Amer Fort',
      'Deluxe Hotel Accommodation with Family Wise Rooms',
      'Fresh 4-Time Meals Prepared Daily by Our Own Bengali Cook',
      'Dedicated Tour Manager & Safe Group Travel'
    ],
    itineraryPlaceholder: [
      {
        day: 'Day 1–3',
        title: 'Train Journey from Kolkata/Howrah to Jodhpur (Blue City)',
        description: 'Board train from Howrah/Kolkata. Arrive at Jodhpur, meet & greet by Kundu Holidays tour team. Check in to Deluxe Hotel. Visit majestic Mehrangarh Fort, Jaswant Thada, and lively local clock tower bazaar.'
      },
      {
        day: 'Day 4–5',
        title: 'Jodhpur to Golden City Jaisalmer & Sam Sand Dunes Camel Safari',
        description: 'Drive across the Thar desert to Jaisalmer. Visit the living Golden Sandstone Fort and ornate Havelis. Proceed to Sam Sand Dunes for camel rides at sunset, traditional Rajasthani folk music and dance.'
      },
      {
        day: 'Day 6–7',
        title: 'Jaisalmer to Mount Abu (Only Hill Station of Rajasthan)',
        description: 'Drive to the scenic hill retreat of Mount Abu. Visit the world-renowned Dilwara Jain marble temples with exquisite carvings, Nakki Lake boating, and sunset point view.'
      },
      {
        day: 'Day 8–9',
        title: 'Mount Abu to Udaipur (City of Lakes) & Royal Palaces',
        description: 'Drive to Udaipur. Explore City Palace on Lake Pichola, Jagdish Temple, Saheliyon-ki-Bari fountain gardens, and enjoy an enchanting evening boat cruise on Lake Pichola.'
      },
      {
        day: 'Day 10–11',
        title: 'Udaipur to Chittorgarh Fort, Pushkar & Ajmer Sharif',
        description: 'Visit the legendary Chittorgarh Fort (Padmini Palace, Vijay Stambh). Drive to sacred Pushkar to visit the world-famous Lord Brahma Temple and Pushkar Lake. Visit Ajmer Sharif Dargah.'
      },
      {
        day: 'Day 12–14',
        title: 'Jaipur (Pink City) Heritage Tour & Return Train to Kolkata',
        description: 'Arrive at Jaipur. Visit grand Amer Fort, Hawa Mahal, Jantar Mantar, and City Palace. Evening shopping for Rajasthani textiles and handicrafts. Board return train to Kolkata with unforgettable royal memories.'
      }
    ],
    packageTypesPlaceholder: [
      'Complete 14-Day Royal Rajasthan Circuit - ₹25,499/- P.P (+ Train Ticket)',
      'Jodhpur, Jaisalmer & Desert Safari Special',
      'Udaipur & Mount Abu Romantic Tour',
      'Customized Group & Corporate Rajasthan Holiday'
    ],
    inclusionsPlaceholder: [
      'Train Fare (Sleeper Class)',
      'Hotel Stay (Triple & Double Sharing Basic or Family room)',
      'Food (Tea/Breakfast/Lunch/Coffee or tea & Snacks/Dinner)',
      'All mention sightseeing (Bus/Tempo point to point basic)'
    ],
    exclusionsPlaceholder: [
      'No Train Food',
      'Porter charges, Camera charges',
      'Entry Fees',
      'Boating etc',
      'Extra Blanket charges'
    ],
    faqPlaceholder: [
      {
        question: 'What is included in the 14-Day Rajasthan package (₹25,499/- P.P)?',
        answer: 'The ₹25,499/- per person package covers 14 Days across Jodhpur, Jaisalmer, Mount Abu, Udaipur, Chittorgarh, Pushkar, Ajmer, and Jaipur with deluxe hotel stays (family wise rooms), comfortable transportation, 4-time meals prepared fresh by our own cook, and a dedicated tour manager. Train tickets are extra as per your preferred travel class.'
      },
      {
        question: 'What are the journey departure dates for Rajasthan?',
        answer: 'We have two fixed winter departures: 15/11/2026 (15th November 2026) and 10/12/2026 (10th December 2026). Early booking is advised as winter is the peak tourist season in Rajasthan.'
      },
      {
        question: 'How is food arranged during the tour?',
        answer: 'Kundu Holidays travels with its Own Cook who prepares fresh, hygienic, delicious Bengali & Indian breakfast, lunch, evening tea with snacks, and dinner throughout the tour.'
      },
      {
        question: 'What are the registered office and helpline details?',
        answer: 'Our Registered Office is at 2.no Niranjanpally, Kolkata, P.o- Rajarhat Gopalpur, P.s- Narayanpur, Pincode-700136. Branch offices in Laketown, Kolkata and Begumpur (Hooghly). Helpline contacts: 9051177785 (Subhojit), 9836137742 (Ashim), 7001198306 (Samrat), Email: kunduholidays.events@gmail.com.'
      }
    ]
  },
  {
    id: 'himachal-pradesh',
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    category: 'Domestic',
    stateOrCountry: 'Himachal Pradesh & Punjab, India',
    tagline: 'Explore the Beauty of Himachal — 14 Days Memorable Himalayan Journey',
    heroImage: ASSETS.destinations.himachal,
    thumbnailImage: ASSETS.destinations.himachal,
    posterImage: ASSETS.destinations.himachalTourPoster,
    featuredPrice: '₹25,499/- Per Head',
    festivalPackage: {
      title: 'Explore the Beauty of Himachal (14 Days Memorable Journey)',
      bengaliTitle: 'হিমাচল প্রদেশ ভ্রমণ — ১৪ দিনের অবিস্মরণীয় যাত্রা',
      duration: '14 Days Memorable Journey',
      price: '₹25,499/-',
      priceSubtitle: 'Per Head (+ Train Ticket)',
      travelDates: '27/10/2026 (27th October 2026 Departure)',
      tagline: 'Shimla | Kullu | Manali | Rohtang Pass (upto Snow Point) | Kasol | Manikaran | Dharamshala | Dalhousie | Amritsar',
      transport: 'Comfortable dedicated vehicle for full mountain sightseeing + Amritsar transfers (+ Train Ticket)',
      hotelStay: 'Quality Hotel Accommodation across Shimla, Manali, Dharamshala, Dalhousie & Amritsar',
      meals: '4 Time Meal: Morning Tea, Breakfast, Lunch, Evening Snacks & Dinner',
      safari: 'Rohtang Snow Point, Manikaran Hot Springs, Kasol Parvati Valley, Khajjiar Mini Switzerland, Golden Temple',
      menuHighlight: 'Nutritious, freshly prepared 4-time hot meals served daily by Kundu Holidays kitchen team',
      posterImage: ASSETS.destinations.himachalTourPoster,
      phones: ['9051177785 (Subhojit)', '9836137742 (Ashim)', '7001198306 (Samrat)'],
      email: 'kunduholidays.events@gmail.com',
      branches: ['Laketown, Rajarhat, Kolkata - 700089']
    },
    overviewPlaceholder: 'Experience the pristine beauty of the Himalayas on an unforgettable 14 Days journey with Kundu Holidays & Events! Covering the complete grand circuit: Shimla Christ Church & Mall Road, scenic Kullu valley, snow-clad Manali, Rohtang Pass (upto Snow Point), vibrant Kasol & sacred Manikaran Gurudwara hot springs, spiritual Dharamshala & McLeodganj, lush pine-carpeted Dalhousie & Khajjiar (Mini Switzerland of India), and the holy Golden Temple & Wagah Border in Amritsar. Package includes comfortable vehicle transport, quality hotel accommodation, 4-time meals, and experienced Bengali/Hindi tour managers.',
    highlightsPlaceholder: [
      'Shimla Mall Road, Ridge, Christ Church & Kufri Himalayan View',
      'Manali & Rohtang Pass (upto Snow Point) with Snow Activities',
      'Kasol Parvati Valley Scenic Riverside & Manikaran Hot Springs',
      'Dharamshala Dalai Lama Temple Complex & McLeodganj',
      'Dalhousie Pine Forests & Khajjiar (Mini Switzerland of India)',
      'Amritsar Sacred Golden Temple & Wagah Border Beating Retreat',
      'Daily 4-Time Freshly Cooked Meals (Breakfast, Lunch, Evening Snacks & Dinner)',
      'Experienced Tour Managers & Dedicated Tour Management Team'
    ],
    itineraryPlaceholder: [
      {
        day: 'Day 1',
        title: 'Train Journey from Howrah / Kolkata',
        description: 'Board train from Howrah / Kolkata station.'
      },
      {
        day: 'Day 2',
        title: 'Full Day Train Journey',
        description: 'Full day train journey towards Chandigarh / Ambala Cantt.'
      },
      {
        day: 'Day 3',
        title: 'Arrival at Chandigarh / Ambala Cantt & Transfer to Shimla',
        description: 'Arrival at Chandigarh / Ambala Cantt and transfer to Shimla. After lunch, visit Shimla Mall Road and Kali Bari. Free time for leisure. Night stay at Shimla.'
      },
      {
        day: 'Day 4',
        title: 'Shimla to Manali via Sundarnagar, Pandoh Dam & Kullu',
        description: 'After breakfast, drive from Shimla to Manali via Sundarnagar, Pandoh Dam, and Kullu. Night stay at Manali.'
      },
      {
        day: 'Day 5',
        title: 'Manali Local Sightseeing',
        description: 'After breakfast, explore Manali local sightseeing including Hadimba Devi Temple, Club House, Vashisht Bath, Van Vihar, Tibetan Monastery, and Manali Mall Road. Night stay at Manali.'
      },
      {
        day: 'Day 6',
        title: 'Manali to Solang Valley, Rohtang Pass & Atal Tunnel',
        description: 'After breakfast, proceed to Solang Valley, Rohtang Pass (upto snow point, permission cost extra), and Atal Tunnel. Return to Manali. Night stay at Manali.'
      },
      {
        day: 'Day 7',
        title: 'Manali to Manikaran via Kasol',
        description: 'After breakfast, drive from Manali to Manikaran (visit Gurudwara & hot water springs) via Kasol local sightseeing. Return and night stay at Kasol / Bhunter.'
      },
      {
        day: 'Day 8',
        title: 'Kasol / Bhunter to Dharamshala',
        description: 'After breakfast, drive from Kasol / Bhunter to Dharamshala. Night stay at Dharamshala.'
      },
      {
        day: 'Day 9',
        title: 'Dharamshala Local Sightseeing & Drive to Dalhousie',
        description: 'After breakfast, Dharamshala local sightseeing. Start journey towards Dalhousie. Night stay at Dalhousie.'
      },
      {
        day: 'Day 10',
        title: 'Dalhousie Local Sightseeing & Khajjiar (Mini Switzerland)',
        description: 'After breakfast, Dalhousie local sightseeing with Khajjiar (Mini Switzerland). After lunch, free time for leisure at Dalhousie. Night stay at Dalhousie.'
      },
      {
        day: 'Day 11',
        title: 'Dalhousie to Amritsar via Wagah - Attari Border',
        description: 'After breakfast, drive from Dalhousie to Amritsar via Wagah - Attari Border (India-Pakistan Border). After check-in at hotel, visit Golden Temple (own cost). Night stay at Amritsar.'
      },
      {
        day: 'Day 12',
        title: 'Amritsar Local Sightseeing & Return Train Journey',
        description: 'After breakfast, Amritsar local sightseeing. Checkout by 12 PM, after lunch transfer to Amritsar Railway Station and proceed for Kolkata.'
      },
      {
        day: 'Day 13',
        title: 'Full Day Train Journey',
        description: 'Full day train journey back to Kolkata.'
      },
      {
        day: 'Day 14',
        title: 'Arrival at Howrah / Kolkata',
        description: 'Arrival at Howrah / Kolkata with sweet memories.'
      }
    ],
    packageTypesPlaceholder: [
      'Complete 14-Day Grand Himachal Circuit - ₹25,499/- Per Head (+ Train Ticket)',
      'Shimla & Manali Short Holiday Package',
      'Customized Group & Honeymoon Mountain Tour'
    ],
    inclusionsPlaceholder: [
      'Train Fare (Sleeper Class)',
      'Hotel Stay (Triple & Double Sharing Basic or Family room)',
      'Food (Tea/Breakfast/Lunch/Coffee or tea & Snacks/Dinner)',
      'All mention sightseeing (Bus/Tempo point to point basic)'
    ],
    exclusionsPlaceholder: [
      'No Train Food',
      'Porter charges, Camera charges',
      'Entry Fees',
      'Boating etc',
      'Extra Blanket charges'
    ],
    faqPlaceholder: [
      {
        question: 'What is included in the 14-Day Himachal package (₹25,499/- Per Head)?',
        answer: 'The ₹25,499/- per head package covers 14 Days across Shimla, Kullu, Manali, Rohtang Pass (upto Snow Point), Kasol, Manikaran, Dharamshala, Dalhousie, and Amritsar with quality hotel stays, comfortable vehicle transport, 4-time meals daily, and experienced tour managers. Train tickets are extra as per your preferred travel class.'
      },
      {
        question: 'What is the date of journey for this Himachal tour?',
        answer: 'The fixed journey departure date is 27/10/2026 (27th October 2026). Early booking is advised to secure hotel allotments and convenient train berths.'
      },
      {
        question: 'Is Rohtang Pass snow point included in the sightseeing?',
        answer: 'Yes, our tour itinerary includes excursion towards Rohtang Pass (upto Snow Point) subject to weather conditions and local administration guidelines.'
      },
      {
        question: 'How can we book or enquire about this tour?',
        answer: 'You can directly contact Subhojit at 9051177785, Ashim at 9836137742, or Samrat at 7001198306, or visit our office at Laketown, Rajarhat, Kolkata - 700089.'
      }
    ]
  },
  {
    id: 'nepal',
    slug: 'nepal',
    name: 'Nepal',
    category: 'International',
    stateOrCountry: 'Nepal (Himalayan Circuit)',
    tagline: 'Durga Puja & Diwali Special: Chitwan, Pokhara, Kathmandu, Bhaktapur & Nagarkot',
    heroImage: ASSETS.destinations.nepal,
    thumbnailImage: ASSETS.destinations.nepal,
    posterImage: ASSETS.destinations.nepalDurgaPujaPoster,
    featuredPrice: '₹22,500/- P.P',
    festivalPackage: {
      title: 'Durga Puja & Diwali Special Nepal Tour (9N 10D)',
      bengaliTitle: 'দুর্গাপূজা ও দীপাবলি অফার — নেপাল ভ্রমণ',
      duration: '9 Nights / 10 Days',
      price: '₹22,500/-',
      priceSubtitle: 'per person (+ Train Ticket Extra)',
      travelDates: '16/10/2026 (Festive Holiday Departure)',
      tagline: 'Raxaul | Birganj | Chitwan | Pokhara | Kathmandu | Bhaktapur | Nagarkot',
      transport: 'Comfortable Dedicated Vehicle for entire Nepal sightseeing & transfers',
      hotelStay: 'Quality Hotel Accommodation across Chitwan, Pokhara, Kathmandu & Nagarkot',
      meals: '4 Time Meal included (Morning Tea, Breakfast, Grand Lunch, Evening Snacks & Dinner)',
      safari: 'Chitwan Jungle Safari, Phewa Lake Boating, Sarangkot & Nagarkot Himalayan Sunrise',
      menuHighlight: 'Delicious, freshly prepared 4-Time Meals served daily during the entire tour',
      posterImage: ASSETS.destinations.nepalDurgaPujaPoster,
      phones: ['9051177785 (Subhojit)', '9836137742 (Ashim)', '7001198306 (Samrat)'],
      email: 'kunduholidays.events@gmail.com',
      branches: ['Laketown, Rajarhat, Kolkata - 700089']
    },
    overviewPlaceholder: 'Celebrate Durga Puja & Diwali with Kundu Holidays & Events on a majestic 9 Nights / 10 Days Nepal Himalayan odyssey! Covering the complete iconic circuit: Raxaul, Birganj, Chitwan National Park, scenic Pokhara valley, historic Kathmandu, medieval Bhaktapur Durbar Square, and the golden Himalayan sunrise of Nagarkot. Package includes hotel accommodation, dedicated vehicle transport, delicious 4-time meals, and experienced Bengali/Hindi tour guide.',
    highlightsPlaceholder: [
      'Chitwan National Park Jungle Safari & Exotic Wildlife',
      'Pokhara Phewa Lake Boating, Davis Falls & Annapurna Views',
      'Kathmandu Pashupatinath Temple & Boudhanath Stupa',
      'Bhaktapur Ancient Durbar Square & Medieval Wooden Architecture',
      'Nagarkot Breathtaking Sunrise over Himalayan Mountain Ranges',
      'Complete 4-Time Meals & Dedicated Comfortable Vehicle throughout Nepal',
      'Experienced Tour Guide & Dedicated Tour Management Team'
    ],
    itineraryPlaceholder: [
      {
        day: 'Day 1',
        title: 'Train Journey from Howrah',
        description: 'Boarding train at Howrah Station at 15:30 (Train No: 13021).'
      },
      {
        day: 'Day 2',
        title: 'Arrival at Raxaul & Transfer to Chitwan',
        description: 'Arrival at Raxaul. Transfer to Raxaul / Birganj for refreshment at hotel. After lunch, transfer to Chitwan (Nepal). Overnight stay at Chitwan.'
      },
      {
        day: 'Day 3',
        title: 'Chitwan Jungle Safari & Drive to Pokhara',
        description: 'Morning Safari at Chitwan Jungle Safari (own cost). After breakfast, drive to Pokhara. Overnight stay at Pokhara.'
      },
      {
        day: 'Day 4',
        title: 'Pokhara Local Sightseeing & Lake Boat Riding',
        description: 'After breakfast, Pokhara local sightseeing. After lunch, Pokhara Lake boat riding and enjoying the evening at Pokhara.'
      },
      {
        day: 'Day 5',
        title: 'Pokhara to Kathmandu via Manakamana Temple',
        description: 'After breakfast, transfer to Kathmandu via Manakamana Temple (Ropeway own cost). Overnight stay at Kathmandu.'
      },
      {
        day: 'Day 6',
        title: 'Kathmandu Local Sightseeing, Pashupatinath Temple & Casino',
        description: 'After breakfast, Kathmandu local sightseeing. After lunch, visit Pashupatinath Temple. Evening visit to Nepal famous Casino (own cost). Overnight stay at Kathmandu.'
      },
      {
        day: 'Day 7',
        title: 'Bhaktapur Raj Bari & Nagarkot Sunset Point',
        description: 'After lunch, visit Bhaktapur Raj Bari & Nagarkot Sunset Point (Annapurna Range). Return to hotel for shopping and leisure. Overnight stay at Kathmandu.'
      },
      {
        day: 'Day 8',
        title: 'Kathmandu to Birganj (Nepal Border) / Raxaul (Indian Border)',
        description: 'After breakfast, checkout from hotel and drive to Birganj / Raxaul border. Overnight stay at Birganj / Raxaul.'
      },
      {
        day: 'Day 9',
        title: 'Return Train Journey to Kolkata',
        description: 'Boarding return train from Raxaul Station at 10:00 (Train No: 13022) to Kolkata.'
      },
      {
        day: 'Day 10',
        title: 'Arrival at Kolkata',
        description: 'Arrival at Kolkata in the morning with sweet memories. (Optional: 1 Hour Mount Everest Mountain Flight from Kathmandu available at own cost).'
      }
    ],
    packageTypesPlaceholder: [
      'Durga Puja & Diwali Special (9N 10D) - ₹22,500/- P.P (+ Train Extra)',
      'Customized Family & Group Nepal Holiday',
      'Luxury Kathmandu & Pokhara Honeymoon Package'
    ],
    inclusionsPlaceholder: [
      'Train Fare (Sleeper Class)',
      'Hotel Stay (Triple & Double Sharing Basic or Family room)',
      'Food (Tea/Breakfast/Lunch/Coffee or tea & Snacks/Dinner)',
      'All mention sightseeing (Bus/Tempo point to point basic)'
    ],
    exclusionsPlaceholder: [
      'No Train Food',
      'Porter charges, Camera charges',
      'Entry Fees',
      'Boating etc',
      'Extra Blanket charges'
    ],
    faqPlaceholder: [
      {
        question: 'What is included in the Nepal Durga Puja & Diwali package (₹22,500/- P.P)?',
        answer: 'The ₹22,500/- per person package covers 9 Nights / 10 Days across Raxaul, Birganj, Chitwan, Pokhara, Kathmandu, Bhaktapur, and Nagarkot with quality hotel accommodation, dedicated vehicle transport, 4-time meals every day, and an experienced tour manager. Train tickets are extra as per your choice of travel class.'
      },
      {
        question: 'What is the departure date for this Nepal festive tour?',
        answer: 'The fixed festive departure date is 16/10/2026 (16th October 2026). Early booking is strongly recommended due to high demand and limited festive seats.'
      },
      {
        question: 'Do Indian tourists require a passport or visa to visit Nepal on this tour?',
        answer: 'Indian citizens do not need a visa to enter Nepal. You must carry either an original valid Indian Passport or original Indian Voter ID card (Election Card) along with recent passport-size photographs.'
      },
      {
        question: 'Who can we contact to book or get details for this tour?',
        answer: 'You can directly contact Subhojit at 9051177785, Ashim at 9836137742, or Samrat at 7001198306, or visit our office at Laketown, Rajarhat, Kolkata - 700089.'
      }
    ]
  }
];

export const DOMESTIC_DESTINATIONS = DESTINATIONS.filter(d => d.category === 'Domestic');
export const INTERNATIONAL_DESTINATIONS = DESTINATIONS.filter(d => d.category === 'International');
