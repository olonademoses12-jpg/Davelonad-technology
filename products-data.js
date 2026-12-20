/**
 * Davelonad Technology - Centralized Storefront Configuration & Product Catalog
 * Prices are requested live in WhatsApp chat (09058202391) with full device specs pre-filled.
 */

window.DAVELONAD_CONFIG = {
    brandName: "Davelonad Technology",
    phoneDisplay: "09058202391",
    phoneIntl: "+2349058202391",
    whatsappNumber: "2349058202391",
    location: "Ikeja, Lagos, Nigeria",
    hours: "Mon – Sat: 8:30 AM – 6:30 PM",
    founder: "Olonade David Oluwapelumi",
    designer: "Moses Olonade"
};

window.DAVELONAD_CATEGORIES = [
    { id: "all", label: "All Products", icon: "fa-border-all", description: "Browse all flagship smartphones, top laptops, and verified tech accessories." },
    { id: "smartphones", label: "Smartphones", icon: "fa-mobile-screen-button", description: "Latest iPhones, Samsung Galaxy flagships, and top Android camera & battery powerhouses." },
    { id: "laptops", label: "Laptops", icon: "fa-laptop", description: "2026's best laptops from Apple, Dell, Lenovo, Asus, and HP for work, study, and creators." },
    { id: "tablets", label: "Tablets", icon: "fa-tablet-screen-button", description: "Portable powerhouses for note-taking, media, and remote productivity." },
    { id: "accessories", label: "Computer Accessories", icon: "fa-keyboard", description: "Ergonomic mice and mechanical keyboards built to upgrade your desk." },
    { id: "smartwatches", label: "Smartwatches", icon: "fa-clock", description: "Smart wearables for health tracking, calls, and daily productivity." },
    { id: "audio", label: "Headphones & Earbuds", icon: "fa-headphones", description: "Studio wireless headphones and active noise-cancelling earbuds." },
    { id: "power", label: "Power Banks", icon: "fa-bolt", description: "High-capacity fast-charging power banks to keep your devices powered." }
];

window.DAVELONAD_SERVICES = [
    {
        id: "gadget-sales",
        title: "Premium Gadget Sales",
        icon: "fa-laptop",
        shortDesc: "Latest flagship smartphones and top-rated laptops sourced with transparent live pricing in WhatsApp chat.",
        highlights: ["100% authentic & quality-tested devices", "Live daily pricing via WhatsApp", "Guidance choosing the right specs"]
    },
    {
        id: "mobile-accessories",
        title: "Mobile & Desk Accessories",
        icon: "fa-mobile-screen-button",
        shortDesc: "Essential everyday add-ons including wireless mice, mechanical keyboards, earbuds, and fast power banks.",
        highlights: ["Ergonomic mice & mechanical keyboards", "Active noise-cancelling earbuds", "High-capacity PD power banks"]
    },
    {
        id: "technical-support",
        title: "Technical Support & Setup",
        icon: "fa-screwdriver-wrench",
        shortDesc: "Hands-on diagnostics, OS setup, data migration, and troubleshooting to keep your devices running fast.",
        highlights: ["Hardware & software diagnostics", "Fresh OS setup & data transfer", "Performance optimization & tune-ups"]
    },
    {
        id: "workspace-solutions",
        title: "Smart Workspace Solutions",
        icon: "fa-network-wired",
        shortDesc: "Custom laptop, phone, and accessory bundles for remote professionals, students, and growing teams.",
        highlights: ["Custom laptop + accessory bundles", "Remote-work & study kit recommendations", "Bulk & office sourcing available"]
    }
];

window.DAVELONAD_PRODUCTS = [
    /* =======================================================
       5 LATEST IPHONES
       ======================================================= */
    {
        id: "phn-iphone-18-pro-max",
        name: "Apple iPhone 18 Pro Max",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Latest iPhones",
        price: null,
        badge: "Flagship",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/iphone-18-pro-max.jpg",
        shortDesc: "Apple A20 Pro chip, 6.9\" 120Hz LTPO OLED, triple 48MP variable-aperture cameras, and 34h+ battery.",
        description: "Apple's largest flagship featuring the A20 Pro chip on iOS 27, a 6.9-inch Super Retina XDR LTPO OLED display, triple 48MP rear cameras with variable-aperture main lens, 4K120 ProRes HDR video, and over 34 hours of tested battery life.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & OS", value: "Apple A20 Pro • iOS 27" },
            { label: "Display", value: "6.9\" Super Retina XDR 120Hz" },
            { label: "Camera", value: "Triple 48MP Variable-Aperture" },
            { label: "Standout", value: "34h+ Battery • 4K120 ProRes" }
        ]
    },
    {
        id: "phn-iphone-18-pro",
        name: "Apple iPhone 18 Pro",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Latest iPhones",
        price: null,
        badge: "Pro Compact",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-18-pro.jpg",
        shortDesc: "Apple A20 Pro chip, 6.3\" 120Hz OLED, triple 48MP Pro camera array with 5x telephoto.",
        description: "Compact pro-grade photography and video tools in a pocketable 6.3-inch frame, powered by the Apple A20 Pro chip, iOS 27, variable-aperture 48MP main sensor, and 5x optical telephoto.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & OS", value: "Apple A20 Pro • iOS 27" },
            { label: "Display", value: "6.3\" Super Retina XDR 120Hz" },
            { label: "Camera", value: "Triple 48MP + 5x Telephoto" },
            { label: "Standout", value: "Compact Pro Video & Photo" }
        ]
    },
    {
        id: "phn-iphone-duo",
        name: "Apple iPhone Duo",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Latest iPhones",
        price: null,
        badge: "Foldable",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/iphone-duo.jpg",
        shortDesc: "Apple's first book-style foldable OLED smartphone powered by A20-series silicon and iOS 27.",
        description: "Blends iPhone portability with iPad-style multitasking via a dual-screen book-style foldable OLED architecture, Apple A20-series chip, and multi-lens Fusion cameras optimized for folded and unfolded shooting.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & OS", value: "Apple A20-Series • iOS 27" },
            { label: "Display", value: "Book-Style Dual Foldable OLED" },
            { label: "Camera", value: "Multi-Lens Fusion System" },
            { label: "Standout", value: "Apple's First Foldable iPhone" }
        ]
    },
    {
        id: "phn-iphone-17",
        name: "Apple iPhone 17",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Latest iPhones",
        price: null,
        badge: "Best Seller",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-17.jpg",
        shortDesc: "Apple A19 (3nm), 6.3\" 120Hz ProMotion (3,000 nits), 256GB base storage, dual 48MP cameras.",
        description: "Brings 120Hz ProMotion and 256GB base storage to Apple's standard tier—paired with the A19 3nm chip, 8GB RAM, 3,000-nit OLED display, dual 48MP rear cameras, and an 18MP Center Stage front camera.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "Apple A19 (3nm) • 8GB • 256GB" },
            { label: "Display", value: "6.3\" 120Hz OLED (3,000 nits)" },
            { label: "Camera", value: "Dual 48MP + 18MP Center Stage" },
            { label: "Standout", value: "120Hz & 256GB Base Tier" }
        ]
    },
    {
        id: "phn-iphone-17e",
        name: "Apple iPhone 17e",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Latest iPhones",
        price: null,
        badge: "Value Entry",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-17e.jpg",
        shortDesc: "Apple A19 chip, 8GB RAM, 6.1\" OLED with Ceramic Shield 2, and 48MP Fusion camera.",
        description: "Entry-level gateway to Apple Intelligence and flagship A19 silicon at a lower price point, featuring a 6.1-inch Super Retina XDR OLED display with Ceramic Shield 2 and a 48MP Fusion camera with 2x optical-quality crop.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "Apple A19 • 8GB RAM" },
            { label: "Display", value: "6.1\" OLED • Ceramic Shield 2" },
            { label: "Camera", value: "48MP Fusion (2x Optical Crop)" },
            { label: "Standout", value: "Accessible Apple Intelligence" }
        ]
    },

    /* =======================================================
       5 LATEST SAMSUNG GALAXY PHONES
       ======================================================= */
    {
        id: "phn-galaxy-s26-ultra",
        name: "Samsung Galaxy S26 Ultra",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Ultra Flagship",
        inStock: true,
        featured: true,
        imageFrame: "light",
        image: "images/products/galaxy-s26-ultra.jpg",
        shortDesc: "Snapdragon 8 Elite Gen 5, 6.9\" Privacy Display, 200MP f/1.4 quad camera, and integrated S Pen.",
        description: "Samsung's flagship powerhouse featuring Snapdragon 8 Elite Gen 5 for Galaxy, 12GB–16GB RAM, a 6.9-inch Dynamic AMOLED 2X (120Hz) with built-in Privacy Display, 200MP f/1.4 + 50MP ultrawide + 50MP 5x telephoto (100x Space Zoom), 5,000mAh battery, Super Fast Charging 3.0, and integrated S Pen.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 • 12–16GB" },
            { label: "Display", value: "6.9\" AMOLED 2X • Privacy Display" },
            { label: "Camera", value: "200MP f/1.4 + 50MP 5x (100x)" },
            { label: "Battery & Extras", value: "5,000mAh • S Pen • SFC 3.0" }
        ]
    },
    {
        id: "phn-galaxy-s26-plus",
        name: "Samsung Galaxy S26+",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Popular",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-s26-plus.jpg",
        shortDesc: "6.7\" QHD+ 120Hz Dynamic AMOLED 2X, 12GB RAM, 50MP triple camera, and 4,900mAh battery.",
        description: "Large-screen Galaxy performance powered by Snapdragon 8 Elite Gen 5 or Exynos 2600 with 12GB RAM, 6.7-inch QHD+ 120Hz Dynamic AMOLED 2X display, 50MP/12MP/10MP 3x telephoto cameras, 4,900mAh battery, Galaxy AI, and 7 years of OS updates.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 / Exynos 2600 • 12GB" },
            { label: "Display", value: "6.7\" QHD+ AMOLED 2X (120Hz)" },
            { label: "Camera", value: "50MP + 12MP UW + 10MP 3x" },
            { label: "Battery & OS", value: "4,900mAh • 7 Yrs OS Updates" }
        ]
    },
    {
        id: "phn-galaxy-s26",
        name: "Samsung Galaxy S26",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Compact Flagship",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-s26.jpg",
        shortDesc: "Ultra-light 167g chassis, 6.3\" 120Hz Dynamic AMOLED 2X, 12GB RAM, and Samsung DeX.",
        description: "Pocket-friendly flagship packing Snapdragon 8 Elite Gen 5 or Exynos 2600, 12GB RAM, a 6.3-inch FHD+ 120Hz Dynamic AMOLED 2X screen, 50MP triple camera array, 4,300mAh battery, and full Samsung DeX support in a 167g frame.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 / Exynos 2600 • 12GB" },
            { label: "Display", value: "6.3\" FHD+ AMOLED 2X (120Hz)" },
            { label: "Camera", value: "50MP + 12MP UW + 10MP 3x" },
            { label: "Battery & Extras", value: "4,300mAh • 167g • DeX" }
        ]
    },
    {
        id: "phn-galaxy-z-fold-8",
        name: "Samsung Galaxy Z Fold 8",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Foldable Pro",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-z-fold-8.jpg",
        shortDesc: "8.0\" inner foldable AMOLED + 6.5\" cover screen, Snapdragon 8 Elite Gen 5, 16GB RAM, 200MP cam.",
        description: "Thinner, lighter book-style foldable combining an expansive 8.0-inch inner Dynamic AMOLED 2X and 6.5-inch cover screen with Snapdragon 8 Elite Gen 5, 16GB RAM, a 200MP main camera + ultrawide + 3x telephoto, and Galaxy AI multitasking.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 • 16GB RAM" },
            { label: "Display", value: "8.0\" Inner + 6.5\" Cover AMOLED" },
            { label: "Camera", value: "200MP Main + UW + 3x Tele" },
            { label: "Standout", value: "Ultra-Slim Foldable + Galaxy AI" }
        ]
    },
    {
        id: "phn-galaxy-z-flip-8",
        name: "Samsung Galaxy Z Flip 8",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Clamshell",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-z-flip-8.jpg",
        shortDesc: "6.7\" foldable AMOLED + 4.1\" interactive cover screen, 12GB RAM, and hands-free FlexCam.",
        description: "Compact clamshell foldable with flagship silicon, 12GB RAM, a 6.7-inch main AMOLED, large 4.1-inch interactive cover screen with Gemini & Galaxy AI widgets, and 50MP + 12MP FlexCam photography.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "Flagship Silicon • 12GB RAM" },
            { label: "Display", value: "6.7\" Main + 4.1\" Cover Screen" },
            { label: "Camera", value: "50MP + 12MP UW • FlexCam" },
            { label: "Standout", value: "Pocket Clamshell • Cover AI" }
        ]
    },

    /* =======================================================
       5 TOP COMPETITIVE ANDROID FLAGSHIPS
       ======================================================= */
    {
        id: "phn-pixel-11-pro",
        name: "Google Pixel 11 Pro",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Android Flagships",
        price: null,
        badge: "AI Camera",
        inStock: true,
        featured: true,
        imageFrame: "light",
        image: "images/products/google-pixel-11-pro.jpg",
        shortDesc: "Google Tensor G6, 16GB RAM, Android 17, 6.3\" Super Actua LTPO OLED, and 5x optical telephoto.",
        description: "Powered by Google Tensor G6 and 16GB RAM on Android 17, featuring a 6.3-inch Super Actua 1–120Hz LTPO OLED display, triple 50MP/48MP pro camera system with Magic Capture AI, PixelSnap magnetic accessories, and AirDrop-compatible Quick Share.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & OS", value: "Tensor G6 • 16GB • Android 17" },
            { label: "Display", value: "6.3\" Super Actua LTPO (1–120Hz)" },
            { label: "Camera", value: "Triple 50MP/48MP • 5x Optical" },
            { label: "Standout", value: "PixelSnap & Quick Share AI" }
        ]
    },
    {
        id: "phn-xiaomi-17-ultra",
        name: "Xiaomi 17 Ultra",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Android Flagships",
        price: null,
        badge: "Leica Optics",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/xiaomi-17-ultra.jpg",
        shortDesc: "Leica quad-camera with 1\" sensor & 200MP periscope, Snapdragon 8 Elite Gen 5, 6,000mAh battery.",
        description: "Co-engineered with Leica for DSLR-grade mobile optics—featuring a 1-inch main sensor, 200MP periscope telephoto, Snapdragon 8 Elite Gen 5, 16GB LPDDR5X RAM, 6.73-inch 2K 120Hz LTPO AMOLED, and a 6,000mAh silicon-carbon battery.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 • 16GB LPDDR5X" },
            { label: "Display", value: "6.73\" 2K LTPO AMOLED (120Hz)" },
            { label: "Camera", value: "Leica 1\" Main + 200MP Periscope" },
            { label: "Battery", value: "6,000mAh Fast Wired & Wireless" }
        ]
    },
    {
        id: "phn-oneplus-15",
        name: "OnePlus 15",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Android Flagships",
        price: null,
        badge: "7,300mAh Beast",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/oneplus-15.jpg",
        shortDesc: "7,300mAh multi-day battery + 100W+ SuperVOOC, SD 8 Elite Gen 5, up to 24GB RAM, Hasselblad cam.",
        description: "Endurance and speed champion featuring Snapdragon 8 Elite Gen 5, up to 16GB/24GB RAM, a 6.82-inch 2K BOE X2 LTPO OLED display, triple 50MP Hasselblad cameras, and a massive 7,300mAh battery with 100W+ SuperVOOC charging.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 • 16GB/24GB" },
            { label: "Display", value: "6.82\" 2K BOE X2 LTPO OLED" },
            { label: "Camera", value: "Triple 50MP Hasselblad Array" },
            { label: "Battery", value: "7,300mAh + 100W+ SuperVOOC" }
        ]
    },
    {
        id: "phn-oppo-find-x9-ultra",
        name: "Oppo Find X9 Ultra",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Android Flagships",
        price: null,
        badge: "Dual Periscope",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/oppo-find-x9-ultra.jpg",
        shortDesc: "Hasselblad quad-camera with dual periscope zoom, Snapdragon 8 Elite Gen 5, 7,050mAh battery.",
        description: "Built for unmatched portrait and zoom versatility with a Hasselblad dual-periscope quad-camera system, 6.82-inch QHD+ 120Hz LTPO AMOLED display, Snapdragon 8 Elite Gen 5, 16GB RAM, and a 7,050mAh battery.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 • 16GB RAM" },
            { label: "Display", value: "6.82\" QHD+ LTPO AMOLED (120Hz)" },
            { label: "Camera", value: "Hasselblad Dual-Periscope Quad" },
            { label: "Battery", value: "7,050mAh High-Capacity" }
        ]
    },
    {
        id: "phn-vivo-x300-ultra",
        name: "vivo X300 Ultra",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Android Flagships",
        price: null,
        badge: "ZEISS 200MP",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/vivo-x300-ultra.jpg",
        shortDesc: "ZEISS 200MP 35mm main + 200MP APO periscope telephoto, SD 8 Elite Gen 5, 6.82\" 2K E8 OLED.",
        description: "Cinema-grade photography flagship pairing a ZEISS-tuned 200MP 35mm primary lens and 200MP APO periscope telephoto with Snapdragon 8 Elite Gen 5, 16GB RAM, and a 6.82-inch 2K E8 LTPO AMOLED screen.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor & RAM", value: "SD 8 Elite Gen 5 • 16GB RAM" },
            { label: "Display", value: "6.82\" 2K E8 LTPO AMOLED" },
            { label: "Camera", value: "ZEISS 200MP 35mm + 200MP APO" },
            { label: "Standout", value: "Pro Cinema Optics & Zoom" }
        ]
    },

    /* =======================================================
       BEST 2026 LAPTOPS
       ======================================================= */
    {
        id: "lap-macbook-air-m5",
        name: "Apple MacBook Air 13\" / 15\" (M5)",
        category: "laptops",
        categoryLabel: "Laptops",
        price: null,
        badge: "Best Overall",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/macbook-air-m5.jpg",
        shortDesc: "Apple M5 silicon with Neural Engine, silent fanless chassis, Liquid Retina display, all-day battery.",
        description: "The gold-standard everyday laptop for students, developers, and executives—combining Apple's M5 chip, unified memory, crisp Liquid Retina color accuracy, and silent all-day battery life.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor", value: "Apple M5 + Neural Engine" },
            { label: "Display", value: "13.6\" / 15.3\" Liquid Retina" },
            { label: "Design", value: "Silent Fanless Aluminum" },
            { label: "Battery", value: "All-Day Endurance" }
        ]
    },
    {
        id: "lap-dell-xps-14",
        name: "Dell XPS 14 (2026 Edition)",
        category: "laptops",
        categoryLabel: "Laptops",
        price: null,
        badge: "Premium Windows",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/dell-xps-14.jpg",
        shortDesc: "Intel Core Ultra Series 3, virtually bezel-less InfinityEdge OLED touch display, 17h+ battery.",
        description: "Dell's flagship ultrabook pairing machined aluminum minimalism, capacitive function row, seamless glass touchpad, and Intel Core Ultra Series 3 processors with stunning OLED visuals.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor", value: "Intel Core Ultra Series 3" },
            { label: "Display", value: "14\" InfinityEdge OLED Touch" },
            { label: "Graphics", value: "Intel Arc / Discrete Options" },
            { label: "Battery", value: "Up to 17+ Hours" }
        ]
    },
    {
        id: "lap-thinkpad-x1-carbon",
        name: "Lenovo ThinkPad X1 Carbon Gen 14",
        category: "laptops",
        categoryLabel: "Laptops",
        price: null,
        badge: "Business King",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/thinkpad-x1-carbon.jpg",
        shortDesc: "Aura Edition enterprise ultrabook with Intel Core Ultra Series 3, Space Frame build, iconic keyboard.",
        description: "Built for traveling executives and engineers who demand military-grade durability, enterprise security, repairable Space Frame engineering, and the best keyboard in the industry.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor", value: "Intel Core Ultra Series 3" },
            { label: "Chassis", value: "Ultra-Light Carbon Space Frame" },
            { label: "Input", value: "Signature ThinkPad + TrackPoint" },
            { label: "Security", value: "Enterprise TPM + Biometrics" }
        ]
    },
    {
        id: "lap-asus-zenbook-s14",
        name: "Asus Zenbook S 14 OLED",
        category: "laptops",
        categoryLabel: "Laptops",
        price: null,
        badge: "Ultra-Slim OLED",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/asus-zenbook-s14.jpg",
        shortDesc: "Featherlight ultrabook featuring ASUS Lumina OLED display and all-day mobile battery efficiency.",
        description: "Incredibly thin, portable ultrabook crafted for effortless travel, vibrant color-accurate ASUS Lumina OLED visuals, and smooth Intel Core Ultra or Snapdragon X efficiency.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor", value: "Core Ultra / Snapdragon X" },
            { label: "Display", value: "14\" ASUS Lumina OLED" },
            { label: "Profile", value: "Ultra-Thin Portable Chassis" },
            { label: "Best For", value: "Travel, Study & Productivity" }
        ]
    },
    {
        id: "lap-asus-rog-zephyrus-g14",
        name: "Asus ROG Zephyrus G14",
        category: "laptops",
        categoryLabel: "Laptops",
        price: null,
        badge: "Creator & Gaming",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/asus-rog-zephyrus-g14.jpg",
        shortDesc: "CNC aluminum 14\" powerhouse with NVIDIA RTX graphics for 4K editing, 3D rendering, and gaming.",
        description: "Packs serious NVIDIA RTX dedicated graphics into a clean, compact aluminum chassis—giving creators, architects, and gamers workstation power without bulky weight.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Graphics", value: "NVIDIA GeForce RTX Series" },
            { label: "Display", value: "14\" High-Refresh ROG Nebula OLED" },
            { label: "Build", value: "CNC Machined Aluminum" },
            { label: "Best For", value: "Video Editing, 3D & Gaming" }
        ]
    },
    {
        id: "lap-hp-omnibook-ultra-14",
        name: "HP OmniBook Ultra 14",
        category: "laptops",
        categoryLabel: "Laptops",
        price: null,
        badge: "26h Battery",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/hp-omnibook-ultra-14.png",
        shortDesc: "Snapdragon X2 Elite or Intel Core Ultra Series 3, 14\" 2.8K 120Hz OLED, up to 26h battery.",
        description: "HP's sleek next-gen AI laptop built for multi-day battery life, crisp 2.8K 120Hz OLED visuals, and effortless productivity for modern professionals and students.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Processor", value: "Snapdragon X2 Elite / Core Ultra" },
            { label: "Display", value: "14\" 2.8K 120Hz OLED" },
            { label: "Battery", value: "Up to 26 Hours Optimized" },
            { label: "Best For", value: "All-Day Remote Work & Study" }
        ]
    },

    /* =======================================================
       TABLETS, ACCESSORIES, SMARTWATCHES, AUDIO & POWER
       (100% local verified product imagery)
       ======================================================= */
    {
        id: "tab-ipad-air-m2",
        name: "Apple iPad Air 11\" (M2)",
        category: "tablets",
        categoryLabel: "Tablets",
        price: null,
        badge: "Creator Pick",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/ipad-air-m2.jpg",
        shortDesc: "Slim all-screen Liquid Retina tablet powered by Apple M2 for study, sketching, and work.",
        description: "Supports Apple Pencil Pro and Magic Keyboard, making it effortless to sketch, edit documents, attend video calls, and stream anywhere.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Chipset", value: "Apple M2" },
            { label: "Storage", value: "128GB / 256GB" },
            { label: "Display", value: "11\" Liquid Retina" },
            { label: "Connectivity", value: "Wi-Fi 6E + USB-C" }
        ]
    },
    {
        id: "tab-galaxy-tab-s10-plus",
        name: "Samsung Galaxy Tab S10+",
        category: "tablets",
        categoryLabel: "Tablets",
        price: null,
        badge: "AMOLED + S Pen",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-tab-s10-plus.jpg",
        shortDesc: "12.4\" Dynamic AMOLED 2X anti-reflection display with S Pen included and Galaxy AI tools.",
        description: "Large-canvas Android productivity tablet featuring IP68 durability, quad speakers, Samsung DeX desktop mode, and bundled S Pen.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Display", value: "12.4\" Dynamic AMOLED 2X" },
            { label: "Memory / Storage", value: "12GB RAM • 256GB" },
            { label: "Stylus", value: "S Pen Included in Box" },
            { label: "Durability", value: "IP68 Armor Aluminum" }
        ]
    },
    {
        id: "acc-logitech-g305",
        name: "Logitech G305 Lightspeed Wireless",
        category: "accessories",
        categoryLabel: "Computer Accessories",
        price: null,
        badge: "Best Seller",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/logitech-mx-master-3s.jpg",
        shortDesc: "Lightweight HERO sensor wireless mouse with 12,000 DPI precision and 250-hour battery.",
        description: "Ultra-responsive 1ms Lightspeed wireless performance in a clean matte finish—built for fast office navigation, design, and gaming.",
        warranty: "6-Month Warranty",
        specs: [
            { label: "Sensor", value: "HERO 12,000 DPI" },
            { label: "Connectivity", value: "Lightspeed 1ms USB Wireless" },
            { label: "Battery", value: "Up to 250 Hours (1x AA)" },
            { label: "Weight", value: "99g Lightweight" }
        ]
    },
    {
        id: "acc-keychron-k8",
        name: "Keychron K8 Wireless Mechanical",
        category: "accessories",
        categoryLabel: "Computer Accessories",
        price: null,
        badge: "Top Rated",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/keychron-mechanical.jpg",
        shortDesc: "Tenkeyless wireless mechanical keyboard with macOS & Windows keycaps and USB-C.",
        description: "Crisp tactile mechanical switches, aluminum frame options, and multi-device Bluetooth pairing for laptops, tablets, and desktops.",
        warranty: "6-Month Warranty",
        specs: [
            { label: "Layout", value: "Tenkeyless (87 Keys)" },
            { label: "Compatibility", value: "macOS & Windows Keycaps" },
            { label: "Battery", value: "4,000mAh Rechargeable" },
            { label: "Connection", value: "Bluetooth 5.1 / USB-C" }
        ]
    },
    {
        id: "acc-usb-7port-hub",
        name: "7-Port SuperSpeed USB 3.0 Hub",
        category: "accessories",
        categoryLabel: "Computer Accessories",
        price: null,
        badge: "Desk Essential",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/usb-c-hub.jpg",
        shortDesc: "7 SuperSpeed USB 3.0 ports with individual power switches and LED status indicators.",
        description: "Expand your laptop ports cleanly for flash drives, external SSDs, card readers, and desktop peripherals with dedicated per-port switches.",
        warranty: "6-Month Warranty",
        specs: [
            { label: "Ports", value: "7x SuperSpeed USB 3.0" },
            { label: "Speed", value: "Up to 5Gbps Transfer" },
            { label: "Controls", value: "Individual On/Off Switches" },
            { label: "Compatibility", value: "Windows, macOS & Linux" }
        ]
    },
    {
        id: "wat-apple-ultra-2",
        name: "Apple Watch Ultra 2 (Titanium)",
        category: "smartwatches",
        categoryLabel: "Smartwatches",
        price: null,
        badge: "Flagship",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/apple-watch-ultra-2.jpg",
        shortDesc: "49mm aerospace titanium case, 3,000-nit sapphire display, dual-frequency GPS, and 36h+ battery.",
        description: "Built for endurance training and everyday professionals—featuring customizable Action button, precision GPS, and watchOS health insights.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Case", value: "49mm Aerospace Titanium" },
            { label: "Brightness", value: "Up to 3,000 Nits" },
            { label: "Water Resistance", value: "100m / EN13319" },
            { label: "Battery", value: "Up to 36 Hours" }
        ]
    },
    {
        id: "wat-apple-series-10",
        name: "Apple Watch Series 10",
        category: "smartwatches",
        categoryLabel: "Smartwatches",
        price: null,
        badge: "Popular",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/apple-watch-series-10.jpg",
        shortDesc: "Thinnest Apple Watch ever with wide-angle OLED screen, ECG, and fast charging.",
        description: "Crisp edge-to-edge display, sleep & heart-rate notifications, waterproof swim tracking, and fast 30-minute charge to 80%.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Display", value: "Wide-Angle Always-On OLED" },
            { label: "Health", value: "ECG, Heart Rate & Sleep" },
            { label: "Charging", value: "80% in ~30 Minutes" },
            { label: "Water Resistance", value: "50m Swimproof" }
        ]
    },
    {
        id: "wat-galaxy-watch-ultra",
        name: "Samsung Galaxy Watch Ultra",
        category: "smartwatches",
        categoryLabel: "Smartwatches",
        price: null,
        badge: "Android Pro",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-watch-ultra.jpg",
        shortDesc: "47mm titanium cushion frame, 10ATM water rating, dual-frequency GPS, and up to 100h battery.",
        description: "Built for Android and Galaxy flagships—combining sapphire glass protection, Galaxy AI energy scoring, and rugged multi-day endurance.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Build", value: "47mm Titanium + Sapphire" },
            { label: "Durability", value: "10ATM + IP68 + MIL-STD-810H" },
            { label: "Battery", value: "590mAh (Up to 100h Saver)" },
            { label: "Compatibility", value: "Android Wear OS" }
        ]
    },
    {
        id: "aud-sony-xm5",
        name: "Sony Wireless ANC Over-Ear",
        category: "audio",
        categoryLabel: "Headphones & Earbuds",
        price: null,
        badge: "Studio ANC",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/sony-wh-anc.jpg",
        shortDesc: "Active noise cancellation, 30-hour battery, plush earcups, and multipoint Bluetooth.",
        description: "Eliminate ambient noise during travel, commutes, and deep-focus work sessions with balanced acoustics and crisp call microphones.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Noise Control", value: "Adaptive Multi-Mic ANC" },
            { label: "Battery Life", value: "30 Hours Fast Charge" },
            { label: "Multipoint", value: "2 Devices Simultaneously" },
            { label: "Fit", value: "Cushioned Over-Ear" }
        ]
    },
    {
        id: "aud-airpods-pro",
        name: "Apple AirPods Pro (USB-C)",
        category: "audio",
        categoryLabel: "Headphones & Earbuds",
        price: null,
        badge: "Best Seller",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/airpods-pro-usbc.jpg",
        shortDesc: "Active noise cancellation, Adaptive Audio, Spatial Audio, and MagSafe USB-C charging case.",
        description: "Seamless Apple ecosystem pairing, Adaptive Transparency, and sweat/dust resistance for commuting, gym sessions, and calls.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Audio", value: "Active Noise Cancellation" },
            { label: "Listening Time", value: "Up to 30h with Case" },
            { label: "Case", value: "MagSafe USB-C" },
            { label: "Protection", value: "IP54 Sweat & Dust" }
        ]
    },
    {
        id: "pwr-anker-20k-pd",
        name: "Anker PowerCore Portable Bank",
        category: "power",
        categoryLabel: "Power Banks",
        price: null,
        badge: "Essential",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/anker-powerbank-20k.jpg",
        shortDesc: "Compact aluminum portable power bank with fast charging output and MultiProtect safety.",
        description: "Dependable backup power for smartphones and earbuds on the move, housed in a durable anodized aluminum shell.",
        warranty: "1-Year Warranty",
        specs: [
            { label: "Body", value: "Anodized Aluminum Shell" },
            { label: "Charging", value: "High-Speed USB Output" },
            { label: "Safety", value: "Surge & Temp Protection" },
            { label: "Portability", value: "Pocket Travel Size" }
        ]
    },
    {
        id: "pwr-multi-cable-kit",
        name: "Multi-Port Data & Charge Cable Kit",
        category: "power",
        categoryLabel: "Power Banks",
        price: null,
        badge: "Accessory Kit",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/gan-fast-charger.jpg",
        shortDesc: "Heavy-duty shielded USB charging and high-speed data transfer cables for phones & laptops.",
        description: "Reliable everyday cable pack tested for stable charging current and fast file transfers across workstations and adapters.",
        warranty: "6-Month Warranty",
        specs: [
            { label: "Function", value: "Fast Charge + Data Sync" },
            { label: "Shielding", value: "Reinforced Strain Relief" },
            { label: "Compatibility", value: "Adapters, Hubs & Laptops" },
            { label: "Pack", value: "Multi-Connector Set" }
        ]
    },
    {
        id: "phn-iphone-16",
        name: "Apple iPhone 16",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "iPhone 11–16 Series",
        price: null,
        badge: "Popular",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/iphone-16-placeholder.jpg",
        shortDesc: "Apple iPhone 16 available in multiple storage and color configurations.",
        description: "Contact Davelonad Technology for exact generation, storage, color, condition, and live availability.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "iPhone 16" },
            { label: "Storage", value: "Storage Options Available" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-iphone-15",
        name: "Apple iPhone 15",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "iPhone 11–16 Series",
        price: null,
        badge: "Great Value",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-15-placeholder.jpg",
        shortDesc: "Apple iPhone 15 available in multiple storage and color configurations.",
        description: "Contact Davelonad Technology for exact generation, storage, color, condition, and live availability.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "iPhone 15" },
            { label: "Storage", value: "Storage Options Available" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-iphone-14",
        name: "Apple iPhone 14",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "iPhone 11–16 Series",
        price: null,
        badge: "Reliable",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-14-placeholder.jpg",
        shortDesc: "Apple iPhone 14 available in multiple storage and color configurations.",
        description: "Contact Davelonad Technology for exact generation, storage, color, condition, and live availability.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "iPhone 14" },
            { label: "Storage", value: "Storage Options Available" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-iphone-13",
        name: "Apple iPhone 13",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "iPhone 11–16 Series",
        price: null,
        badge: "Value",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-13-placeholder.jpg",
        shortDesc: "Apple iPhone 13 available in multiple storage and color configurations.",
        description: "Contact Davelonad Technology for exact generation, storage, color, condition, and live availability.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "iPhone 13" },
            { label: "Storage", value: "Storage Options Available" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-iphone-12",
        name: "Apple iPhone 12",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "iPhone 11–16 Series",
        price: null,
        badge: "Entry Apple",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-12-placeholder.jpg",
        shortDesc: "Apple iPhone 12 available in multiple storage and color configurations.",
        description: "Contact Davelonad Technology for exact generation, storage, color, condition, and live availability.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "iPhone 12" },
            { label: "Storage", value: "Storage Options Available" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-iphone-11",
        name: "Apple iPhone 11",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "iPhone 11–16 Series",
        price: null,
        badge: "Budget",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/iphone-11-placeholder.jpg",
        shortDesc: "Apple iPhone 11 available in multiple storage and color configurations.",
        description: "Contact Davelonad Technology for exact generation, storage, color, condition, and live availability.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "iPhone 11" },
            { label: "Storage", value: "Storage Options Available" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-samsung-s25-ultra",
        name: "Samsung Galaxy S25 Ultra",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Galaxy Flagship",
        inStock: true,
        featured: true,
        imageFrame: "light",
        image: "images/products/galaxy-s25-ultra-placeholder.jpg",
        shortDesc: "Samsung Galaxy S25 Ultra available in selected storage and color options.",
        description: "Premium Galaxy flagship available by stock confirmation. Ask for exact storage, RAM, warranty, and live price.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "Galaxy S25 Ultra" },
            { label: "Memory", value: "Available Configurations" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "phn-samsung-s24-ultra",
        name: "Samsung Galaxy S24 Ultra",
        category: "smartphones",
        categoryLabel: "Smartphones",
        brandGroup: "Samsung Galaxy",
        price: null,
        badge: "Flagship",
        inStock: true,
        featured: false,
        imageFrame: "light",
        image: "images/products/galaxy-s24-ultra-placeholder.jpg",
        shortDesc: "Samsung Galaxy S24 Ultra available in selected storage and color options.",
        description: "Premium Galaxy flagship available by stock confirmation. Ask for exact storage, RAM, warranty, and live price.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Series", value: "Galaxy S24 Ultra" },
            { label: "Memory", value: "Available Configurations" },
            { label: "Condition", value: "Availability Confirmed Live" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "lap-macbook-pro-m4",
        name: "Apple MacBook Pro (M4)",
        category: "laptops",
        categoryLabel: "Laptops",
        brandGroup: "Apple MacBook",
        price: null,
        badge: "Pro",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/macbook-pro-m4-placeholder.jpg",
        shortDesc: "Apple MacBook Pro with M4-series performance, storage options, and Pro display choices.",
        description: "Available by configuration. Contact Davelonad Technology for screen size, processor, memory, storage, condition, and live quote.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Processor", value: "Apple M4 Series" },
            { label: "Memory", value: "Configuration Available" },
            { label: "Storage", value: "Configuration Available" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "lap-dell-inspiron-14",
        name: "Dell Inspiron 14",
        category: "laptops",
        categoryLabel: "Laptops",
        brandGroup: "Dell",
        price: null,
        badge: "Everyday",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/dell-inspiron-14-placeholder.jpg",
        shortDesc: "Reliable Dell Inspiron 14 options for school, office, and everyday productivity.",
        description: "Available by processor and configuration. Ask for exact model, RAM, SSD, display, condition, and live quote.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Processor", value: "Intel / AMD Options" },
            { label: "Memory", value: "Configuration Available" },
            { label: "Storage", value: "SSD Configuration Available" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "lap-hp-elitebook-840-g11",
        name: "HP EliteBook 840 G11",
        category: "laptops",
        categoryLabel: "Laptops",
        brandGroup: "HP",
        price: null,
        badge: "Business",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/hp-elitebook-840-placeholder.jpg",
        shortDesc: "HP EliteBook business laptop with strong security and professional productivity features.",
        description: "Available by processor and configuration. Ask for exact model, RAM, SSD, display, condition, and live quote.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Class", value: "Business Ultrabook" },
            { label: "Processor", value: "Intel Core Options" },
            { label: "Memory", value: "Configuration Available" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "lap-legion-5",
        name: "Lenovo Legion 5",
        category: "laptops",
        categoryLabel: "Laptops",
        brandGroup: "Lenovo",
        price: null,
        badge: "Gaming",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/lenovo-legion-5-placeholder.jpg",
        shortDesc: "Lenovo Legion 5 gaming laptops with configurable CPU, GPU, RAM, and storage.",
        description: "Available by processor and graphics configuration. Ask for exact screen, GPU, RAM, SSD, condition, and live quote.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Class", value: "Gaming / Creative" },
            { label: "Graphics", value: "Configuration Available" },
            { label: "Memory", value: "Configuration Available" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "pwr-romoss-20000",
        name: "ROMOSS 20,000mAh Power Bank",
        category: "power",
        categoryLabel: "Power Banks",
        brandGroup: "ROMOSS",
        price: null,
        badge: "High Capacity",
        inStock: true,
        featured: true,
        imageFrame: "dark",
        image: "images/products/romoss-20000-placeholder.jpg",
        shortDesc: "High-capacity ROMOSS power bank for multi-device charging and travel.",
        description: "Exact ROMOSS model and port specifications vary. Confirm output, cable support, capacity, and live price by WhatsApp.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Capacity", value: "20,000mAh" },
            { label: "Output", value: "Model-Specific USB / PD" },
            { label: "Use", value: "Phones, Tablets & Accessories" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "pwr-romoss-30000",
        name: "ROMOSS 30,000mAh Power Bank",
        category: "power",
        categoryLabel: "Power Banks",
        brandGroup: "ROMOSS",
        price: null,
        badge: "Extended Capacity",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/romoss-30000-placeholder.jpg",
        shortDesc: "Large-capacity ROMOSS power bank for extended charging away from mains power.",
        description: "Exact ROMOSS model and port specifications vary. Confirm output, cable support, capacity, and live price by WhatsApp.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Capacity", value: "30,000mAh" },
            { label: "Output", value: "Model-Specific USB / PD" },
            { label: "Use", value: "Phones, Tablets & Accessories" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    },
    {
        id: "pwr-romoss-65w",
        name: "ROMOSS 65W Fast-Charge Power Bank",
        category: "power",
        categoryLabel: "Power Banks",
        brandGroup: "ROMOSS",
        price: null,
        badge: "Laptop Ready",
        inStock: true,
        featured: false,
        imageFrame: "dark",
        image: "images/products/romoss-65w-placeholder.jpg",
        shortDesc: "ROMOSS high-output power bank for fast phone charging and compatible laptop topping-up.",
        description: "Laptop and fast-charge compatibility depends on the exact ROMOSS model and connector. Confirm power profile before ordering.",
        warranty: "Warranty Confirmed by Model",
        specs: [
            { label: "Fast Charge", value: "Up to 65W Output" },
            { label: "Compatibility", value: "Confirm Device & Connector" },
            { label: "Use", value: "Phones & Compatible Laptops" },
            { label: "Support", value: "WhatsApp Price & Stock" }
        ]
    }
];
