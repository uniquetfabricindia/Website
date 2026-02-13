import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en';

interface LanguageState {
    language: Language;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        // Navbar
        nav_shop: 'Shop',
        nav_collection: 'Collections',
        nav_about: 'About',
        nav_contact: 'Contact',
        nav_search: 'Search',
        nav_wishlist: 'Wishlist',
        nav_bag: 'Bag',
        nav_profile: 'Profile',
        // Categories
        cat_men: 'Men',
        cat_women: 'Women',
        cat_kids: 'Kids',
        // Product Page
        product_add_to_bag: 'Add To Bag',
        product_wishlist_add: 'Add to Wishlist',
        product_wishlist_remove: 'In Wishlist',
        product_select_size: 'Select Size',
        product_select_color: 'Select Color',
        product_description: 'Description',
        product_composition: 'Composition & Care',
        product_shipping: 'Shipping Info',
        // Cart
        cart_title: 'Your Bag',
        cart_checkout: 'Proceed to Checkout',
        // Checkout
        checkout_title: 'Checkout',
        checkout_place_order: 'Place Order',
        checkout_confirm: 'Confirm Order',
        checkout_order_confirmed: 'Order Confirmed',
        checkout_payment_method: 'Payment Method',
        checkout_shipping_address: 'Shipping Address',
        // Profile
        profile_title: 'My Profile',
        profile_orders: 'Order History',
        profile_settings: 'Profile Settings',
        profile_addresses: 'My Addresses',
        profile_returns: 'Returns & Exchanges',
        profile_logout: 'Logout',
        profile_edit_info: 'Update Information',
        profile_track_order: 'Track Your Order',
        profile_change_address: 'Change Address',
        profile_add_address: 'Add New Address',
        // Cart
        cart_empty_title: 'Bag is Empty',
        cart_empty_desc: 'Your shopping bag is currently awaiting its first selection.',
        cart_recommence: 'Shop All',
        cart_repository: 'Shopping Bag',
        cart_piece: 'Product',
        cart_clear: 'Clear Bag',
        cart_scale: 'Size',
        cart_volume: 'Quantity',
        cart_value: 'Price',
        cart_summary: 'Order Summary',
        cart_coupon_label: 'Discount Code',
        cart_coupon_placeholder: 'ENTER CODE...',
        cart_subtotal: 'Subtotal',
        cart_shipping: 'Shipping',
        cart_discount: 'Discount',
        cart_total_value: 'Total',
        cart_confirm_curation: 'Confirm Order',
        cart_protection: 'Secured Transaction',
        // Wishlist
        wishlist_desire: 'Gallery of Desires',
        wishlist_empty_desc: 'Your wishlist is currently empty. Explore our latest collection.',
        wishlist_explore: 'Explore Archive',
        wishlist_return_home: 'Return Home',
        wishlist_curation_count: 'Wishlist Count',
        wishlist_items: 'Items',
        wishlist_back_to_collection: 'Back to Shop',
        // Footer
        footer_philosophy: 'The curation of identity through the architecture of high-precision apparel. We are not just a brand; we are a movement.',
        footer_certified: 'Certified Craftsmanship',
        footer_materials: 'Premium Materials',
        footer_repository: 'The Store',
        footer_logistics: 'Logistics',
        footer_shop_all: 'Shop All',
        footer_new_drops: 'New Arrivals',
        footer_archive: 'The Archive',
        footer_member: 'My Profile',
        footer_track: 'Track Order',
        footer_vault: 'Store Info',
        footer_returns: 'Returns Policy',
        footer_faq: 'FAQ Database',
        footer_global: 'Global Shipping',
        footer_rights: 'ALL RIGHTS RESERVED.',
        footer_privacy: 'Privacy',
        footer_terms: 'Terms',
        // Hero Section
        hero_drop: 'Unique T - Signature Drop',
        hero_slide1_title: 'Streetwear Redefined',
        hero_slide1_sub: 'Discover the latest collection of oversized tees and hoodies.',
        hero_slide2_title: 'Modern Minimalist',
        hero_slide2_sub: 'Refined silhouettes and premium textiles for the contemporary man.',
        hero_slide3_title: 'Youthful Essence',
        hero_slide3_sub: 'The signature aesthetic, engineered for the next generation.',
        // Philosophy Section
        philosophy_essence: 'Our Essence',
        philosophy_desc: 'Redefining the Street through Minimalist Architecture and Premium Soul.',
        philosophy_quote: '"We don\'t just create garments. We engineer the bridge between urban rebellion and refined luxury."',
        philosophy_cta: 'Discover Our Story',
        // Featured Drops
        featured_archive: 'The Archive',
        featured_title: 'Featured Artworks',
        featured_cta: 'VIEW THE FULL DROP',
        // Promotional Banner
        promo_exit: 'Seasonal Exit',
        promo_title: 'The Great Clearance',
        promo_sub: 'Relinquishing Up to 50% OF value',
        promo_cta: 'Enter the Archive',
        // Category Grid
        cat_grid_title: 'Curated Silhouettes',
        cat_grid_subtitle: 'The Architecture',
        cat_men_tag: 'Archive 01',
        cat_women_tag: 'The Signature Femme',
        cat_heritage: 'Boutique Heritage',
        cat_quote: '"Crafting digital elegance through urban threads."',
        cat_explore: 'Explore Collection',
        // Vendor Ads
        vendor_featured: 'Featured Partners',
        vendor_curated: 'Curated Vendor Showcase',
        vendor_trending: 'Trending Now',
        vendor_sponsored: 'Sponsored Content · Premium Partner Showcase',
        vendor_explore: 'Explore Collection',
        vendor_coupon: 'Coupon',
        vendor_limited: 'Limited',
        vendor_code: 'Code',
        vendor_details: 'Coupon Details',
        vendor_got_it: 'Got It',
        // Language Modal
        language: 'Language',
        select_domain: 'Select Domain',
    }
};

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set, get) => ({
            language: 'en',
            t: (key) => {
                const state = get();
                return translations[state.language][key] || key;
            },
        }),
        {
            name: 'language-storage',
        }
    )
);

export const useTranslation = () => {
    const language = useLanguageStore((state) => state.language);
    const t = useLanguageStore((state) => state.t);
    return { t, language };
};
