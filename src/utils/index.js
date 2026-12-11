import { FaBoxOpen, FaHome, FaShoppingCart, FaThList, FaUsers } from "react-icons/fa";
import { bannerImageOne } from "./constant";

export const bannerLists = [
    {
    id: 1,
    image: bannerImageOne,
    title: "Home Comfort",
    subtitle: "Living Room",
    description: "Upgrade your space with cozy and stylish sofas",
  },
  {
    id: 2,
    image: "https://embarkx.com/sample/placeholder.png",
    title: "Entertainment Hub",
    subtitle: "Smart TV",
    description: "Experience the latest in home entertainment",
  },
  {
    id: 3,
    image: "https://embarkx.com/sample/placeholder.png",
    title: "Playful Picks",
    subtitle: "Kids' Clothing",
    description: "Bright and fun styles for kids, up to 20% off",
}




]


export const adminNavigation = [
  {
    name: "Analitika",
    href: "/admin",
    icon: FaHome,
    current: true
  },{
    name: "Povijest kupnji",
    href: "/admin/orders",
    icon: FaShoppingCart,
    current: true
  },{
    name: "Izvedbe",
    href: "/admin/performances",
    icon: FaBoxOpen,
  },{
    name: "Predstave",
    href: "/admin/shows",
    icon: FaThList,
  },
  {
    name: "Korisnici",
    href: "/admin/users",
    icon: FaUsers,
  },
  
]