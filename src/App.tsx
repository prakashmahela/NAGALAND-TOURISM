/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Compass,
  Download,
  Facebook,
  FileText,
  Home,
  Hotel,
  Instagram,
  Mail,
  Map,
  MapPin,
  Menu,
  Mountain,
  Newspaper,
  Phone,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

type PageKey =
  | 'home'
  | 'about'
  | 'districts'
  | 'calendar'
  | 'tribes'
  | 'festivals'
  | 'accommodation'
  | 'homestay'
  | 'travel'
  | 'guides'
  | 'policy'
  | 'news'
  | 'downloads'
  | 'contact'
  | 'blog'
  | 'blogDetail'
  | 'entryPermits'
  | 'howToGetThere'
  | 'sop'
  | 'destinationDetail'
  | 'eventDetail'
  | 'video'
  | 'signup';

type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
};

type EventItem = {
  slug: string;
  title: string;
  date: string;
  text: string;
  image: string;
  body: string[];
};

type DestinationItem = {
  slug: string;
  title: string;
  image: string;
  body: string[];
};

const safeImg = (url: string) => url;

const img = {
  // Official Tourism Nagaland website image links.
  hero1: safeImg('https://tourism.nagaland.gov.in/wp-content/themes/Tourism%20Nagaland/img/elements/landoffestival.jpg'),
  hero2: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2025/09/Cover.jpg'),
  hero3: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/07/hornbill-960x600-1.jpg'),
  valleyHero: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2025/09/Cover.jpg'),
  delhiLeft: safeImg('https://tourism.nagaland.gov.in/wp-content/themes/Tourism%20Nagaland/img/about/about_1.png'),
  delhiRight: safeImg('https://tourism.nagaland.gov.in/wp-content/themes/Tourism%20Nagaland/img/about/about_2.png'),
  hornbill: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/07/hornbill-960x600-1.jpg'),
  peoplesFestival: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/06/Peoples-festival-960x600-1.jpg'),
  kapamodzu: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/11/Untitled-1.png'),
  mungmung: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2025/08/Sangtam-mungmung-2.jpg'),
  doyang: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/06/doyang-960x600-1.jpg'),
  chida: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/06/chida-resort.jpg'),
  offroad: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/09/nagaland-offroad-960x660-1.jpg'),
  jeep: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/09/nagaland-offroad-960x660-1.jpg'),
  appFeatureA: safeImg('https://tourism.nagaland.gov.in/wp-content/themes/Tourism%20Nagaland/img/about/1.jpg'),
  appFeatureB: safeImg('https://tourism.nagaland.gov.in/wp-content/themes/Tourism%20Nagaland/img/about/2.jpg'),
  camping: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/11/7-362x350.jpg'),
  tourismDay: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2022/09/UNWTO-World-Tourism-Day-2022.-362x350.jpg'),
  fishing: safeImg('https://tourism.nagaland.gov.in/wp-content/uploads/2025/04/fishing-cover-362x350.jpg'),
  fallback1: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=72&w=1200&auto=format&fit=crop',
  fallback2: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=72&w=1200&auto=format&fit=crop',
  fallback3: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=72&w=1200&auto=format&fit=crop',
  festival: 'https://tourism.nagaland.gov.in/wp-content/uploads/2022/07/hornbill-960x600-1.jpg',
};

const nav: { label: string; page: PageKey; children?: { label: string; page: PageKey }[] }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Nagaland', page: 'about', children: [{ label: 'About Us', page: 'about' }, { label: 'About Nagaland', page: 'about' }] },
  { label: 'Districts', page: 'districts' },
  { label: 'Event Calendar', page: 'calendar' },
  {
    label: 'Tribes And Festivals',
    page: 'tribes',
    children: [
      { label: 'Festivals', page: 'festivals' },
      { label: 'Accommodation', page: 'accommodation' },
      { label: 'Homestay', page: 'homestay' },
      { label: 'Travel Operators', page: 'travel' },
      { label: 'Registered Guides', page: 'guides' },
    ],
  },
  { label: 'Nagaland Tourism Policy', page: 'policy' },
  { label: 'News & Events', page: 'news' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact Us', page: 'contact' },
];

const newsTicker = [
  'AAHOBONE 1433 MUSICAL NIGHT',
  '30th Naga Traditional Wrestling Championship',
  'July 26, 2022 : LIST OF CANDIDATES SELECTED FOR UNDERGOING 3 YEARS DEGREE IN HOTEL MANAGEMENT AT IHM, GUWAHATI',
  'January 27, 2022 : 2022 Photography Contest Winners',
  'January 25, 2022 : Results: 2022 Photography Contest and Essay Writing Competition',
  'December 7, 2021 : Hornbill Festival 2021 officially Canceled',
];

const upcomingEvents: EventItem[] = [
  {
    slug: 'hornbill-festival',
    title: 'Hornbill Festival',
    date: '1-10 December 2026',
    text: 'Conceptualised in the year 2000, the Hornbill Festival is a ten day annual tourism promotional event organised by the State Government to showcase Nagaland’s rich and traditional cultural heritage.',
    image: img.hornbill,
    body: [
      'Conceptualised in the year 2000, the Hornbill Festival is a ten day annual tourism promotional event organised by the State Government to showcase Nagaland’s rich and traditional cultural heritage in all its ethnicity, diversity and grandeur.',
      'It is a tribute to the great Hornbill, the most admired and revered bird for the Nagas, for its qualities of alertness and grandeur.',
      'The festival is held every year from 1st to 10th December at the Naga Heritage Village, Kisama near Kohima.'
    ],
  },
  {
    slug: 'peoples-festival-khezhakeno',
    title: 'Peoples Festival Khezhakeno',
    date: '1-10 December 2026',
    text: 'The primary objective of this festival is to promote people to people connection, village culture and destination experiences around Khezhakeno.',
    image: img.peoplesFestival || img.fallback3,
    body: ['The primary objective of this festival is to promote people to people connection and to showcase the culture, hospitality and village-based tourism experience of Khezhakeno.'],
  },
  {
    slug: 'kapamodzu-zhavame',
    title: 'The Majestic Kapamodzü and Zhavame Village',
    date: '3-4 December 2026',
    text: 'Kapamodzu peak, Zhavame village under Phek district is a place of landscape, community and cultural interest.',
    image: img.fallback2,
    body: ['Kapamodzu peak and Zhavame village under Phek district offer scenic landscapes, community warmth and cultural experiences for visitors.'],
  },
  {
    slug: 'mungmung-festival',
    title: 'Mungmung Festival',
    date: '01 September 2026',
    text: 'The word “Mongmong” or Mungmung meaning “Togetherness Forever” is celebrated for 6 days by the Sangtam community.',
    image: img.festival,
    body: ['The word “Mongmong” or Mungmung meaning “Togetherness Forever” is celebrated by the Sangtam community as a festival of prayer, community, friendship and thanksgiving.'],
  },
];

const destinations: DestinationItem[] = [
  {
    slug: 'dzukou-valley',
    title: 'Where the Clouds Rest: Discovering the Magic of Dzükou Valley',
    image: img.hero2,
    body: [
      'Nagaland is often described as India’s wild, wild east—remote, rugged, and breathtakingly beautiful.',
      'Dzukou Valley is one of the best loved destinations, famous for rolling valleys, seasonal flowers, trekking trails and cloud-kissed landscapes.',
    ],
  },
  {
    slug: 'off-roading',
    title: 'A new off-roading experience in India’s wild, wild east',
    image: img.offroad || img.jeep,
    body: [
      'A chance to experience tropical jungle, slush, mud, remote tracks and forgotten hamlets in the hinterland of Nagaland.',
      'Log & Drum Naga Land is an offroader’s delight, a cultural spectacle and a true-blue opportunity to return to the basics.',
    ],
  },
  {
    slug: 'doyang-hydro-project',
    title: 'Doyang Hydro Project',
    image: img.doyang || img.hero3,
    body: ['Doyang Hydro Project is one of the most prominent tourist attractions of Nagaland and a beautiful destination for travellers interested in lakeside views, landscapes and nature.'],
  },
  {
    slug: 'khezhakeno-chida',
    title: 'Khezhakeno Village and Chida Resort',
    image: img.chida || img.fallback3,
    body: ['Khezhakeno is a village in the Phek District of Nagaland, India. It is known for its history, landscape, culture and hospitality.'],
  },
  {
    slug: 'tuophema',
    title: 'Tuophema Tourist Village',
    image: img.appFeatureA || img.fallback2,
    body: ['Hailed as a model village for rural homestays, Tuophema Tourist Village is an important cultural and community tourism destination.'],
  },
  {
    slug: 'khonoma',
    title: 'Khonoma Village',
    image: img.appFeatureB || img.fallback1,
    body: ['Khonoma Village is known for its conservation story, history, terraced fields, traditional homes and village hospitality.'],
  },
];

const blogPosts: BlogPost[] = [
  {
    slug: 'dzukou-valley-clouds',
    title: 'Where the Clouds Rest: Discovering the Magic of Dzükou Valley',
    excerpt: 'Nagaland is often described as India’s wild, wild east—remote, rugged, and breathtakingly beautiful.',
    image: img.hero2,
    body: [
      'Nagaland is often described as India’s wild, wild east—remote, rugged, and breathtakingly beautiful.',
      'Dzukou Valley is one of the most iconic experiences in Nagaland, loved for trekking, valley views, seasonal flowers and its peaceful atmosphere.',
      'The route is best experienced with local guidance, respect for nature and enough time to enjoy the valley slowly.'
    ],
  },
  {
    slug: 'tsungiki-philimi-doyang-fishing',
    title: '25th Year of Tsungiki-Philimi Doyang Union Community Fishing',
    excerpt: 'Community fishing at Doyang brings people together around landscape, tradition and local life.',
    image: img.fishing || img.hero3,
    body: [
      'The 25th Year of Tsungiki-Philimi Doyang Union Community Fishing celebrates community participation, local tradition and the relationship between people and the Doyang landscape.',
      'It reflects the living community culture that makes tourism in Nagaland deeply local and memorable.'
    ],
  },
  {
    slug: '2023-campsites-list',
    title: '2023 Campsites List',
    excerpt: 'Sl. No Campsite Contact No. 1 Wild Woods Camps 9856070737 2 Green...',
    image: img.camping || img.fallback2,
    body: [
      '2023 Campsites List',
      '1. Wild Woods Camps — 9856070737',
      '2. Green Camps — visitor camping contact listed by Nagaland Tourism.',
      'Visitors should confirm current availability, facilities and weather conditions before travel.'
    ],
  },
  {
    slug: 'unwto-world-tourism-day-2022',
    title: 'UNWTO world Tourism Day 2022',
    excerpt: 'UNWTO world Tourism Day 2022 Theme: Rethinking Tourism.',
    image: img.tourismDay || img.festival,
    body: [
      'UNWTO World Tourism Day 2022 was observed under the theme: Rethinking Tourism.',
      'The theme highlighted the need to reimagine tourism with sustainability, community and meaningful travel at the centre.'
    ],
  },
  {
    slug: 'offroading-east',
    title: 'A new off-roading experience in India’s wild, wild east',
    excerpt: 'A chance to experience remote roads, forest trails and the cultural landscape of Nagaland.',
    image: img.offroad || img.jeep,
    body: [
      'A new off-roading experience in India’s wild, wild east offers travellers a chance to experience remote routes, forest trails, slush, mud and village landscapes.',
      'It combines adventure with culture, local food and the raw geography of Nagaland.'
    ],
  },
  {
    slug: 'ihm-guwahati-list',
    title: 'LIST OF CANDIDATES SELECTED FOR UNDERGOING 3 YEARS DEGREE IN HOTEL MANAGEMENT AT IHM, GUWAHATI',
    excerpt: 'Sl No Name of the Candidate Percentage Place Contact details...',
    image: img.fallback1,
    body: [
      'List of candidates selected for undergoing 3 years degree in Hotel Management at IHM, Guwahati.',
      'This notification belongs to tourism education and training updates published by the Tourism Department.'
    ],
  },
  {
    slug: 'doyang-hydro-project',
    title: 'Doyang Hydro Project',
    excerpt: 'Doyang Hydro Project is one of the most prominent tourist attractions of Nagaland.',
    image: img.doyang || img.hero3,
    body: ['Doyang Hydro Project is one of the most prominent tourist attractions of Nagaland and is known for its water body, scenic setting and visitor appeal.'],
  },
  {
    slug: 'khezhakeno-village-chida-resort',
    title: 'Khezhakeno Village and Chida Resort',
    excerpt: 'Khezhakeno is a village in the Phek District of Nagaland, India.',
    image: img.chida || img.fallback3,
    body: ['Khezhakeno is a village in the Phek District of Nagaland, India. It is valued for its history, community, natural setting and village tourism possibilities.'],
  },
  {
    slug: 'tuophema-tourist-village',
    title: 'Tuophema Tourist Village',
    excerpt: 'Hailed as a model village for rural homestays, Tuophema Tourist Village is a cultural destination.',
    image: img.appFeatureA || img.fallback2,
    body: ['Tuophema Tourist Village is hailed as a model village for rural homestays and community tourism.'],
  },
  {
    slug: 'khonoma-village',
    title: 'Khonoma Village',
    excerpt: 'Khonoma Village is famous for conservation, landscape, history and local hospitality.',
    image: img.appFeatureB || img.fallback1,
    body: ['Khonoma Village is famous for its conservation story, terraced fields, village history and hospitality.'],
  },
];

const districtNames = ['Chümoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Meluri', 'Mokokchung', 'Mon', 'Niuland', 'Noklak', 'Peren', 'Phek', 'Shamator', 'Tuensang', 'Tseminyü', 'Wokha', 'Zünheboto'];

const tribalCalendar = [
  ['5th January', 'Thuni', 'Chakhesang', ''],
  ['13th January', 'Poanglum', 'Chang', 'Tuensang'],
  ['13th January', 'Aai-Sagi', 'Kachari', 'Dimapur'],
  ['15th January', 'Sukrunye', 'Chakhesang', ''],
  ['17th January', 'Mimkut', 'Kuki', 'Athibung, Peren'],
  ['18th January', 'Kuhlang-Nyi', 'Tikhir', 'Kiphire'],
  ['20th January', 'Khaozaosie-Hok-Ah', 'Khiamniungan', 'Noklak'],
  ['27th January', 'Bishu', 'Kachari', 'Dimapur'],
  ['25th February', 'Sekrenyi', 'Angami', 'Kohima'],
  ['1st-2nd April', 'Aoleang', 'Konyak', 'Mon'],
  ['1st-2nd April', 'Monyu', 'Phom', 'Longleng'],
  ['24th April', 'Tsükhenyie', 'Chakhesang', 'Thetsumi'],
  ['2nd May', 'Moatsu', 'Ao', 'Mokokchung'],
  ['8th July', 'Tuluni', 'Sumi', 'Zünheboto'],
  ['1st-2nd August', 'Tsungremong', 'Ao', 'Mokokchung'],
  ['8th August', 'Metumniu', 'Yimkhiung', 'Tuensang / Kiphire'],
  ['3rd September', 'Mungmung', 'Sangtam', 'Tuensang / Kiphire'],
  ['5th October', 'Yemshe', 'Pochury', 'Meluri'],
  ['5th October', 'Tsokum', 'Khiamniungan', ''],
  ['30th-31st October', 'Chega Gadi', 'Zeliang', 'Peren'],
  ['6th-7th November', 'Tokhu Emong', 'Lotha', 'Wokha'],
  ['14th-15th November', 'Ahuna', 'Sumi', 'Zünheboto'],
  ['21st November', 'Wangala', 'Garo', 'Dimapur'],
  ['27th-28th November', 'Ngada', 'Rengma', 'Tseminyü'],
];

const departmentEvents = [
  ['25th January', 'National Tourism Day', 'All the districts'],
  ['24th-30th January', 'Bharat Parv', ''],
  ['Last week of January', 'Orange Festival', 'Rusoma village'],
  ['25th February', 'Chengu Festival', 'Tizu Biodiversity Area, Zunheboto'],
  ['14th March', 'Chumerie (Garlic) Festival', 'Khonoma Village'],
  ['April', 'Snail and Trout Festival', 'Poilwa Village'],
  ['2nd Week of May', 'Potato Festival', 'Jakhama'],
  ['2nd Week of May', 'Cucumber Festival', 'Aliba, Mokokchung'],
  ['21st June', 'International Day of Yoga', ''],
  ['1st Week of September', 'Apple Festival', 'Thanamir'],
  ['1st Week of September', 'Kholar Festival', 'Tuensang'],
  ['27th September', 'UNWTO World Tourism Day', 'All districts of Nagaland'],
  ['1st Week of October', 'Cosmos Festival', 'Pfutsero Town, Phek'],
  ['1st Week of October', 'Kiwi and Persimmon Festival', 'Thipuzu Village'],
  ['Last week of November', 'International Tourism Mart', 'In the 8 NE States (Rotation wise)'],
  ['1st Week of November', 'Cherry Blossom Festival', 'Longkhum'],
  ['2nd-10th December', 'People’s Festival', 'Chida Resort, Khezhakeno Village'],
  ['1st-10th December', 'Hornbill Festival', 'Kisama, Kohima'],
];

const tourOperators = [
  ['Abode Venture', 'High School Junction, Kohima', '8974906631 / 7005638258 / 9856119175'],
  ['Tribal Odyssey', 'Kohima', 'tribalodyssey.nagaland@gmail.com / 9862568056'],
  ['Pier Tours', 'Kohima Science College, Jotsoma', '7085982245 / 9402905046 / piertours@gmail.com'],
  ['Compass Tours', 'Kohima', '8413951819 / mailcompasstours@gmail.com'],
  ['Ecotone Tour & Travel', 'Khonoma Village', '9856119175 / 7005638258'],
  ['Naga Bivouac', 'Khonoma Village', '8575185649 / nagabivouac@gmail.com'],
  ['Ara Travels', 'Kohima', '9436000759 / 9436001099'],
  ['Explore Nagaland', 'Main Road, Midland Kohima', '8787396634 / 8132062853 / 0370-2292280'],
  ['Alder Tours & Travels', 'Midland, Kohima', '9862246498 / 9436011266'],
  ['Adventure Nagaland Tours', 'Khonoma Village', '9856556674'],
  ['Travelling East', 'Merhulietsa, Kohima', '+91 9612037001'],
  ['Village Traveler', 'Nagaland', '9436000495 / villagetraveler.nagaland@gmail.com'],
];

const contactOfficers = [
  ['Shri Veyielo Doulo', 'Director', '9436000653'],
  ['Smti Tiarenla Rutsa', 'Additional Director', '9774023060'],
  ['Shri T. Kakihe Sumi', 'Joint Director', '9612641618'],
  ['Shri E. Toka Tuccumi', 'Deputy Director', '9612735248'],
  ['Smti Orenponi Tungoe', 'Deputy Director', '9436001954'],
  ['Shri Kepfushe Kath', 'Account Officer', '9402003881'],
  ['Smti Marina Rafele', 'DAO', '9436006868'],
  ['Smti Lisapila Anarr', 'Sr. P.R.O (New Delhi)', '9910710671'],
  ['Smti Vilika Zhimomi', 'Sr. Tourist Officer / Assistant Director', '9402832601'],
  ['Shri Kakishe K. Zhimo', 'Sr. Tourist Officer Dimapur', '9436011111'],
];

const helplines = [
  'Nagaland Tourism Association (NTA) – President - 8974906631',
  'Nagaland Association of Tour Operators (NATO) - President – 9402905046',
  'All Nagaland Taxi Association (ANTA) - President – 8794541176',
  'Dzukou Valley - Dzukou Guide – 9862101255',
  'Control Room, SP Office Kohima – 7005986046',
  'North PS - 7005986018',
  'South PS - 7005986019',
  'Nagaland Inner Line Permit - https://ilp.nagaland.gov.in/',
  'Kohima Hotel and Restaurants Union (KHRU) - President - 9436000538',
  'Homestays - 8132062853',
  'ILP queries - 8837222758',
  'Incredible India Tourist infoline - 1800-11-1363',
];

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });


function GlobalPremiumStyles() {
  return (
    <style>{`
      @keyframes titleColorFlow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes cardLiquidShine {
        0% { transform: translateX(-150%) rotate(18deg); opacity: 0; }
        22% { opacity: .22; }
        55% { opacity: .62; }
        78% { opacity: .20; }
        100% { transform: translateX(150%) rotate(18deg); opacity: 0; }
      }
      @keyframes cardGlowBreath {
        0%, 100% { box-shadow: 0 34px 85px rgba(20, 42, 22, .22), inset 0 1px 0 rgba(255,255,255,.42); }
        50% { box-shadow: 0 46px 120px rgba(20, 42, 22, .34), inset 0 1px 0 rgba(255,255,255,.68); }
      }
      .color-flow-title {
        background-image: linear-gradient(100deg, #111111 0%, #244a2b 24%, #42B549 43%, #b8f06a 55%, #2c5630 74%, #111111 100%);
        background-size: 260% 260%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: titleColorFlow 7s ease-in-out infinite;
      }
      .premium-action-card {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        min-height: 320px;
        border-radius: 36px;
        color: white;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 34px 22px;
        gap: 22px;
        animation: cardGlowBreath 5.5s ease-in-out infinite;
        transition: transform .45s ease, filter .45s ease, box-shadow .45s ease;
      }
      .premium-action-card:nth-child(1) {
        background:
          linear-gradient(45deg, rgba(255,255,255,.10) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.10) 75%),
          linear-gradient(45deg, rgba(255,255,255,.10) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.10) 75%),
          radial-gradient(circle at 22% 16%, rgba(255,255,255,.56), rgba(255,255,255,.10) 30%, transparent 52%),
          linear-gradient(145deg, #7ee66c 0%, #32b949 42%, #11652f 100%);
        background-size: 38px 38px, 38px 38px, auto, auto;
        background-position: 0 0, 19px 19px, 0 0, 0 0;
      }
      .premium-action-card:nth-child(2) {
        background:
          linear-gradient(45deg, rgba(255,255,255,.12) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.12) 75%),
          linear-gradient(45deg, rgba(255,255,255,.12) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.12) 75%),
          radial-gradient(circle at 22% 16%, rgba(255,255,255,.48), rgba(255,255,255,.10) 30%, transparent 52%),
          linear-gradient(145deg, #ffe083 0%, #d2a62e 42%, #70531a 100%);
        background-size: 38px 38px, 38px 38px, auto, auto;
        background-position: 0 0, 19px 19px, 0 0, 0 0;
        box-shadow: 0 34px 85px rgba(123, 91, 20, .22), inset 0 1px 0 rgba(255,255,255,.45);
      }
      .premium-action-card:nth-child(3) {
        background:
          linear-gradient(45deg, rgba(255,255,255,.10) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.10) 75%),
          linear-gradient(45deg, rgba(255,255,255,.10) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.10) 75%),
          radial-gradient(circle at 22% 16%, rgba(255,255,255,.50), rgba(255,255,255,.10) 30%, transparent 52%),
          linear-gradient(145deg, #70e7c3 0%, #168f77 45%, #053d4b 100%);
        background-size: 38px 38px, 38px 38px, auto, auto;
        background-position: 0 0, 19px 19px, 0 0, 0 0;
        box-shadow: 0 34px 85px rgba(5, 61, 75, .24), inset 0 1px 0 rgba(255,255,255,.45);
      }
      .premium-action-card::before {
        content: '';
        position: absolute;
        inset: -62% 12%;
        width: 44%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.34), rgba(255,255,255,.70), rgba(255,255,255,.28), transparent);
        filter: blur(3px);
        animation: cardLiquidShine 7s ease-in-out infinite;
        z-index: -1;
      }
      .premium-action-card::after {
        content: '';
        position: absolute;
        inset: 1px;
        border-radius: 35px;
        border: 1px solid rgba(255,255,255,.36);
        background:
          radial-gradient(circle at 50% 0%, rgba(255,255,255,.28), transparent 35%),
          linear-gradient(180deg, rgba(255,255,255,.11), transparent 44%, rgba(0,0,0,.18));
        pointer-events: none;
        z-index: -1;
      }
      .premium-action-card:hover { transform: translateY(-10px) scale(1.02); filter: saturate(1.08) contrast(1.02); }
      .premium-action-card:nth-child(2) { animation-delay: -1.4s; }
      .premium-action-card:nth-child(2)::before { animation-delay: -2.2s; }
      .premium-action-card:nth-child(3) { animation-delay: -2.7s; }
      .premium-action-card:nth-child(3)::before { animation-delay: -4.1s; }
      .premium-action-title {
        min-height: 94px;
        display: flex;
        align-items: center;
        justify-content: center;
        text-wrap: balance;
      }
      .card-title-flow {
        background-image: linear-gradient(100deg, #ffffff 0%, #fff7c2 35%, #d8ffce 52%, #ffffff 74%);
        background-size: 240% 240%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: titleColorFlow 5.5s ease-in-out infinite;
      }
      .premium-action-icon {
        background: rgba(255,255,255,.20);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.38), 0 16px 40px rgba(0,0,0,.16);
      }

      html { scroll-behavior: smooth; }
      body { overscroll-behavior-y: contain; }
      * { scroll-margin-top: 92px; }
      .luxury-media-card {
        transform: translateZ(0);
        box-shadow: 0 30px 85px rgba(23, 39, 25, .14), 0 8px 22px rgba(23, 39, 25, .08), inset 0 1px 0 rgba(255,255,255,.65);
        transition: transform .55s cubic-bezier(.19,1,.22,1), box-shadow .55s cubic-bezier(.19,1,.22,1), filter .55s ease;
        position: relative;
        isolation: isolate;
      }
      .luxury-media-card::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        z-index: 5;
        background: linear-gradient(135deg, rgba(255,255,255,.35), transparent 35%, rgba(255,255,255,.08) 62%, transparent 78%);
        mix-blend-mode: screen;
        opacity: .68;
      }
      .luxury-media-card::after {
        content: '';
        position: absolute;
        inset: 1px;
        border-radius: inherit;
        pointer-events: none;
        z-index: 6;
        box-shadow: inset 0 0 0 1px rgba(255,255,255,.35), inset 0 -24px 48px rgba(0,0,0,.18);
      }
      .luxury-media-card:hover {
        transform: translateY(-10px) scale(1.015) rotateX(.6deg);
        box-shadow: 0 45px 110px rgba(23, 39, 25, .22), 0 18px 40px rgba(23, 39, 25, .13), inset 0 1px 0 rgba(255,255,255,.8);
        filter: saturate(1.08) contrast(1.03);
      }
      .premium-card {
        position: relative;
        background: rgba(255,255,255,.86);
        box-shadow: 0 26px 80px rgba(18,40,20,.10), 0 8px 18px rgba(18,40,20,.05), inset 0 1px 0 rgba(255,255,255,.78);
        backdrop-filter: blur(12px);
        transition: transform .5s cubic-bezier(.19,1,.22,1), box-shadow .5s ease, border-color .5s ease;
        border: 1px solid rgba(255,255,255,.72);
      }
      .premium-card::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(135deg, rgba(255,255,255,.38), transparent 38%, rgba(66,181,73,.06) 70%, transparent 100%);
        opacity: .75;
      }
      .premium-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 38px 100px rgba(18,40,20,.18), 0 14px 30px rgba(18,40,20,.10), inset 0 1px 0 rgba(255,255,255,.95);
      }
      .premium-action-card.has-image {
        background-image:
          radial-gradient(circle at 50% 0%, rgba(255,255,255,.35), transparent 32%),
          linear-gradient(180deg, rgba(9,26,15,.18), rgba(9,26,15,.60)),
          var(--card-img) !important;
        background-size: auto, auto, cover !important;
        background-position: center !important;
        border: 1px solid rgba(255,255,255,.42);
        box-shadow: 0 34px 95px rgba(15,40,18,.26), 0 16px 36px rgba(0,0,0,.12), inset 0 1px 0 rgba(255,255,255,.45);
      }
      .premium-action-card.has-image::after {
        background:
          radial-gradient(circle at 30% 20%, rgba(255,255,255,.32), transparent 30%),
          linear-gradient(135deg, rgba(255,255,255,.18), transparent 40%, rgba(0,0,0,.20));
      }
      .premium-action-card.has-image .premium-action-icon,
      .premium-action-card.has-image .h-11 {
        background: rgba(255,255,255,.18);
        backdrop-filter: blur(14px);
        border: 1px solid rgba(255,255,255,.35);
      }
      .premium-action-card.has-image .ripple {
        position: absolute;
        inset: auto auto 18% 50%;
        width: 90px;
        height: 90px;
        border-radius: 999px;
        transform: translateX(-50%);
        background: radial-gradient(circle, rgba(255,255,255,.24), transparent 62%);
        animation: rippleLuxury 3.8s ease-in-out infinite;
        pointer-events: none;
      }
      @keyframes rippleLuxury {
        0%, 100% { transform: translateX(-50%) scale(.72); opacity: .15; }
        50% { transform: translateX(-50%) scale(1.35); opacity: .42; }
      }
      .premium-page-hero {
        background:
          radial-gradient(circle at 12% 18%, rgba(255,255,255,.25), transparent 22%),
          radial-gradient(circle at 86% 20%, rgba(255,255,255,.14), transparent 24%),
          linear-gradient(135deg, var(--hero-a), var(--hero-b) 48%, var(--hero-c));
      }
      .premium-page-hero::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image: linear-gradient(45deg, rgba(255,255,255,.045) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.045) 75%), linear-gradient(45deg, rgba(255,255,255,.045) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.045) 75%);
        background-position: 0 0, 18px 18px;
        background-size: 36px 36px;
        opacity: .55;
      }
      .premium-page-hero::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.16), transparent);
        transform: translateX(-100%) skewX(-18deg);
        animation: softFlowingShine 8s ease-in-out infinite;
      }
      .delhi-festival-card {
        position: relative;
        overflow: hidden;
        border-radius: 28px;
        background: rgba(255,255,255,.88);
        box-shadow: 0 34px 110px rgba(20,31,20,.13), inset 0 1px 0 rgba(255,255,255,.82);
        border: 1px solid rgba(255,255,255,.8);
      }
      .delhi-festival-img {
        box-shadow: 0 24px 70px rgba(19,28,20,.18);
        border: 1px solid rgba(255,255,255,.75);
      }


      @keyframes appleFloat {
        0%, 100% { transform: translate3d(0,0,0); }
        50% { transform: translate3d(0,-7px,0); }
      }
      @keyframes premiumSweep {
        0% { transform: translateX(-140%) skewX(-16deg); opacity: 0; }
        25% { opacity: .22; }
        55% { opacity: .42; }
        100% { transform: translateX(140%) skewX(-16deg); opacity: 0; }
      }
      @keyframes ambientPulse {
        0%,100% { opacity: .55; transform: scale(1); }
        50% { opacity: .9; transform: scale(1.08); }
      }
      .apple-depth-wrap { perspective: 1400px; }
      .cinematic-hero-layer {
        will-change: transform, filter;
        transform: translateZ(0);
        backface-visibility: hidden;
      }
      .cinematic-light-track {
        pointer-events: none;
        position: absolute;
        inset: -18%;
        z-index: 4;
        background: radial-gradient(circle at 50% 42%, rgba(255,255,255,.24), rgba(255,255,255,.08) 24%, transparent 48%);
        mix-blend-mode: screen;
        opacity: .58;
        animation: ambientPulse 7s ease-in-out infinite;
        will-change: transform, opacity;
      }
      .cinematic-sweep {
        pointer-events: none;
        position: absolute;
        top: -35%;
        bottom: -35%;
        left: -38%;
        z-index: 5;
        width: 32%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.28), rgba(255,255,255,.10), transparent);
        filter: blur(10px);
        transform: skewX(-17deg);
        animation: premiumSweep 9s ease-in-out infinite;
        will-change: transform, opacity;
      }
      .hero-search-input { outline: none; background: transparent; width: 100%; color: #1A1A1A; }
      .hero-search-input::placeholder { color: rgba(26,26,26,.45); }
      .hero-image-crystal {
        filter: saturate(1.18) contrast(1.12) brightness(.96);
        transform: scale(1.012);
      }
      .apple-hero-glass {
        background: linear-gradient(180deg, rgba(255,255,255,.18), rgba(255,255,255,.08));
        border: 1px solid rgba(255,255,255,.30);
        box-shadow: 0 24px 80px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.42);
        backdrop-filter: blur(14px) saturate(1.25);
      }
      .apple-logo-watermark {
        filter: drop-shadow(0 14px 34px rgba(0,0,0,.25));
        opacity: .28;
      }
      .ticker-luxury {
        background: linear-gradient(90deg, #182a1b, #42B549 36%, #203421 72%, #182a1b);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.20), 0 18px 55px rgba(18,40,20,.16);
        position: relative;
      }
      .ticker-luxury::before,
      .ticker-luxury::after {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        width: 160px;
        z-index: 2;
        pointer-events: none;
      }
      .ticker-luxury::before { left: 0; background: linear-gradient(90deg, #182a1b, transparent); }
      .ticker-luxury::after { right: 0; background: linear-gradient(270deg, #182a1b, transparent); }
      .apple-event-card,
      .apple-blog-card {
        background:
          radial-gradient(circle at 18% 0%, rgba(255,255,255,.95), transparent 38%),
          linear-gradient(180deg, rgba(255,255,255,.96), rgba(248,252,246,.88));
        border: 1px solid rgba(255,255,255,.82);
        box-shadow: 0 38px 110px rgba(19,35,20,.13), 0 10px 26px rgba(19,35,20,.07), inset 0 1px 0 rgba(255,255,255,.95);
        backdrop-filter: blur(18px) saturate(1.12);
      }
      .apple-event-card::before,
      .apple-blog-card::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(135deg, rgba(255,255,255,.55), transparent 34%, rgba(66,181,73,.08) 62%, transparent 100%);
        z-index: 3;
      }
      .apple-event-card::after,
      .apple-blog-card::after {
        content: '';
        position: absolute;
        top: -40%;
        left: -45%;
        width: 42%;
        height: 180%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.36), transparent);
        transform: skewX(-16deg);
        animation: premiumSweep 8.8s ease-in-out infinite;
        pointer-events: none;
        z-index: 4;
      }
      .apple-event-card { animation: appleFloat 8s ease-in-out infinite; }
      .apple-event-card:nth-child(2) { animation-delay: -1.1s; }
      .apple-event-card:nth-child(3) { animation-delay: -2.2s; }
      .apple-event-card:nth-child(4) { animation-delay: -3.3s; }
      .apple-blog-card { box-shadow: 0 34px 95px rgba(81,54,24,.12), 0 10px 24px rgba(18,40,20,.06), inset 0 1px 0 rgba(255,255,255,.96); }
      .apple-blog-card::before { background: linear-gradient(135deg, rgba(255,255,255,.58), transparent 32%, rgba(205,167,80,.10), transparent 100%); }
      .apple-gallery-card {
        box-shadow: 0 32px 90px rgba(8,21,13,.24), 0 10px 24px rgba(8,21,13,.13);
        border: 1px solid rgba(255,255,255,.42);
        transform-style: preserve-3d;
      }
      .apple-gallery-card img { filter: saturate(1.14) contrast(1.08); }
      .apple-gallery-card h3 { text-shadow: 0 2px 18px rgba(0,0,0,.75); }
      .apple-gallery-card:hover { transform: translateY(-9px) scale(1.012); }
      .subpage-apple-panel {
        background: linear-gradient(145deg, rgba(255,255,255,.88), rgba(255,255,255,.62));
        border: 1px solid rgba(255,255,255,.72);
        box-shadow: 0 36px 115px rgba(14,31,18,.14), inset 0 1px 0 rgba(255,255,255,.86);
        backdrop-filter: blur(18px) saturate(1.15);
      }
      .premium-button, .premium-button-green {
        box-shadow: 0 18px 48px rgba(66,181,73,.24), inset 0 1px 0 rgba(255,255,255,.30);
      }
      .subpage-hero-icon {
        color: #ffffff !important;
        background: linear-gradient(145deg, rgba(255,255,255,.30), rgba(255,255,255,.12));
        box-shadow: 0 18px 55px rgba(0,0,0,.20), inset 0 1px 0 rgba(255,255,255,.62), inset 0 -18px 32px rgba(255,255,255,.08);
        border: 1px solid rgba(255,255,255,.45);
      }
      .subpage-hero-icon svg {
        width: 34px;
        height: 34px;
        color: #ffffff !important;
        stroke: currentColor !important;
        stroke-width: 2.4;
        filter: drop-shadow(0 8px 18px rgba(0,0,0,.28));
        opacity: 1 !important;
      }


      @media (max-width: 767px) {
        .mobile-color-flow-light {
          background-image: linear-gradient(100deg, #ffffff 0%, #eaffdf 28%, #b8f06a 50%, #ffffff 72%, #eaffdf 100%);
          background-size: 260% 260%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent !important;
          animation: titleColorFlow 5.8s ease-in-out infinite;
        }
        .mobile-center-section { text-align: center; }
        .mobile-center-section .mb-12, .mobile-center-section .max-w-4xl { margin-left: auto; margin-right: auto; }
        .premium-action-card { min-height: 170px; border-radius: 24px; padding: 16px 10px; gap: 10px; }
        .mobile-centered-third { grid-column: 1 / -1; width: 58%; margin-left: auto; margin-right: auto; }
        .premium-action-card::after { border-radius: 23px; }
        .premium-action-title { min-height: 48px; max-width: 120px !important; font-size: 14px !important; line-height: 1.05 !important; }
        .premium-action-icon { width: 42px !important; height: 42px !important; border-radius: 16px !important; }
        .premium-action-icon svg { width: 18px; height: 18px; }
        .premium-action-card .h-11 { width: 32px !important; height: 32px !important; }
        .premium-action-card .h-11 svg { width: 16px; height: 16px; }
        .premium-card { border-radius: 22px; }
        .mobile-backbar { padding-left: 14px !important; padding-right: 14px !important; padding-top: 10px !important; padding-bottom: 10px !important; }
        .mobile-back-button { padding: 8px 14px !important; font-size: 14px !important; gap: 6px !important; }
        .mobile-back-button svg { width: 14px !important; height: 14px !important; }
        .mobile-home-button { padding: 8px 12px !important; font-size: 12px !important; }
        .subpage-hero-icon { width: 56px !important; height: 56px !important; border-radius: 20px !important; margin-bottom: 22px !important; }
        .subpage-hero-icon svg { width: 26px !important; height: 26px !important; }
      }

    `}</style>
  );
}

function App() {
  const [page, setPage] = useState<PageKey>('home');
  const [history, setHistory] = useState<PageKey[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>('');

  const go = (next: PageKey, slug = '') => {
    setHistory((h) => [...h, page]);
    setPage(next);
    setActiveSlug(slug);
    setTimeout(scrollTop, 20);
  };

  const back = () => {
    const prev = history[history.length - 1] || 'home';
    setHistory((h) => h.slice(0, -1));
    setPage(prev);
    setTimeout(scrollTop, 20);
  };

  const activeBlog = useMemo(() => blogPosts.find((p) => p.slug === activeSlug) || blogPosts[0], [activeSlug]);
  const activeDestination = useMemo(() => destinations.find((p) => p.slug === activeSlug) || destinations[0], [activeSlug]);
  const activeEvent = useMemo(() => upcomingEvents.find((p) => p.slug === activeSlug) || upcomingEvents[0], [activeSlug]);

  useEffect(() => {
    [img.hero1, img.hero2, img.hero3, ...upcomingEvents.map((event) => event.image)].forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });
  }, []);

  return (
    <div className="min-h-screen bg-surface-cream text-text-main">
      <GlobalPremiumStyles />
      {page !== 'home' && <BackBar back={back} go={go} />}
      <AnimatePresence mode="wait">
        <motion.main key={`${page}-${activeSlug}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
          {page === 'home' && <HomePage go={go} />}
          {page === 'about' && <AboutPage />}
          {page === 'districts' && <DistrictsPage />}
          {page === 'calendar' && <CalendarPage go={go} />}
          {page === 'tribes' && <TribesPage go={go} />}
          {page === 'festivals' && <FestivalsPage />}
          {page === 'accommodation' && <AccommodationPage />}
          {page === 'homestay' && <HomestayPage />}
          {page === 'travel' && <TravelOperatorsPage />}
          {page === 'guides' && <GuidesPage />}
          {page === 'policy' && <PolicyPage />}
          {page === 'news' && <NewsPage go={go} />}
          {page === 'downloads' && <DownloadsPage />}
          {page === 'contact' && <ContactPage />}
          {page === 'blog' && <BlogPage go={go} />}
          {page === 'blogDetail' && <ArticlePage title={activeBlog.title} image={activeBlog.image} body={activeBlog.body} />}
          {page === 'destinationDetail' && <ArticlePage title={activeDestination.title} image={activeDestination.image} body={activeDestination.body} />}
          {page === 'eventDetail' && <ArticlePage title={activeEvent.title} image={activeEvent.image} body={activeEvent.body} />}
          {page === 'entryPermits' && <EntryPermitsPage />}
          {page === 'howToGetThere' && <HowToGetTherePage />}
          {page === 'sop' && <SopPage />}
          {page === 'video' && <VideoPage />}
          {page === 'signup' && <SignupPage />}
        </motion.main>
      </AnimatePresence>
      <Footer go={go} />
      <button onClick={() => go('contact')} className="fixed right-3 top-1/2 z-40 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-l-2xl bg-red-500 text-white shadow-2xl md:right-5 md:h-16 md:w-16" aria-label="Accessibility and contact"><Users /></button>
    </div>
  );
}

function Img({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      src={current}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setCurrent('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=72&w=1200&auto=format&fit=crop')}
    />
  );
}

function BackBar({ back, go }: { back: () => void; go: (p: PageKey) => void }) {
  return (
    <div className="sticky top-0 z-40 border-b border-white/20 bg-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-2xl transition-all duration-300">
      <div className="mobile-backbar mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button onClick={back} className="mobile-back-button group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-5 py-2.5 font-bold text-text-main/75 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/40 hover:text-brand-primary hover:shadow-lg">
          <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" /> Back
        </button>
        <button onClick={() => go('home')} className="mobile-home-button rounded-full px-5 py-2.5 text-sm font-black text-brand-accent transition hover:bg-brand-accent/10">Home</button>
      </div>
    </div>
  );
}

function Navbar({ page, go }: { page: PageKey; go: (p: PageKey) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-2xl ring-1 ring-white/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <button onClick={() => go('home')} className="flex items-center gap-3 text-left">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-primary/90 text-white shadow-inner"><Mountain /></div>
          <div>
            <p className="font-serif text-xl font-bold tracking-tight text-text-main">Tourism Nagaland</p>
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-text-main/40">Government of Nagaland</p>
          </div>
        </button>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => <NavButton key={item.label} item={item} active={page === item.page} go={go} />)}
        </nav>
        <button onClick={() => setOpen(!open)} className="rounded-xl p-2 text-text-main/70 transition hover:bg-white/50 lg:hidden">{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mb-4 grid gap-2 rounded-[32px] border border-white/40 bg-white/70 p-5 shadow-2xl backdrop-blur-3xl lg:hidden"
          >
            {nav.map((item) => (
              <button 
                key={item.label} 
                onClick={() => { go(item.page); setOpen(false); }} 
                className="rounded-2xl px-4 py-3 text-left font-semibold text-text-main/70 transition hover:bg-white/50 hover:text-brand-primary"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavButton({ item, active, go }: { item: typeof nav[number]; active: boolean; go: (p: PageKey) => void }) {
  const [hover, setHover] = useState(false);
  return <div className="relative" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <button 
      onClick={() => go(item.page)} 
      className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
        active 
          ? 'bg-brand-accent/20 text-brand-primary shadow-[inset_0px_0px_8px_rgba(113,180,69,0.2)]' 
          : 'text-text-main/60 hover:text-brand-primary hover:bg-white/40'
      }`}
    >
      {item.label}
      {active && <motion.div layoutId="nav-active" className="absolute inset-0 rounded-full border border-brand-accent/30" />}
    </button>
    <AnimatePresence>
      {item.children && hover && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 5 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 5 }}
          className="absolute left-0 top-full mt-2 min-w-64 rounded-3xl border border-white/40 bg-white/70 p-2 shadow-2xl backdrop-blur-3xl"
        >
          {item.children.map(c => (
            <button 
              key={c.label} 
              onClick={() => go(c.page)} 
              className="block w-full rounded-2xl px-5 py-3 text-left text-sm font-bold text-text-main/60 transition hover:bg-white/60 hover:text-brand-primary"
            >
              {c.label}
            </button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  </div>;
}

function HomePage({ go }: { go: (p: PageKey, slug?: string) => void }) {
  return <>
    <Hero go={go} />
    <Ticker />
    <DelhiTasteSection />
    <section className="mobile-center-section mx-auto grid max-w-7xl gap-8 px-4 py-14 text-center md:px-6 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:text-left">
      <div><SectionHeader eyebrow="About Nagaland" title="A land engulfed in mystery" subtitle="A land inhabited by vibrant people zealously guarding their culture – dancers, warriors, mountains, valleys and forests form the portrait of Nagaland." /><button onClick={() => go('about')} className="premium-button premium-button-green">Learn More</button></div>
      <div className="grid grid-cols-2 gap-3 md:gap-6 md:grid-cols-3">
        {[
          { title: 'Entry Permits', icon: <ShieldCheck />, page: 'entryPermits' as PageKey, image: img.valleyHero },
          { title: 'How to get there', icon: <Compass />, page: 'howToGetThere' as PageKey, image: img.valleyHero },
          { title: 'Revised SOP for Travelers and Tourist 2021', icon: <FileText />, page: 'sop' as PageKey, image: img.valleyHero },
        ].map((q, idx) => (
          <button
            key={q.title}
            onClick={() => go(q.page)}
            style={{ '--card-img': `url(${q.image})` } as React.CSSProperties}
            className={`premium-action-card has-image group ${idx === 2 ? 'mobile-centered-third md:col-auto md:w-auto' : ''}`}
          >
            <span className="ripple" />
            <div className="premium-action-icon grid h-16 w-16 shrink-0 place-items-center rounded-3xl text-white">{q.icon}</div>
            <h3 className="premium-action-title card-title-flow mx-auto max-w-[185px] text-center font-serif text-[22px] font-black leading-[1.08] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,.42)] xl:text-[24px]">{q.title}</h3>
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.34)] transition group-hover:translate-x-1 group-hover:bg-white/30"><ChevronRight /></div>
          </button>
        ))}
      </div>
    </section>
    <EventsSection go={go} />
    <DestinationsSection go={go} />
    <FeaturedProject />
    <BlogSection go={go} />
  </>;
}

function Hero({ go }: { go: (p: PageKey, slug?: string) => void }) {
  const slides = [
    { image: img.valleyHero, title: 'Discover Nagaland', subtitle: "Explore Nature, Heritage, and Culture in India's Hidden Gem" },
  ];
  const [i, setI] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, -42]);
  const heroScale = useTransform(scrollYProgress, [0, 0.18], [1.025, 1.105]);
  const glassY = useTransform(scrollYProgress, [0, 0.18], [0, 18]);
  const lightX = useTransform(scrollYProgress, [0, 0.18], ['-8%', '10%']);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);
  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      go('blog');
      return;
    }

    const matchedDestination = destinations.find((destination) =>
      destination.title.toLowerCase().includes(query) || destination.body.join(' ').toLowerCase().includes(query)
    );
    if (matchedDestination) {
      go('destinationDetail', matchedDestination.slug);
      return;
    }

    const matchedEvent = upcomingEvents.find((event) =>
      event.title.toLowerCase().includes(query) || event.text.toLowerCase().includes(query)
    );
    if (matchedEvent) {
      go('eventDetail', matchedEvent.slug);
      return;
    }

    const matchedBlog = blogPosts.find((post) =>
      post.title.toLowerCase().includes(query) || post.excerpt.toLowerCase().includes(query)
    );
    if (matchedBlog) {
      go('blogDetail', matchedBlog.slug);
      return;
    }

    go('blog');
  };


  return (
    <section className="relative overflow-hidden px-3 pb-10 pt-8 md:px-4 md:pb-20 md:pt-32" style={{ backgroundColor: '#42B549' }}>
      <style>{`
        @keyframes softFlowingShine {
          0% { transform: translateX(-55%) skewX(-18deg); opacity: 0; }
          18% { opacity: .18; }
          50% { opacity: .32; }
          82% { opacity: .16; }
          100% { transform: translateX(155%) skewX(-18deg); opacity: 0; }
        }
        @keyframes slowGreenBreath {
          0%, 100% { transform: translate3d(0,0,0) scale(1); opacity: .55; }
          50% { transform: translate3d(24px,-18px,0) scale(1.08); opacity: .78; }
        }
        .hero-flowing-shine {
          animation: softFlowingShine 7.5s ease-in-out infinite;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,.05) 35%, rgba(255,255,255,.30) 50%, rgba(255,255,255,.05) 65%, transparent 100%);
        }
        .hero-green-depth { animation: slowGreenBreath 10s ease-in-out infinite; }
      `}</style>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,.14),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(255,255,255,.10),transparent_22%),linear-gradient(135deg,rgba(0,0,0,.10),transparent_42%,rgba(0,0,0,.18))]" />
      <div className="hero-green-depth absolute left-[-90px] top-16 h-[420px] w-[420px] rounded-full bg-white/10 blur-[85px]" />
      <div className="hero-green-depth absolute right-[-120px] top-32 h-[520px] w-[520px] rounded-full bg-black/10 blur-[100px]" style={{ animationDelay: '-4s' }} />
      <div className="hero-flowing-shine pointer-events-none absolute -top-24 bottom-0 left-0 w-[38%]" />

      <div className="relative mx-auto mb-5 max-w-5xl px-2 text-center md:mb-10 md:px-4">
        <p className="mobile-color-flow-light mx-auto max-w-3xl font-serif text-[20px] font-black leading-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.20)] md:text-4xl">“Nagaland is not just a destination — it is a living story of mountains, festivals, forests and warm village hospitality.”</p>
        <p className="mobile-color-flow-light mt-3 text-[9px] font-black uppercase tracking-[0.20em] text-white/85 drop-shadow md:mt-4 md:text-xs md:tracking-[0.32em]">Tourism Nagaland · Land of Festivals</p>
      </div>

      <div className="relative mx-auto max-w-[1360px] rounded-[28px] bg-white/95 p-3 shadow-[0_35px_120px_rgba(0,0,0,0.24)] ring-1 ring-white/30 backdrop-blur-xl md:rounded-[34px] md:p-8">
        <div className="relative mb-5 flex items-center justify-center gap-3 rounded-full bg-white px-3 py-2 shadow-[0_16px_50px_rgba(0,0,0,.10)] ring-1 ring-black/5 md:mb-8 md:justify-between md:px-4 md:py-3">
          <button onClick={() => go('home')} className="flex shrink-0 items-center gap-3">
            <img
              src="https://i.ibb.co/Gf0zY19V/Untitled-1.png"
              alt="Tourism Nagaland logo"
              className="h-7 w-auto object-contain md:h-10"
            />
          </button>
          <div className="hidden min-w-0 flex-1 items-center justify-end gap-1 text-[9px] font-black uppercase tracking-[0.03em] text-text-main/55 lg:flex xl:gap-2">
            {nav.map((item) => (
              <button
                key={item.label}
                onClick={() => go(item.page)}
                className={`whitespace-nowrap rounded-full px-2 py-1.5 transition hover:bg-white hover:text-brand-primary ${item.page === 'home' ? 'bg-brand-accent text-white shadow-sm' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-brand-accent text-white shadow-md lg:hidden"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-4 grid grid-cols-2 gap-2 rounded-3xl bg-white/95 p-3 shadow-xl ring-1 ring-black/5 lg:hidden"
            >
              {nav.map((item) => (
                <button
                  key={item.label}
                  onClick={() => { setMobileMenuOpen(false); go(item.page); }}
                  className="rounded-2xl bg-[#f4f8f2] px-3 py-2 text-center text-[10px] font-black uppercase tracking-[0.04em] text-text-main/65"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative h-[500px] overflow-hidden rounded-[28px] bg-black shadow-[0_22px_70px_rgba(0,0,0,0.22)] md:h-[620px] md:rounded-[32px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 1.045, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(6px)' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="cinematic-hero-layer absolute inset-0"
              style={{ y: heroY, scale: heroScale }}
            >
              <Img src={slides[i].image} alt={slides[i].title} className="hero-image-crystal h-full w-full object-cover" priority />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/18 via-black/26 to-black/68" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.12)_0%,transparent_26%),radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.22)_72%)]" />
          <div className="pointer-events-none absolute inset-x-[12%] top-10 h-40 rounded-full bg-white/14 blur-[80px]" />

          <motion.div className="cinematic-light-track" style={{ x: lightX }} />
          <div className="cinematic-sweep" />
          <motion.div style={{ y: glassY }} className="apple-hero-glass absolute left-1/2 top-1/2 z-10 mx-auto flex w-[calc(100%-40px)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[30px] px-5 py-8 text-center text-white md:rounded-[42px] md:px-10 md:py-10">
            <motion.h1
              key={`title-${i}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mobile-color-flow-light font-serif text-[34px] font-black leading-[0.95] drop-shadow-2xl md:text-6xl"
            >
              {slides[i].title}
            </motion.h1>
            <motion.p
              key={`sub-${i}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-3 max-w-xl text-xs font-semibold text-white/90 drop-shadow md:text-lg"
            >
              {slides[i].subtitle}
            </motion.p>

            <form
              onSubmit={(event) => { event.preventDefault(); handleSearch(); }}
              className="mt-5 flex w-full max-w-xl flex-col items-center gap-2 rounded-[24px] bg-white/90 p-1.5 shadow-2xl ring-1 ring-white/70 backdrop-blur md:mt-6 md:flex-row md:rounded-full"
            >
              <label className="flex min-w-0 flex-1 items-center gap-2 px-3 text-left text-text-main/45 md:gap-3 md:px-4">
                <Search className="h-4 w-4 shrink-0 text-brand-accent" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="hero-search-input truncate whitespace-nowrap text-[10px] font-medium md:text-sm"
                  placeholder="Search destinations, festivals, villages..."
                  aria-label="Search destinations, festivals, villages"
                />
              </label>
              <button type="submit" className="w-[64%] rounded-full bg-brand-accent px-3 py-1.5 text-[10px] font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-primary md:w-auto md:px-6 md:py-2.5 md:text-xs">Search</button>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button onClick={() => go('destinationDetail', 'dzukou-valley')} className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-5 py-2.5 text-xs font-black text-white shadow-2xl transition hover:-translate-y-1">
                <MapPin className="h-4 w-4" /> Explore Villages
              </button>
              <button onClick={() => go('blog')} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-black text-brand-primary shadow-2xl transition hover:-translate-y-1">
                <Newspaper className="h-4 w-4" /> Visit Our Blogs
              </button>
            </div>
          </motion.div>

          <button onClick={() => go('video')} className="absolute bottom-4 left-4 z-20 flex items-center gap-2 text-left text-white md:bottom-9 md:left-9 md:gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-brand-accent shadow-2xl md:h-12 md:w-12"><ArrowRight className="h-4 w-4 md:h-5 md:w-5" /></span>
            <span><span className="block text-[11px] font-black md:text-sm">Watch Valley Tour</span><span className="text-[9px] font-semibold text-white/70 md:text-xs">2 Min showcase</span></span>
          </button>

          <div className="absolute bottom-10 right-10 z-20 flex gap-2">
            {slides.map((_, index) => (
              <button key={index} onClick={() => setI(index)} className={`h-3 rounded-full transition-all ${index === i ? 'w-8 bg-white' : 'w-3 bg-white/60'}`} aria-label={`Go to slide ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


function DelhiTasteSection() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 md:px-6 md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand-accent/8 blur-[110px]" />
      <div className="delhi-festival-card relative mx-auto grid max-w-6xl items-center gap-10 p-5 md:grid-cols-[1fr_1.05fr] md:gap-16 md:p-14">
        <div className="relative mx-auto grid w-full max-w-[520px] grid-cols-2 items-center gap-3 md:gap-4">
          <Img src={img.delhiLeft} alt="Nagaland Autumn Festival portrait" className="delhi-festival-img h-[260px] w-full rounded-[24px] object-cover md:h-[430px] md:rounded-[30px]" />
          <Img src={img.delhiRight} alt="Nagaland traditional portrait" className="delhi-festival-img mt-10 h-[260px] w-full rounded-[24px] object-cover md:mt-16 md:h-[430px] md:rounded-[30px]" />
        </div>
        <div className="text-center md:text-left">
          <p className="mb-3 text-[10px] font-black uppercase tracking-[0.35em] text-brand-accent">Autumn Festival</p>
          <h2 className="font-serif text-4xl font-black leading-[1.05] text-[#1e1e1e] md:text-6xl">DELHI, Are you ready for a taste of Nagaland?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-text-main/62 md:mx-0 md:text-lg md:leading-9">Experience the colours, music, and magic of the Autumn Festival — a glimpse of the Hornbill spirit before the celebration begins!</p>
          <p className="mx-auto mt-5 max-w-2xl text-sm font-semibold leading-7 text-text-main/55 md:mx-0 md:text-base">Write to us: nagalandtourismmedia@gmail.com<br className="hidden md:block" /> Visit: www.tourism.nagaland.gov.in 🍂 #NagalandTourism #AutumnFestival #IncredibleIndia</p>
        </div>
      </div>
    </section>
  );
}

function Ticker() { return <div className="ticker-luxury overflow-hidden py-3 text-white md:py-4"><motion.div animate={{ x: ['0%', '-50%'] }} transition={{ repeat: Infinity, duration: 28, ease: 'linear' }} className="flex w-max gap-10 whitespace-nowrap">{[...newsTicker, ...newsTicker].map((n, i) => <span key={i} className="text-xs font-black uppercase tracking-[0.04em] text-white/95 md:text-sm"><Newspaper className="mr-2 inline h-4 w-4" />{n}</span>)}</motion.div></div>; }

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) { return <div className="mx-auto mb-8 max-w-4xl text-center md:mb-12 lg:mx-0 lg:text-left">{eyebrow && <p className="mb-2 text-[10px] font-black uppercase tracking-[0.28em] text-brand-accent md:mb-3 md:text-xs md:tracking-[0.35em]">{eyebrow}</p>}<h2 className="color-flow-title text-3xl font-black leading-tight md:text-6xl">{title}</h2>{subtitle && <p className="mt-4 text-sm leading-7 text-text-main/65 md:mt-5 md:text-lg md:leading-relaxed">{subtitle}</p>}</div>; }

function EventsSection({ go }: { go: (p: PageKey, slug?: string) => void }) {
  return (
    <section className="mobile-center-section bg-white py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center md:text-left">
          <SectionHeader title="Upcoming Events" />
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex h-full flex-col justify-center text-center lg:text-left">
            <h3 className="font-serif text-2xl font-black leading-tight text-text-main md:text-4xl">Hornbill Festival</h3>
            <p className="mt-6 inline-flex items-center justify-center gap-2 text-base font-black text-text-main/85 lg:justify-start">
              <CalendarDays className="h-5 w-5 text-brand-accent" /> 1-10 December 2026
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-text-main/60 md:text-lg md:leading-8 lg:mx-0">
              Conceptualised in the year 2000, the Hornbill Festival is a ten day annual tourism promotional event organised by the State Government to showcase Nagaland’s rich and traditional cultural heritage.
            </p>
            <button onClick={() => go('eventDetail','hornbill-festival')} className="mx-auto mt-8 inline-flex w-fit items-center justify-center rounded-2xl bg-brand-accent px-10 py-4 font-black text-white shadow-[0_18px_40px_rgba(66,181,73,.28)] transition hover:-translate-y-1 hover:bg-brand-primary lg:mx-0">
              Read More
            </button>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[44px] bg-brand-accent/10 blur-2xl" />
            <Img priority src={upcomingEvents[0].image} alt="Hornbill Festival" className="luxury-media-card relative h-[220px] w-full rounded-[26px] object-cover shadow-[0_28px_90px_rgba(22,31,18,.16)] ring-1 ring-black/5 md:h-[420px] md:rounded-[36px]" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:mt-16 md:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {upcomingEvents.map(e => <EventCard key={e.title} event={e} go={go} />)}
        </div>
      </div>
    </section>
  );
}
function EventCard({ event, go }: { event: EventItem; go: (p: PageKey, slug?: string) => void }) {
  return (
    <article className="premium-card group flex h-full min-h-[300px] flex-col overflow-hidden rounded-[22px] bg-white transition duration-500 md:min-h-[520px] md:rounded-[32px]">
      <Img src={event.image} alt={event.title} className="h-28 w-full object-cover transition duration-700 group-hover:scale-105 md:h-56" />
      <div className="flex flex-1 flex-col p-3 text-center md:p-7 lg:text-left">
        <h3 className="min-h-[48px] font-serif text-[15px] font-black leading-[1.08] text-text-main md:min-h-[84px] md:text-[26px]">{event.title}</h3>
        <p className="mt-2 inline-flex items-center justify-center gap-1 text-[10px] font-black text-text-main/80 md:mt-4 md:gap-2 md:text-sm lg:justify-start">
          <CalendarDays className="h-4 w-4 text-brand-accent" /> {event.date}
        </p>
        <p className="mt-2 line-clamp-3 min-h-[54px] text-[11px] leading-5 text-text-main/58 md:mt-4 md:line-clamp-4 md:min-h-[112px] md:text-[15px] md:leading-7">{event.text}</p>
        <button onClick={() => go('eventDetail',event.slug)} className="mt-auto inline-flex items-center justify-center gap-1 rounded-full px-1 pt-3 text-[11px] font-black text-brand-accent transition hover:text-brand-primary md:gap-2 md:pt-6 md:text-sm lg:justify-start">
          Read More <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
function DestinationsSection({ go }: { go: (p: PageKey, slug?: string) => void }) {
  const gallery = destinations.slice(0, 4);
  return (
    <section className="mobile-center-section relative overflow-hidden bg-white py-12 md:py-20">
     

      <div className="relative mx-auto max-w-4xl rounded-[6px] bg-[#f4f5f4] px-4 py-8 shadow-[0_28px_90px_rgba(18,40,20,0.10)] ring-1 ring-black/5 md:px-10 md:py-12">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl font-black leading-tight text-[#2c2c2c] md:text-5xl">#NagalandDiaries</h2>
          <p className="mt-3 text-sm font-medium text-text-main/55">See Nagaland through the eyes of our visitors and share your own moments</p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          <button onClick={() => go('destinationDetail', gallery[0].slug)} className="luxury-media-card group relative col-span-2 h-48 overflow-hidden rounded-xl text-left md:col-span-8 md:h-64">
            <Img src={gallery[0].image} alt={gallery[0].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80" />
            <h3 className="absolute bottom-4 left-4 right-4 font-serif text-lg font-black leading-tight text-white drop-shadow-lg md:bottom-5 md:left-5 md:right-5 md:text-2xl">{gallery[0].title}</h3>
          </button>

          <button onClick={() => go('destinationDetail', gallery[1].slug)} className="luxury-media-card group relative col-span-1 h-40 overflow-hidden rounded-xl text-left md:col-span-4 md:h-64">
            <Img src={gallery[1].image} alt={gallery[1].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <h3 className="absolute bottom-3 left-3 right-3 font-serif text-sm font-black leading-tight text-white drop-shadow-lg md:bottom-4 md:left-4 md:right-4 md:text-xl">{gallery[1].title}</h3>
          </button>

          <button onClick={() => go('destinationDetail', gallery[2].slug)} className="luxury-media-card group relative col-span-1 h-40 overflow-hidden rounded-xl text-left md:col-span-4 md:h-56">
            <Img src={gallery[2].image} alt={gallery[2].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <h3 className="absolute bottom-3 left-3 right-3 font-serif text-sm font-black leading-tight text-white drop-shadow-lg md:bottom-4 md:left-4 md:right-4 md:text-xl">{gallery[2].title}</h3>
          </button>

          <button onClick={() => go('destinationDetail', gallery[3].slug)} className="luxury-media-card group relative col-span-2 h-48 overflow-hidden rounded-xl text-left md:col-span-8 md:h-56">
            <Img src={gallery[3].image} alt={gallery[3].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <h3 className="absolute bottom-5 left-5 right-5 font-serif text-2xl font-black leading-tight text-white drop-shadow-lg">{gallery[3].title}</h3>
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm font-medium text-text-main/55">Share your Nagaland moments and get featured on our page!</p>
          <button onClick={() => go('blog')} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#42B549] px-6 py-3 text-sm font-black text-white shadow-[0_14px_30px_rgba(66,181,73,.35)] transition hover:-translate-y-1"><Instagram className="h-4 w-4" /> Follow @NagalandTourism</button>
        </div>
      </div>
    </section>
  );
}
function FeaturedProject() { return <section className="mobile-center-section bg-white py-14 md:py-28"><div className="mx-auto grid max-w-7xl gap-8 px-4 text-center md:px-6 lg:grid-cols-2 lg:items-center lg:text-left"><div><SectionHeader title="Featured Project" subtitle="4X4 Based Remote Area Travel" /><p className="text-sm leading-7 text-text-main/65 md:text-lg md:leading-relaxed">If tropical jungle, slush & mud, remote mud tracks, forgotten hamlets - truly back of beyond countryside excites you, then join us on this exciting, tough, yet hugely insightful drive on tracks and trails in the hinterland of Naga Land. Besides the sheer geography and road, this land is also home to many forgotten tribes, quaint folk culture, exotic cuisine and more. Log & Drum Naga Land is an offroader's delight, a cultural spectacle & a true-blue opportunity to return to the basics!</p><button className="mt-6 border-b border-text-main/40 pb-1 text-sm md:mt-10 md:text-lg">Learn More</button></div><div className="grid grid-cols-2 gap-3 md:gap-5"><Img src={img.appFeatureA || img.offroad} alt="4x4 travel" className="mt-8 h-[260px] w-full rounded-[24px] object-cover md:mt-12 md:h-[420px] md:rounded-[30px]" /><Img src={img.appFeatureB || img.offroad} alt="4x4 travel" className="h-[260px] w-full rounded-[24px] object-cover md:h-[420px] md:rounded-[30px]" /></div></div></section>; }
function BlogSection({ go }: { go: (p: PageKey, slug?: string) => void }) { return <section className="mobile-center-section py-14 md:py-24"><div className="mx-auto max-w-7xl px-4 md:px-6"><div className="flex items-end justify-between gap-4"><SectionHeader title="Blog" /><button onClick={() => go('blog')} className="mb-8 text-sm font-bold text-brand-accent md:mb-12 md:text-base">View All <ArrowRight className="ml-1 inline h-4 w-4" /></button></div><div className="grid grid-cols-2 gap-3 md:gap-8 md:grid-cols-4">{blogPosts.slice(0,4).map((p) => <BlogCard key={p.slug} post={p} go={go} />)}</div></div></section>; }
function BlogCard({ post, go }: { post: BlogPost; go: (p: PageKey, slug?: string) => void }) { return <article className="apple-blog-card premium-card group relative overflow-hidden text-center md:text-left"><Img src={post.image} alt={post.title} className="h-28 w-full object-cover transition duration-700 group-hover:scale-105 md:h-48" /><div className="relative z-10 p-3 md:p-6"><h3 className="text-sm font-black leading-tight md:text-xl">{post.title}</h3><p className="mt-2 line-clamp-3 text-xs leading-5 text-text-main/55 md:mt-3 md:text-base">{post.excerpt}</p><button onClick={() => go('blogDetail', post.slug)} className="mt-3 text-xs font-black text-brand-accent md:mt-5 md:text-base">Read More</button></div></article>; }

function PageHero({ title, subtitle, icon, actionLabel, actionHref }: { title: string; subtitle?: string; icon?: React.ReactNode; actionLabel?: string; actionHref?: string }) {
  const palette = useMemo(() => {
    const sets = [
      ['#173c2a', '#4a7444', '#c6ef7b'],
      ['#351a4c', '#7b4bb0', '#ffd28a'],
      ['#123d4a', '#228a8a', '#b9f1d0'],
      ['#4a2716', '#b06b38', '#ffe0a8'],
      ['#17223c', '#385f9a', '#d8e7ff'],
      ['#3f1735', '#9a426f', '#ffd3e3'],
    ];
    const code = title.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    return sets[code % sets.length];
  }, [title]);

  return (
    <section
      className="premium-page-hero relative overflow-hidden px-6 py-24 text-white"
      style={{ '--hero-a': palette[0], '--hero-b': palette[1], '--hero-c': palette[2] } as React.CSSProperties}
    >
      <div className="subpage-apple-panel relative mx-auto max-w-7xl rounded-[34px] px-6 py-16 text-center md:py-20">
        {icon && <div className="subpage-hero-icon mx-auto mb-8 grid h-20 w-20 place-items-center rounded-[28px] text-white shadow-2xl backdrop-blur-xl">{icon}</div>}
        <h1 className="color-flow-title mx-auto max-w-5xl text-center font-serif text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-7 max-w-3xl text-center text-base font-medium leading-8 text-white/82 md:text-xl">{subtitle}</p>}
        {actionLabel && actionHref && <a href={actionHref} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-brand-primary shadow-2xl transition hover:-translate-y-1">{actionLabel}<ArrowRight className="h-4 w-4" /></a>}
      </div>
    </section>
  );
}

function ArticlePage({ title, image, body }: { title: string; image: string; body: string[] }) {
  return <><PageHero title={title} icon={<Newspaper />} /><article className="mx-auto max-w-6xl px-6 py-20"><div className="overflow-hidden rounded-[42px] bg-white shadow-[0_30px_90px_rgba(22,31,18,0.12)] ring-1 ring-black/5"><Img src={image} alt={title} className="h-[460px] w-full object-cover" /><div className="p-8 md:p-14">{body.map((p) => <p key={p} className="mb-6 text-lg leading-9 text-text-main/70">{p}</p>)}</div></div></article></>;
}

function AboutPage() { return <><PageHero title="About Nagaland" icon={<Mountain />} /><section className="mx-auto max-w-5xl px-6 py-20 text-lg leading-9 text-text-main/75"><h2 className="color-flow-title mb-8 text-4xl font-bold">Nagaland at a glance</h2>{['Nagaland, with its rich cultural heritage and scintillating landscapes, is any traveler’s delight. Old Naga traditional homes have this legacy of storytelling where many of our folktales, folksongs, and stories of our rich culture and tradition have been passed on, from generation to generation.','Our forefathers tilled the land in picturesque terrace fields, overlooking pristine mountains and faraway blue skies. They “hi-hoyed” while working in the fields, in groups or alone; when they sowed paddy on terrace fields; when they harvested them or carried them home in beautifully woven baskets; when they celebrated their numerous festivals or even mourned the death of a loved one.','There still lives a piece of culture in every Naga traditional home and with rich stories etched in every historical place, Nagaland is a paradise unexplored in every sense of the word. It is also popularly known as the land of festivals and every tribal festival is celebrated with pomp and gaiety, adorned with rich and colorful traditional attires.','The most vibrant being the Hornbill Festival where the songs of the ancient Nagas echo and its music reverberates in the true spirit of the tribal men. Hornbill Festival, which is annually held from December 1-10 and aptly dubbed as the Festival of Festivals has proved to be one of the rarest kinds in the world.','Every tribe, village, and home in Nagaland will also take you through a fascinating food tour, many of which are exclusive to the land. Rice is the staple food with accompaniments of local flavours cooked with the right blend of local ingredients and spices.','For the young at heart and the adventure lover, there is no dearth of place to go to, in Nagaland. With its inherent beauty of natural resources, Nagaland offers incredible places to trek and explore woods, flowers and wild vegetation.','Bamboo has been an indispensable part of the Naga tradition as much as it has been an art for them. The rich textile heritage of Nagaland continues to fascinate people with its colours and meaningful designs.','With music so deeply enrooted in the Naga culture, musicians today have redefined the traditional folk music of Nagaland. Cafes, food culture, writers, dancers, artists and young creators all contribute to a beautiful Nagaland.'].map(p => <p key={p} className="mb-6">{p}</p>)}</section></>; }
function DistrictsPage() { return <><PageHero title="Districts" icon={<Map />} /><section className="mx-auto max-w-6xl px-6 py-20"><p className="mb-10 text-xl text-text-main/65">The Indian state of Nagaland has 17 administrative districts: Chümoukedima, Dimapur, Kiphire, Kohima, Longleng, Meluri, Mokokchung, Mon, Niuland, Noklak, Peren, Phek, Shamator, Tuensang, Tseminyü, Wokha and Zünheboto.</p><div className="grid gap-4 md:grid-cols-3">{districtNames.map(d => <div className="rounded-3xl bg-white p-6 shadow-sm" key={d}><MapPin className="mb-4 text-brand-accent" /><h3 className="text-2xl font-bold">{d}</h3></div>)}</div><div className="mt-14 rounded-[32px] bg-white p-8 text-text-main/70"><h2 className="mb-5 text-3xl font-bold text-text-main">History</h2><p>On 1 December 1957, the Naga Hills District of Assam and Tuensang Frontier Division were joined to form the centrally governed Naga Hills Tuensang Area. In December 1963 Nagaland became the 16th state of India. New districts were later created including Wokha, Zünheboto, Mon, Phek, Dimapur, Kiphire, Longleng, Peren, Noklak, Chümoukedima, Niuland, Tseminyü, Shamator and Meluri, now the 17th district.</p></div></section></>; }
function CalendarPage({ go }: { go: (p: PageKey, slug?: string) => void }) { return <><PageHero title="Event Calendar" subtitle="Nagaland Tribal Festival Calendar" icon={<CalendarDays />} /><DataTable title="Nagaland Tribal Festival Calendar" headers={['Date','Festival','Tribe','Location']} rows={tribalCalendar} /><DataTable title="Events and Festivals observed by Department of Tourism, Government of Nagaland" headers={['Date','Festival','Location']} rows={departmentEvents} /><section className="mx-auto max-w-7xl px-6 pb-20"><button onClick={()=>go('eventDetail','hornbill-festival')} className="premium-button premium-button-green">Open Hornbill Festival Page</button></section></>; }
function TribesPage({ go }: { go: (p: PageKey) => void }) { return <><PageHero title="Tribes And Festivals" subtitle="Nagaland is a land of festivals. All the tribes celebrate their distinct seasonal festivals with pageantry of colour and a feast of music." icon={<Users />} /><section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-6 md:grid-cols-3">{[{t:'Festivals',p:'festivals',i:<CalendarDays/>},{t:'Accommodation',p:'accommodation',i:<Hotel/>},{t:'Homestay',p:'homestay',i:<Home/>},{t:'Travel Operators',p:'travel',i:<Compass/>},{t:'Registered Guides',p:'guides',i:<Users/>}].map(x=><button key={x.t} onClick={()=>go(x.p as PageKey)} className="premium-card p-8 text-left"><div className="mb-6 text-brand-accent">{x.i}</div><h3 className="text-3xl font-bold">{x.t}</h3><ArrowRight className="mt-8" /></button>)}</div></section></>; }
function FestivalsPage() { return <><PageHero title="Festivals" subtitle="Every tribal festival is celebrated with pomp and gaiety, adorned with rich and colorful traditional attires." icon={<CalendarDays />} /><DataTable title="Major Tribal Festivals" headers={['Date','Festival','Tribe','Location']} rows={tribalCalendar} /></>; }
function AccommodationPage() { return <><PageHero title="Accommodation" icon={<Hotel />} /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Accommodation" paragraphs={['Accommodation information for visitors to Nagaland. This section may be used for hotels, lodges, guest houses, tourist lodges and visitor stays connected with the Tourism Department.','For updated bookings and availability, visitors should contact the Directorate of Tourism or the listed local tourism associations before travel.']} /></section></>; }
function HomestayPage() { return <><PageHero title="Homestay" icon={<Home />} /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Homestay" paragraphs={['Homestays offer travellers a closer experience of village life, local food, culture and community hospitality across Nagaland.','Homestay experiences are ideal for visitors who want to understand local life, traditional food, stories, weaving, village walks and festivals.']} /></section></>; }
function TravelOperatorsPage() { return <><PageHero title="Travel Operators" subtitle="Government approved tour operators" icon={<Compass />} /><DataTable title="Government Approved Tour Operators" headers={['Name of Operator','Address','Contact']} rows={tourOperators} /></>; }
function GuidesPage() { return <><PageHero title="Registered Guides" icon={<Users />} /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Registered Guides" paragraphs={['Registered guides assist tourists with local interpretation, destination movement, culture, trails and safe travel support.','Travellers are encouraged to use verified local guides, especially for treks, villages, festivals and remote destinations.']} /></section></>; }
function PolicyPage() { return <><PageHero title="Nagaland Tourism Policy" icon={<FileText />} actionLabel="Open Policy" actionHref="https://tourism.nagaland.gov.in/nagaland-tourism-policy/" /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Nagaland Tourism Policy" actions={[{ label: 'Open Policy', href: 'https://tourism.nagaland.gov.in/nagaland-tourism-policy/' }]} paragraphs={['Nagaland Tourism Policy section for policy documents, visitor guidelines and official tourism development information.','The tourism policy section supports sustainable destination development, community participation, tourism infrastructure and visitor services.']} /></section></>; }
function EntryPermitsPage() { return <><PageHero title="Entry Permits" icon={<ShieldCheck />} actionLabel="Apply / Download ILP" actionHref="https://ilp.nagaland.gov.in/" /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Entry Permits" actions={[{ label: 'Apply / Download ILP', href: 'https://ilp.nagaland.gov.in/' }]} paragraphs={['Entry Permit information is an important visitor requirement for travel to Nagaland. Visitors should check the latest Inner Line Permit rules before travelling.','For official ILP queries, use the Nagaland Inner Line Permit portal or contact the Tourism Department helplines.']} /></section></>; }
function HowToGetTherePage() { return <><PageHero title="How to get there" icon={<Compass />} actionLabel="View Travel Help" actionHref="https://tourism.nagaland.gov.in/how-to-get-there/" /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="How to get there" actions={[{ label: 'View Travel Help', href: 'https://tourism.nagaland.gov.in/how-to-get-there/' }]} paragraphs={['Nagaland can be reached by air, rail and road through Dimapur, Kohima and neighbouring North East routes.','Visitors should plan movement according to weather, road conditions and festival traffic, and confirm transport availability in advance.']} /></section></>; }
function SopPage() { return <><PageHero title="Revised SOP for Travelers and Tourist 2021" icon={<FileText />} actionLabel="Open SOP" actionHref="https://tourism.nagaland.gov.in/revised-sop-for-travelers-and-tourist-2021/" /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Revised SOP for Travelers and Tourist 2021" actions={[{ label: 'Open SOP', href: 'https://tourism.nagaland.gov.in/revised-sop-for-travelers-and-tourist-2021/' }]} paragraphs={['This page is for visitor guidelines, official advisories and standard operating procedures for travellers and tourists.','Visitors should always confirm the latest travel advisories from official Government of Nagaland sources before travel.']} /></section></>; }
function DownloadsPage() { return <><PageHero title="Downloads" icon={<Download />} actionLabel="Open Downloads" actionHref="https://tourism.nagaland.gov.in/downloads/" /><section className="mx-auto max-w-5xl px-6 py-20"><InfoCard title="Downloads" actions={[{ label: 'Open Downloads', href: 'https://tourism.nagaland.gov.in/downloads/' }, { label: 'ILP Portal', href: 'https://ilp.nagaland.gov.in/' }]} paragraphs={['Download official tourism brochures, maps, notifications, policy documents, forms and visitor information.','This section can be linked to PDFs, brochures, ILP guidance, event forms and tourism notifications.']} /></section></>; }
function VideoPage() {
  const videos = [
    { title: 'Nagaland Tourism Film', src: 'https://www.youtube.com/embed/8Jt3uhwGM8U' },
    { title: 'Hornbill Festival Highlights', src: 'https://www.youtube.com/embed/c2Qj4O7Ud7c' },
  ];
  return (
    <>
      <PageHero title="Video Section" subtitle="Tourism films, festival highlights, destination reels and visual stories of Nagaland." icon={<Newspaper />} />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {videos.map((video) => (
            <article key={video.title} className="overflow-hidden rounded-[36px] bg-white shadow-[0_28px_90px_rgba(22,31,18,0.12)] ring-1 ring-black/5">
              <div className="aspect-video bg-black">
                <iframe
                  className="h-full w-full"
                  src={video.src}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="p-7">
                <h2 className="font-serif text-3xl font-black">{video.title}</h2>
                <p className="mt-3 leading-relaxed text-text-main/60">Embedded video showcase inspired by the official Nagaland Tourism video section.</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-[34px] bg-white p-8 text-center shadow-[0_24px_70px_rgba(22,31,18,0.08)] ring-1 ring-black/5">
          <h3 className="font-serif text-3xl font-black">Watch the spirit of Nagaland</h3>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-text-main/60">The official site uses a YouTube feed for its video page. This section keeps the same purpose while giving the page a complete premium layout inside your single App.tsx.</p>
        </div>
      </section>
    </>
  );
}
function BlogPage({ go }: { go: (p: PageKey, slug?: string) => void }) { return <><PageHero title="Blog" icon={<Newspaper />} /><section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-8 md:grid-cols-3">{blogPosts.map((post)=> <BlogCard key={post.slug} post={post} go={go} />)}</div></section></>; }
function ContactPage() { return <><PageHero title="Contact Us" icon={<Phone />} /><section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-8 lg:grid-cols-2"><div className="rounded-[32px] bg-white p-8"><h2 className="text-3xl font-bold">Directorate of Tourism</h2><p className="mt-5 leading-8 text-text-main/65">Opp: Indoor Stadium,<br/>Raj Bhawan Road,<br/>Kohima -797001, Nagaland</p><p className="mt-6"><Mail className="mr-2 inline text-brand-accent" /> nagalandtourisminfo@gmail.com</p><p className="mt-3"><Phone className="mr-2 inline text-brand-accent" /> +91 370 2243124</p></div><div className="rounded-[32px] bg-white p-8"><h2 className="text-3xl font-bold">Helpline Numbers</h2><ul className="mt-5 space-y-3 text-text-main/65">{helplines.map(h => <li key={h}>• {h}</li>)}</ul></div></div></section><DataTable title="Tourism Department Contacts" headers={['Name','Designation','Contact No']} rows={contactOfficers} /></>; }
function NewsPage({ go }: { go: (p: PageKey, slug?: string) => void }) { return <><PageHero title="News & Events" icon={<Newspaper />} /><section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-6 md:grid-cols-2">{newsTicker.map(n => <div key={n} className="rounded-3xl bg-white p-7"><h3 className="text-xl font-bold">{n}</h3><button onClick={() => go('contact')} className="mt-5 text-brand-accent">Read More</button></div>)}{upcomingEvents.map(e => <div key={e.slug} className="rounded-3xl bg-white p-7"><h3 className="text-xl font-bold">{e.title}</h3><p className="mt-2 text-text-main/60">{e.date}</p><button onClick={() => go('eventDetail', e.slug)} className="mt-5 text-brand-accent">Read More</button></div>)}</div></section></>; }

function InfoCard({ title, paragraphs, actions }: { title: string; paragraphs: string[]; actions?: { label: string; href: string }[] }) {
  return (
    <div className="relative overflow-hidden rounded-[42px] bg-white p-8 shadow-[0_30px_90px_rgba(22,31,18,0.10)] ring-1 ring-black/5 md:p-12">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-brand-accent/10" />
      <div className="relative flex flex-col items-center justify-center gap-4 text-center md:flex-row md:text-left">
        <h2 className="color-flow-title font-serif text-4xl font-black leading-tight md:text-5xl">{title}</h2>
        {actions && <div className="flex flex-wrap items-center justify-center gap-3">{actions.map(a => <a key={a.label} href={a.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-5 py-3 text-sm font-black text-white shadow-xl transition hover:-translate-y-1"><Download className="h-4 w-4" />{a.label}</a>)}</div>}
      </div>
      <div className="relative mt-8 space-y-5 text-lg leading-9 text-text-main/65">{paragraphs.map(p => <p key={p}>{p}</p>)}</div>
    </div>
  );
}
function DataTable({ title, headers, rows }: { title: string; headers: string[]; rows: string[][] }) { return <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="color-flow-title mb-8 text-center font-serif text-4xl font-black md:text-5xl">{title}</h2><div className="overflow-hidden rounded-[34px] bg-white shadow-[0_24px_80px_rgba(22,31,18,0.10)] ring-1 ring-black/5"><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="bg-brand-primary text-white"><tr>{headers.map(h => <th key={h} className="px-6 py-5">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i} className="border-b border-black/5 transition hover:bg-brand-accent/5">{r.map((c, j) => <td key={j} className="px-6 py-5 text-text-main/70">{c || '—'}</td>)}</tr>)}</tbody></table></div></div></section>; }

function SignupPage() {
  return (
    <>
      <PageHero title="Plan Your Nagaland Trip" subtitle="Tell us your travel style and we’ll help you shape a beautiful, culture-rich journey across Nagaland." icon={<MapPin />} />
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#f7fff3_0%,#ffffff_45%,#eef8ff_100%)] px-4 py-16 md:px-6 md:py-24">
        <div className="absolute left-[-120px] top-10 h-80 w-80 rounded-full bg-brand-accent/15 blur-[90px]" />
        <div className="absolute right-[-120px] bottom-10 h-80 w-80 rounded-full bg-[#5b8cff]/12 blur-[90px]" />
        <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-[38px] bg-white/80 p-8 shadow-[0_32px_100px_rgba(18,40,20,.12)] ring-1 ring-white/70 backdrop-blur-xl md:p-12">
            <p className="text-[11px] font-black uppercase tracking-[0.35em] text-brand-accent">Trip Signup</p>
            <h2 className="color-flow-title mt-3 font-serif text-4xl font-black leading-tight md:text-6xl">Start Planning Your Trip</h2>
            <p className="mt-5 text-base leading-8 text-text-main/62">Share a few details and the tourism team can guide you with destinations, permits, stays, festivals and local travel support.</p>
            <div className="mt-8 grid gap-4 text-sm font-bold text-text-main/65">
              <p>✓ Destination and festival guidance</p>
              <p>✓ Entry permit and travel support</p>
              <p>✓ Village, homestay and operator suggestions</p>
            </div>
          </div>
          <form className="rounded-[38px] bg-white p-6 shadow-[0_34px_110px_rgba(18,40,20,.14)] ring-1 ring-black/5 md:p-9">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl bg-[#f5f8f3] px-5 py-4 text-sm outline-none ring-1 ring-black/5 focus:ring-brand-accent" placeholder="Full name" />
              <input className="rounded-2xl bg-[#f5f8f3] px-5 py-4 text-sm outline-none ring-1 ring-black/5 focus:ring-brand-accent" placeholder="Phone number" />
              <input className="rounded-2xl bg-[#f5f8f3] px-5 py-4 text-sm outline-none ring-1 ring-black/5 focus:ring-brand-accent md:col-span-2" placeholder="Email address" />
              <input className="rounded-2xl bg-[#f5f8f3] px-5 py-4 text-sm outline-none ring-1 ring-black/5 focus:ring-brand-accent" placeholder="Travel month" />
              <input className="rounded-2xl bg-[#f5f8f3] px-5 py-4 text-sm outline-none ring-1 ring-black/5 focus:ring-brand-accent" placeholder="No. of travellers" />
              <textarea className="min-h-36 rounded-2xl bg-[#f5f8f3] px-5 py-4 text-sm outline-none ring-1 ring-black/5 focus:ring-brand-accent md:col-span-2" placeholder="What kind of trip are you planning?" />
            </div>
            <button type="button" className="mt-6 w-full rounded-full bg-brand-accent px-8 py-4 text-sm font-black text-white shadow-[0_18px_45px_rgba(66,181,73,.35)] transition hover:-translate-y-1 hover:bg-brand-primary">Submit Trip Request</button>
          </form>
        </div>
      </section>
    </>
  );
}

function Footer({ go }: { go: (p: PageKey) => void }) { 
  const links: [string, PageKey][] = [['Blog','blog'],['Downloads','downloads'],['News & Events','news'],['Video-Section','video'],['Nagaland Tourism Policy','policy'],['Site Policy','policy'],['Notifications','news'],['Contact','contact']]; 
  return (
    <footer className="relative overflow-hidden bg-[#0a0d09] text-white">
      <section className="relative overflow-hidden px-6 py-24 text-center">
        <Img src={img.fallback1} alt="Nagaland travel landscape" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-[#0a0d09]" />
        <div className="relative mx-auto max-w-4xl">
          <h2 className="font-serif text-4xl font-black leading-tight text-white drop-shadow-2xl md:text-6xl">Ready to Explore Nagaland?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-7 text-white/85 md:text-base">Plan your perfect trip to experience natural beauty, rich culture, and unforgettable village hospitality.</p>
          <button onClick={() => go('signup')} className="mt-8 rounded-full bg-[#42B549] px-8 py-4 text-sm font-black text-white shadow-[0_18px_45px_rgba(66,181,73,.35)] transition hover:-translate-y-1">Start Planning Your Trip</button>
        </div>
      </section>

      <div className="relative pt-20">
      <div className="absolute left-1/4 top-0 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-brand-primary/10 blur-[120px]" />
      <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] translate-y-1/2 rounded-full bg-brand-accent/5 blur-[100px]" />
      
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-8">
          <div>
            <h3 className="font-serif text-3xl font-bold tracking-tight">Tourism Nagaland</h3>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.3em] text-white/40">Government of Nagaland</p>
          </div>
          <p className="text-sm leading-relaxed text-white/50">Experience the vibrant culture and breathtaking landscapes of Nagaland, India's wild east where tradition meets adventure.</p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Search].map((Icon, i) => (
              <button key={i} className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-brand-accent">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-serif text-xl font-bold">Quick Links</h4>
          <div className="mt-8 grid gap-4">
            {links.map(l => (
              <button key={l[0]} onClick={()=>go(l[1])} className="group flex items-center text-left text-sm font-medium text-white/50 transition hover:text-white">
                <span className="mr-2 h-1 w-1 scale-0 rounded-full bg-brand-accent transition group-hover:scale-100" />
                {l[0]}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-serif text-xl font-bold">Portals</h4>
          <div className="mt-8 space-y-4 text-sm font-medium text-white/50">
            {['Ministry of Tourism', 'National Portal of India', 'Nagaland State Portal', 'Profile', 'Documentation'].map(p => (
              <p key={p} className="cursor-pointer transition hover:text-white hover:underline underline-offset-4">{p}</p>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-serif text-xl font-bold">Contact</h4>
          <div className="mt-8 space-y-6 text-sm leading-relaxed text-white/50">
            <div className="flex gap-3">
              <Phone size={16} className="shrink-0 text-brand-accent" />
              <span>+91 370 2243124</span>
            </div>
            <div className="flex gap-3">
              <Mail size={16} className="shrink-0 text-brand-accent" />
              <span className="break-all">nagalandtourisminfo@gmail.com</span>
            </div>
            <div className="flex gap-3">
              <MapPin size={16} className="shrink-0 text-brand-accent" />
              <span>Directorate of Tourism, Opp: Indoor Stadium, Kohima - 797001, Nagaland</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative border-t border-white/5 bg-white/[0.02] px-6 py-10 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-center text-xs font-medium text-white/30 md:text-left">
            © 2022 Tourism Nagaland : Government of Nagaland. All Rights Reserved.
          </p>
          <p className="text-center text-[10px] font-bold uppercase tracking-widest text-white/20">
            Designed by Dept. of IT & Communication
          </p>
        </div>
      </div>
      </div>
    </footer>
  ); 
}

export default App;
