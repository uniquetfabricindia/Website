import { Product, Order, CartItem, Address } from "@/types";

export const CATEGORIES = [
    { id: 'men', name: 'Men', href: '/shop/men', image: '/display_img/men.jpg' },
    { id: 'women', name: 'Women', href: '/shop/women', image: '/display_img/women.jpg' },
    { id: 'kids', name: 'Kids', href: '/shop/kids', image: '/display_img/kidgirl.jpg' },
];

export const INITIAL_MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Oversized Streetwear Tee',
        price: 999,
        originalPrice: 1999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop'
        ],
        category: 'Men',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['#1C1C1C', '#FFFFFF', '#7A7A7A'],
        isNew: true,
        description: 'Premium cotton oversized t-shirt with street style graphic print. Comfortable fit for all-day wear.',
        rating: 4.5,
        reviewCount: 28,
        inStock: true,
        popularity: 65
    },
    {
        id: '2',
        name: 'Vintage Wash Hoodie',
        price: 2499,
        originalPrice: 4999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1591047139829-d91aec96bcba?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop'],
        category: 'Women',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['#1C1C1C', '#8B0000'],
        isNew: false,
        description: 'Cozy vintage wash hoodie perfect for winter layering.',
        rating: 4.8,
        reviewCount: 85,
        inStock: true,
        popularity: 88
    },
    {
        id: '3',
        name: 'Cargo Joggers',
        price: 1499,
        originalPrice: 2999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1517438476312-10d79c077309?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1517438476312-10d79c077309?q=80&w=1000&auto=format&fit=crop'],
        category: 'Men',
        sizes: ['30', '32', '34', '36'],
        colors: ['#1C1C1C', '#7A7A7A'],
        isNew: true,
        description: 'Functional cargo joggers with multiple pockets.',
        rating: 4.2,
        reviewCount: 64,
        inStock: false,
        popularity: 78
    },
    {
        id: '4',
        name: 'Urban Utility Vest',
        price: 3499,
        originalPrice: 6999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1543084730-d137d1d24a69?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop'],
        category: 'Men',
        sizes: ['M', 'L', 'XL'],
        colors: ['#1C1C1C', '#7A7A7A'],
        isNew: true,
        description: 'Technical utility vest with modular pocket system. Engineered for urban exploration.',
        rating: 4.9,
        reviewCount: 28
    },
    {
        id: '5',
        name: 'Acid Wash Denim Jacket',
        price: 3999,
        originalPrice: 7999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop'],
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        colors: ['#8ba5c9', '#55657d'],
        isNew: false,
        description: 'Premium acid-wash denim jacket with oversized silhouette and custom metallic hardware.',
        rating: 4.7,
        reviewCount: 64
    },
    {
        id: '6',
        name: 'Miniature Hype Tee',
        price: 699,
        originalPrice: 1199,
        discount: 40,
        image: 'https://images.unsplash.com/photo-1622243503549-063a5658097b?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1519457431-7571f55b13d4?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1622243503549-063a5658097b?q=80&w=1000&auto=format&fit=crop'],
        category: 'Kids',
        sizes: ['2Y', '4Y', '6Y', '8Y'],
        colors: ['#FFFFFF', '#1C1C1C', '#FFE8A1'],
        isNew: true,
        description: 'Street-ready cotton tee for the next generation of hypebeasts.',
        rating: 4.4,
        reviewCount: 15
    },
    {
        id: '7',
        name: 'Graphite Tech Shell',
        price: 5499,
        originalPrice: 9999,
        discount: 45,
        image: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=1000&auto=format&fit=crop'],
        category: 'Men',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['#303030', '#121212'],
        isNew: false,
        description: 'Weather-resistant technical shell with taped seams and breathable interior membrane.',
        rating: 5.0,
        reviewCount: 42
    },
    {
        id: '8',
        name: 'Cyber Noir Cargo Skirt',
        price: 2199,
        originalPrice: 4299,
        discount: 48,
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop'],
        category: 'Women',
        sizes: ['24', '26', '28'],
        colors: ['#000000', '#222222'],
        isNew: true,
        description: 'Industrial-inspired cargo skirt with detachable pockets and adjustable nylon straps.',
        rating: 4.6,
        reviewCount: 37
    },
    {
        id: '9',
        name: 'Junior Pilot Parka',
        price: 2499,
        originalPrice: 4999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1601054704854-1a2e79dea4d3?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1601054704854-1a2e79dea4d3?q=80&w=1000&auto=format&fit=crop'],
        category: 'Kids',
        sizes: ['4Y', '6Y', '8Y', '10Y'],
        colors: ['#4b5320', '#1a1a1a'],
        isNew: true,
        description: 'Miniature version of our signature pilot parka. Heavyweight warmth with urban flair.',
        rating: 4.9,
        reviewCount: 12
    },
    {
        id: '10',
        name: 'Monolith Woven Joggers',
        price: 2999,
        originalPrice: 5999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop'],
        category: 'Men',
        sizes: ['30', '32', '34'],
        colors: ['#2e2e2e', '#000000'],
        isNew: false,
        description: 'Textured woven joggers with anatomical knee construction for maximum mobility.',
        rating: 4.3,
        reviewCount: 89
    },
    {
        id: '11',
        name: 'Zenith Puffer Gilet',
        price: 3499,
        originalPrice: 6999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1591047139829-d91aec96bcba?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'],
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        colors: ['#ece7e1', '#d1ccc0'],
        isNew: true,
        description: 'Sleek, high-loft puffer gilet with water-resistant finish and hidden pocket detailing.',
        rating: 4.8,
        reviewCount: 31
    },
    {
        id: '12',
        name: 'Tiny Titan Hooded Windbreaker',
        price: 1899,
        originalPrice: 3499,
        discount: 45,
        image: 'https://images.unsplash.com/photo-1519233940173-100234ac6c0f?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1622243503549-063a5658097b?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1519233940173-100234ac6c0f?q=80&w=1000&auto=format&fit=crop'],
        category: 'Kids',
        sizes: ['6Y', '8Y', '10Y', '12Y'],
        colors: ['#1C1C1C', '#B22222'],
        isNew: false,
        description: 'Lightweight, durable windbreaker for active juniors. Essential for transition weather.',
        rating: 4.6,
        reviewCount: 22
    },
    {
        id: '13',
        name: 'Ghost Knit Oversized Jumper',
        price: 4999,
        originalPrice: 8999,
        discount: 44,
        image: 'https://images.unsplash.com/photo-1610664914448-70111f9bf349?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1610664914448-70111f9bf349?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1610664914448-70111f9bf349?q=80&w=1000&auto=format&fit=crop'],
        category: 'Men',
        sizes: ['M', 'L', 'XL'],
        colors: ['#f4f4f5', '#a1a1aa'],
        isNew: true,
        description: 'Heavyweight loopback knit jumper with dropped shoulders and distressed hems.',
        rating: 4.9,
        reviewCount: 19
    },
    {
        id: '14',
        name: 'Vanguard Cargo Trousers',
        price: 4499,
        originalPrice: 8999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop'],
        category: 'Men',
        sizes: ['30', '32', '34', '36'],
        colors: ['#000000', '#2d3436'],
        isNew: true,
        description: 'Combat-inspired trousers featuring military-grade ripstop fabric and 12-pocket configuration.',
        rating: 4.8,
        reviewCount: 56
    },
    {
        id: '15',
        name: 'Neo-Tokyo Oversized Hoodie',
        price: 5999,
        originalPrice: 11999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop'],
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        colors: ['#000000', '#1a1a1a'],
        isNew: true,
        description: 'Cyberpunk-inspired hoodie with high-gloss graphic prints and extended sleeve cuffs.',
        rating: 5.0,
        reviewCount: 33
    }
];

// Programmatic Generation for Performance Testing (500+ items)
const generateMockProducts = (count: number): Product[] => {
    const categories = ['Men', 'Women', 'Kids'];
    const names = [
        'Urban', 'Cyber', 'Vintage', 'Neo', 'Ghost', 'Vanguard', 'Monolith', 'Zenith',
        'Technical', 'Refined', 'Archive', 'Signature', 'Elite', 'Boutique', 'Nomad'
    ];
    const types = [
        'Tee', 'Hoodie', 'Joggers', 'Shell', 'Parka', 'Gilet', 'Trousers', 'Jumper',
        'Cargo', 'Denim', 'Utility', 'Vest', 'Windbreaker', 'Bomber', 'Shorts'
    ];

    // Women's Specific Data Pools
    const w_collections = ['Summer 24', 'Winter Icons', 'Essentials', 'Runway Edit', 'Street Luxe'];
    const w_dressStyles = ['A-Line', 'Bodycon', 'Maxi', 'Midi', 'Mini', 'Wrap', 'Slip'];
    const w_patterns = ['Solid', 'Floral', 'Striped', 'Checked', 'Abstract', 'Geometric', 'Animal Print'];
    const w_brands = ['Unique-T Studio', 'Zara', 'H&M', 'Mango', 'Urbanic', 'Vero Moda', 'Only']; // Mock Brands
    const w_fabrics = ['Cotton', 'Polyester', 'Silk', 'Linen', 'Denim', 'Wool', 'Viscose', 'Blends'];
    const w_fits = ['Regular', 'Slim', 'Oversized', 'Relaxed', 'Skinny', 'Loose'];
    const w_lengths = ['Cropped', 'Regular', 'Long', 'Maxi', 'Mini', 'Midi'];
    const w_occasions = ['Casual', 'Formal', 'Party', 'Workwear', 'Vacation', 'Loungewear'];
    const w_waistRises = ['High Rise', 'Mid Rise', 'Low Rise'];
    const w_sleeves = ['Sleeveless', 'Short Sleeve', 'Long Sleeve', '3/4 Sleeve', 'Cap Sleeve'];
    const w_productTypes = ['Dress', 'Top', 'Bottom', 'Outerwear', 'Jumpsuit', 'Set'];

    // Men's Specific Data Pools
    const m_brands = ['Unique-T Studio', 'Nike', 'Adidas', 'Puma', 'Levis', 'Jack & Jones', 'US Polo Assn'];
    const m_productTypes = ['T-Shirt', 'Shirt', 'Jeans', 'Trousers', 'Shorts', 'Jackets', 'Blazers', 'Suits'];
    const m_fabrics = ['Cotton', 'Polyester', 'Linen', 'Denim', 'Wool', 'Blends'];
    const m_patterns = ['Solid', 'Striped', 'Checked', 'Printed', 'Graphic', 'Colorblock'];
    const m_necks = ['Round Neck', 'V-Neck', 'Polo', 'Mandarin', 'Hooded', 'High Neck'];
    const m_sleeves = ['Short Sleeve', 'Long Sleeve', 'Sleeveless', 'Half Sleeve'];
    const m_occasions = ['Casual', 'Formal', 'Sportswear', 'Party', 'Loungewear'];
    const m_waistRises = ['Mid Rise', 'Low Rise', 'High Rise'];
    const m_fits = ['Regular', 'Slim', 'Oversized', 'Skinny', 'Tapered', 'Relaxed'];

    // Kids' Specific Data Pools
    const k_brands = ['H&M Kids', 'Zara Kids', 'Mothercare', 'Gini & Jony', 'Allen Solly Junior', 'Gap Kids', 'United Colors of Benetton'];
    const k_productTypes = ['T-Shirt', 'Shirt', 'Jeans', 'Trousers', 'Shorts', 'Jackets', 'Dresses', 'Skirts', 'Sets', 'Pyjamas'];
    const k_fabrics = ['Cotton', 'Denim', 'Fleece', 'Wool', 'Blends', 'Jersey'];
    const k_patterns = ['Cartoon', 'Animal', 'Printed', 'Solid', 'Striped', 'Polka Dot', 'Graphic'];
    const k_necks = ['Round Neck', 'V-Neck', 'Polo', 'Hooded', 'Collared'];
    const k_sleeves = ['Short Sleeve', 'Long Sleeve', 'Sleeveless', 'Cap Sleeve'];
    const k_occasions = ['Playtime', 'Party', 'Casual', 'School', 'Sportswear'];
    const k_waistRises = ['Mid Rise', 'Regular Waist', 'Elastic Waist'];
    const k_fits = ['Regular', 'Relaxed', 'Slim', 'Loose'];

    const imageCollections = {
        'Men': [
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a',
            'https://images.unsplash.com/photo-1517438476312-10d79c077309',
            'https://images.unsplash.com/photo-1523381210434-271e8be1f52b',
            'https://images.unsplash.com/photo-1543084730-d137d1d24a69'
        ],
        'Women': [
            'https://images.unsplash.com/photo-1556905055-8f358a7a47b2',
            'https://images.unsplash.com/photo-1509631179647-0177331693ae',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f',
            'https://images.unsplash.com/photo-1594938298603-c8148c4dae35',
            'https://images.unsplash.com/photo-1554412933-514a83d2f3c8'
        ],
        'Kids': [
            'https://images.unsplash.com/photo-1622243503549-063a5658097b',
            'https://images.unsplash.com/photo-1601054704854-1a2e79dea4d3',
            'https://images.unsplash.com/photo-1519233940173-100234ac6c0f',
            'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1',
            'https://images.unsplash.com/photo-1519457431-7571f55b13d4'
        ]
    };

    const extraProducts: Product[] = [];
    for (let i = 20; i <= count + 19; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const nameText = `${names[Math.floor(Math.random() * names.length)]} ${types[Math.floor(Math.random() * types.length)]}`;
        const name = `${nameText} Arc-${i.toString().padStart(3, '0')}`;
        const basePrice = Math.floor(Math.random() * 8000) + 1200;
        const discount = Math.random() > 0.7 ? Math.floor(Math.random() * 40) + 10 : 0;
        const price = Math.floor(basePrice * (1 - discount / 100));
        const inStock = Math.random() > 0.2; // 80% in stock
        const popularity = Math.floor(Math.random() * 100);

        const catImages = imageCollections[category as keyof typeof imageCollections];
        const randomImgBase = catImages[Math.floor(Math.random() * catImages.length)];

        // Assign Gender Specific Filters
        const isWomen = category === 'Women';
        const isMen = category === 'Men';
        const isKids = category === 'Kids';

        const exclusiveOnline = isWomen ? Math.random() > 0.7 : undefined;
        const collection = isWomen ? w_collections[Math.floor(Math.random() * w_collections.length)] : undefined;
        const dressStyle = isWomen ? w_dressStyles[Math.floor(Math.random() * w_dressStyles.length)] : undefined;

        // Shared but gender-specific pools
        const pattern = isWomen ? w_patterns[Math.floor(Math.random() * w_patterns.length)] : (isMen ? m_patterns[Math.floor(Math.random() * m_patterns.length)] : (isKids ? k_patterns[Math.floor(Math.random() * k_patterns.length)] : undefined));
        const brand = isWomen ? w_brands[Math.floor(Math.random() * w_brands.length)] : (isMen ? m_brands[Math.floor(Math.random() * m_brands.length)] : (isKids ? k_brands[Math.floor(Math.random() * k_brands.length)] : undefined));
        const productType = isWomen ? w_productTypes[Math.floor(Math.random() * w_productTypes.length)] : (isMen ? m_productTypes[Math.floor(Math.random() * m_productTypes.length)] : (isKids ? k_productTypes[Math.floor(Math.random() * k_productTypes.length)] : undefined));
        const fabric = isWomen ? w_fabrics[Math.floor(Math.random() * w_fabrics.length)] : (isMen ? m_fabrics[Math.floor(Math.random() * m_fabrics.length)] : (isKids ? k_fabrics[Math.floor(Math.random() * k_fabrics.length)] : undefined));
        const fit = isWomen ? w_fits[Math.floor(Math.random() * w_fits.length)] : (isMen ? m_fits[Math.floor(Math.random() * m_fits.length)] : (isKids ? k_fits[Math.floor(Math.random() * k_fits.length)] : undefined));
        const occasion = isWomen ? w_occasions[Math.floor(Math.random() * w_occasions.length)] : (isMen ? m_occasions[Math.floor(Math.random() * m_occasions.length)] : (isKids ? k_occasions[Math.floor(Math.random() * k_occasions.length)] : undefined));
        const waistRise = isWomen ? w_waistRises[Math.floor(Math.random() * w_waistRises.length)] : (isMen ? m_waistRises[Math.floor(Math.random() * m_waistRises.length)] : (isKids ? k_waistRises[Math.floor(Math.random() * k_waistRises.length)] : undefined));
        const sleeves = isWomen ? w_sleeves[Math.floor(Math.random() * w_sleeves.length)] : (isMen ? m_sleeves[Math.floor(Math.random() * m_sleeves.length)] : (isKids ? k_sleeves[Math.floor(Math.random() * k_sleeves.length)] : undefined));

        // Men & Kids specific (neck)
        const neck = isMen ? m_necks[Math.floor(Math.random() * m_necks.length)] : (isKids ? k_necks[Math.floor(Math.random() * k_necks.length)] : undefined);
        // Women specific (Length is mostly women, though men have length in trousers... keep for women now or share if needed. Assuming women for now as prior code)
        const length = isWomen ? w_lengths[Math.floor(Math.random() * w_lengths.length)] : undefined;

        extraProducts.push({
            id: i.toString(),
            name: name,
            price: price,
            originalPrice: basePrice,
            discount: discount,
            image: `${randomImgBase}?q=80&w=1000&auto=format&fit=crop`,
            hoverImage: `${randomImgBase}?q=80&w=1001&auto=format&fit=crop`,
            images: [`${randomImgBase}?q=80&w=1000&auto=format&fit=crop`],
            category: category,
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['#000000', '#FFFFFF', '#808080', '#303030'],
            isNew: Math.random() > 0.8,
            description: `Premium ${category} apparel from our latest technical series. Crafted for performance and urban style.`,
            rating: parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1)),
            reviewCount: Math.floor(Math.random() * 200) + 5,
            addedDate: new Date(Date.now() - Math.floor(Math.random() * 10) * 24 * 60 * 60 * 1000),

            // Women's Specific Fields
            exclusiveOnline,
            collection,
            dressStyle,
            pattern,
            brand,
            productType,
            fabric,
            fit,
            length,
            occasion,
            waistRise,
            sleeves,
            neck,
            inStock,
            popularity
        });
    }
    return extraProducts;
};

export const MOCK_PRODUCTS: Product[] = [
    ...INITIAL_MOCK_PRODUCTS,
    ...generateMockProducts(485)
];

export const MOCK_ADDRESS: Address = {
    id: 'addr_1',
    label: 'Home',
    name: 'Harsh User',
    street: '123 Fashion Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400001',
    country: 'India',
    phone: '+91 9876543210',
    email: 'user@example.com',
    isDefault: true
};

const TODAY_DATE = new Date();
const THREE_DAYS_AGO = new Date();
THREE_DAYS_AGO.setDate(TODAY_DATE.getDate() - 3);

const TEN_DAYS_AGO = new Date();
TEN_DAYS_AGO.setDate(TODAY_DATE.getDate() - 10);

const FIFTEEN_DAYS_AGO = new Date();
FIFTEEN_DAYS_AGO.setDate(TODAY_DATE.getDate() - 15);

export const MOCK_ORDERS: Order[] = [
    {
        id: 'ORD-ELIGIBLE-001',
        items: [
            { ...INITIAL_MOCK_PRODUCTS[0], quantity: 1, selectedSize: 'L', selectedColor: '#1C1C1C' }
        ],
        total: 999,
        status: 'Delivered',
        date: FIFTEEN_DAYS_AGO.toISOString(),
        trackingNumber: 'TRK123456789',
        address: MOCK_ADDRESS,
        paymentMethod: 'upi',
        paymentStatus: 'Completed',
        statusHistory: [
            { status: 'Confirmed', date: FIFTEEN_DAYS_AGO.toISOString(), message: 'Order Confirmed' },
            { status: 'Shipped', date: TEN_DAYS_AGO.toISOString(), message: 'Order Shipped' },
            { status: 'Delivered', date: THREE_DAYS_AGO.toISOString(), message: 'Delivered to recipient' }
        ]
    },
    {
        id: 'ORD-EXPIRED-001',
        items: [
            { ...INITIAL_MOCK_PRODUCTS[1], quantity: 1, selectedSize: 'S', selectedColor: '#8B0000' }
        ],
        total: 2499,
        status: 'Delivered',
        date: '2023-01-01T10:00:00Z',
        trackingNumber: 'TRK987654321',
        address: MOCK_ADDRESS,
        paymentMethod: 'card',
        paymentStatus: 'Completed',
        statusHistory: [
            { status: 'Confirmed', date: '2023-01-01T10:00:00Z', message: 'Order Confirmed' },
            { status: 'Delivered', date: TEN_DAYS_AGO.toISOString(), message: 'Delivered to recipient' }
        ]
    },
    {
        id: 'ORD-PENDING-001',
        items: [
            { ...INITIAL_MOCK_PRODUCTS[2], quantity: 2, selectedSize: '32', selectedColor: '#1C1C1C' }
        ],
        total: 2998,
        status: 'Processing',
        date: TODAY_DATE.toISOString(),
        trackingNumber: 'TRK-PENDING',
        address: MOCK_ADDRESS,
        paymentMethod: 'cod',
        paymentStatus: 'Pending',
        statusHistory: [
            { status: 'Confirmed', date: TODAY_DATE.toISOString(), message: 'Order Confirmed' }
        ]
    }
];
