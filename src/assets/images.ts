// Image asset references for Kundu Holidays & Events
import kunduLogo from './images/Logo 1.png';
import heroKerala from './images/hero_kerala_1786714802884.jpg';
import heroHimalaya from './images/hero_himalaya_1786714824760.jpg';
import heroRajasthan from './images/hero_rajasthan_1786714840268.jpg';
import heroSundarban from './images/hero_sundarban_1786714860052.jpg';
import heroChardham from './images/hero_chardham_1786714885071.jpg';
import heroNepal from './images/hero_nepal_1786714900016.jpg';
import sundarbanIlishPoster from './images/sundarban_ilish_utsav_1786715865543.jpg';
import nepalDurgaPujaPoster from './images/nepal_durga_puja_offer_1786716179560.jpg';
import chardhamYatraPoster from './images/chardham_yatra_poster_1786716511212.jpg';
import himachalTourPoster from './images/himachal_tour_poster_1786716794140.jpg';
import rajasthanTourPoster from './images/rajasthan_tour_poster_1786717167700.jpg';
import keralaTourPoster from './images/kerala_tour_poster_1786717541017.jpg';
import manChardhamBg from './images/man_chardham_bg_1786844723775.jpg';
import aboutMissionBg from './images/about_mission_bg_1786845078352.jpg';
import aboutVisionBg from './images/about_vision_bg_1786845090342.jpg';
import serviceGroupBg from './images/service_group_bg_1786845102252.jpg';
import serviceHotelBg from './images/service_hotel_bg_1786845114595.jpg';
import serviceTransportBg from './images/service_transport_bg_1786845125756.jpg';

export const ASSETS = {
  logo: kunduLogo,
  aboutHeroBg: manChardhamBg,
  aboutMissionBg: aboutMissionBg,
  aboutVisionBg: aboutVisionBg,
  servicesBg: {
    domestic: heroHimalaya,
    international: heroNepal,
    pilgrimage: heroChardham,
    group: serviceGroupBg,
    hotel: serviceHotelBg,
    transport: serviceTransportBg,
  },
  destinations: {
    kerala: heroKerala,
    keralaTourPoster: keralaTourPoster,
    himachal: heroHimalaya,
    himachalTourPoster: himachalTourPoster,
    rajasthan: heroRajasthan,
    rajasthanTourPoster: rajasthanTourPoster,
    sundarban: heroSundarban,
    sundarbanIlishPoster: sundarbanIlishPoster,
    chardham: heroChardham,
    chardhamYatraPoster: chardhamYatraPoster,
    nepal: heroNepal,
    nepalDurgaPujaPoster: nepalDurgaPujaPoster,
  },
  heroSlides: [
    {
      id: 'kerala',
      image: heroKerala,
      title: 'Experience God’s Own Country',
      subtitle: 'Serene backwaters, tranquil houseboats, and lush emerald landscapes of Kerala.',
      destinationUrl: '/destinations/kerala',
      alt: 'Beautiful Kerala travel destination with traditional houseboat on emerald backwaters'
    },
    {
      id: 'himachal',
      image: heroHimalaya,
      title: 'Majestic Himalayan Escapes',
      subtitle: 'Snow-capped peaks, scenic pine valleys, and mountain adventures in Himachal Pradesh.',
      destinationUrl: '/destinations/himachal-pradesh',
      alt: 'Himachal Pradesh mountain landscape with snow peaks and pine forests'
    },
    {
      id: 'rajasthan',
      image: heroRajasthan,
      title: 'Royal Heritage of Rajasthan',
      subtitle: 'Magnificent palaces, grand desert forts, and vibrant royal Indian culture.',
      destinationUrl: '/destinations/rajasthan',
      alt: 'Rajasthan travel destination featuring royal heritage palace fortress'
    },
    {
      id: 'chardham',
      image: heroChardham,
      title: 'Spiritual Chardham Yatra',
      subtitle: 'Sacred mountain shrines, holy rivers, and peaceful pilgrimages across the Himalayas.',
      destinationUrl: '/destinations/chardham',
      alt: 'Chardham Himalayan pilgrimage sacred shrine and scenic mountain backdrop'
    },
    {
      id: 'sundarban',
      image: heroSundarban,
      title: 'Untamed Wilderness of Sundarban',
      subtitle: 'World’s largest mangrove delta, serene river safaris, and exotic wildlife sanctuaries.',
      destinationUrl: '/destinations/sundarban',
      alt: 'Sundarban mangrove forest delta landscape with wooden safari boat'
    },
    {
      id: 'nepal',
      image: heroNepal,
      title: 'Mesmerizing Himalayan Kingdom of Nepal',
      subtitle: 'Ancient pagoda temples, spiritual serenity, and towering Himalayan panoramas.',
      destinationUrl: '/destinations/nepal',
      alt: 'Nepal Himalayan landscape with ancient temples and mountain peaks'
    }
  ]
};
