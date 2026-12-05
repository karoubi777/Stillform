import redHeroImg from "../../assets/home/red-hero.jpg";
import blueHeroImg from "../../assets/home/blue-hero.jpg";

export type PromoBannerItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  mobileImage?: string;
  bgColor: string;
  to: string; // React Router catalog destination with category/special query
};

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: "summer",
    title: "Never-Ending Summer",
    subtitle: "Throwback Shirts & all-day dressed",
    image: "/images/homepage/promo/red.png",
    mobileImage: redHeroImg,
    bgColor: "#B82B3B",
    to: "/catalog?special=Summer+Offer",
  },
  {
    id: "sport",
    title: "The most famous sport brands",
    subtitle: "Get in gym essentials",
    image: "/images/homepage/promo/blue-dark.png",
    mobileImage: "/images/homepage/promo/blue-dark.png",
    bgColor: "#1D5159",
    to: "/catalog?category=Sport+%26+Outdoor",
  },
  {
    id: "special",
    title: "Weekly Flash & Special Offers",
    subtitle: "Extraordinary deals on seasonal picks",
    image: "/images/homepage/promo/pink.png",
    mobileImage: "/images/homepage/promo/pink.png",
    bgColor: "#D11FB5",
    to: "/catalog?special=Special+Offer",
  },
  {
    id: "bestsellers",
    title: "Best Lovin Sellers",
    subtitle: "Bikini & Poolside glam include",
    image: "/images/homepage/promo/blue.png",
    mobileImage: blueHeroImg,
    bgColor: "#0082CA",
    to: "/catalog?special=Top+100",
  },
];
