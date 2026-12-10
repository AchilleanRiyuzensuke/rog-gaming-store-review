
export type Product = {
  id: string;
  slug: string;
  name: string;
  series: string;
  modelNumber: string;
  processor: string;
  graphics: string;
  memory: string;
  memoryType: string;
  storage: string;
  display: string;
  displayResolution: string;
  displayType: string;
  refreshRate: string;
  battery: string;
  operatingSystem: string;
  weight: string;
  price: number;
  image: string;
  description: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "rog-scar-18",
    slug: "rog-strix-scar-18",
    name: "ROG Strix SCAR 18",
    series: "ROG Strix",
    modelNumber: "G835LXG-TQ518WSM",
    processor: "Intel Core Ultra 9 290HX Plus",
    graphics: "NVIDIA GeForce RTX 5090",
    memory: "64GB",
    memoryType: "DDR5-6400",
    storage: "2TB PCIe 4.0 SSD",
    display: "18-inch 4K ROG Nebula HDR",
    displayResolution: "3840 × 2400",
    displayType: "Mini LED",
    refreshRate: "240Hz",
    battery: "90Wh",
    operatingSystem: "Windows 11 Home",
    weight: "3.73 kg",
    price: 439995,
    image: "/images/laptops/rog-scar-18.png",
    description:
      "A flagship gaming laptop built for demanding games, high-performance workloads, and premium visuals.",
    featured: true,
  },
  {
    id: "rog-strix-g16",
    slug: "rog-strix-g16",
    name: "ROG Strix G16",
    series: "ROG Strix",
    modelNumber: "G615LM-TS346WSM",
    processor: "Intel Core Ultra 9 290HX Plus",
    graphics: "NVIDIA GeForce RTX 5060",
    memory: "16GB",
    memoryType: "DDR5-5600",
    storage: "1TB PCIe 4.0 SSD",
    display: "16-inch 2.5K ROG Nebula",
    displayResolution: "2560 × 1600",
    displayType: "IPS-level",
    refreshRate: "300Hz",
    battery: "90Wh",
    operatingSystem: "Windows 11 Home",
    weight: "2.65 kg",
    price: 189995,
    image: "/images/laptops/rog-strix-g16.png",
    description:
      "A powerful gaming laptop designed for fast-paced gaming, multitasking, and everyday performance.",
    featured: true,
  },
  {
    id: "rog-zephyrus-g14",
    slug: "rog-zephyrus-g14",
    name: "ROG Zephyrus G14",
    series: "ROG Zephyrus",
    modelNumber: "GA403GM-SY167WSM",
    processor: "AMD Ryzen AI 9 465",
    graphics: "NVIDIA GeForce RTX 5060",
    memory: "16GB",
    memoryType: "LPDDR5X-7500",
    storage: "512GB PCIe 4.0 SSD",
    display: "14-inch 3K ROG Nebula HDR",
    displayResolution: "2880 × 1800",
    displayType: "OLED",
    refreshRate: "120Hz",
    battery: "73Wh",
    operatingSystem: "Windows 11 Home",
    weight: "Check exact configuration",
    price: 174995,
    image: "/images/laptops/rog-zephyrus-g14.png",
    description:
      "A compact gaming laptop combining portable design, an OLED display, and capable gaming performance.",
    featured: true,
  },
  {
    id: "rog-zephyrus-g16",
    slug: "rog-zephyrus-g16",
    name: "ROG Zephyrus G16",
    series: "ROG Zephyrus",
    modelNumber: "GU606AR-TB061WSM",
    processor: "Intel Core Ultra 9 386H",
    graphics: "NVIDIA GeForce RTX 5070 Ti",
    memory: "32GB",
    memoryType: "LPDDR5X-8533",
    storage: "1TB PCIe 4.0 SSD",
    display: "16-inch 2.5K ROG Nebula HDR",
    displayResolution: "2560 × 1600",
    displayType: "OLED",
    refreshRate: "240Hz",
    battery: "90Wh",
    operatingSystem: "Windows 11 Home",
    weight: "1.95 kg",
    price: 289995,
    image: "/images/laptops/rog-zephyrus-g16.png",
    description:
      "A premium, slim gaming laptop with a high-refresh-rate OLED display and powerful graphics.",
    featured: true,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(price);
}
