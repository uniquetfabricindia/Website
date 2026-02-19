import { CartItem, Product } from '@/types';

// --- Abstraction ---
// Defining the contract for a Cart Item
export interface ICartItemEntity {
    getId(): string;
    getName(): string;
    getPrice(): number;
    getQuantity(): number;
    getTotalPrice(): number;
    incrementQuantity(amount: number): void;
    setQuantity(quantity: number): void;
    toObject(): CartItem; // For React/Zustand state compatibility
}

// Defining the contract for Pricing Strategies (Polymorphism)
export interface IPricingStrategy {
    calculateTotal(items: ICartItemEntity[]): number;
    calculateDiscount(subtotal: number, coupon?: any): number;
    calculateShipping(subtotal: number, coupon?: any): number;
}


// --- Inheritance & Encapsulation ---
// Base class implementing common logic
abstract class BaseCartItem implements ICartItemEntity {
    protected id: string;
    protected name: string;
    protected price: number;
    protected quantity: number;
    protected selectedSize: string;
    protected selectedColor: string;
    protected productData: Product;

    constructor(product: Product, size: string, color: string, quantity: number = 1) {
        this.id = product.id;
        this.name = product.name;
        this.price = product.price;
        this.quantity = quantity;
        this.selectedSize = size;
        this.selectedColor = color;
        this.productData = product;
    }

    public getId(): string {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getPrice(): number {
        return this.price;
    }

    public getQuantity(): number {
        return this.quantity;
    }

    public incrementQuantity(amount: number): void {
        this.quantity += amount;
        if (this.quantity < 1) this.quantity = 1;
    }

    public setQuantity(quantity: number): void {
        if (quantity < 1) this.quantity = 1;
        else this.quantity = quantity;
    }

    // Abstract method forcing subclasses to implement specific total calculation if needed
    // (Though simple multiplication is usually enough, this demonstrates the pattern)
    public abstract getTotalPrice(): number;

    public toObject(): CartItem {
        return {
            ...this.productData,
            selectedSize: this.selectedSize,
            selectedColor: this.selectedColor,
            quantity: this.quantity
        };
    }
}

// --- Encapsulation ---
// Concrete class for standard items
export class StandardCartItem extends BaseCartItem {
    public getTotalPrice(): number {
        return this.price * this.quantity;
    }
}


// --- Polymorphism ---
// Strategy 1: Standard Pricing
export class StandardPricingStrategy implements IPricingStrategy {
    calculateTotal(items: ICartItemEntity[]): number {
        return items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
    }

    calculateDiscount(subtotal: number, coupon?: any): number {
        if (!coupon) return 0;
        if (coupon.type === "FLAT") return coupon.value;
        if (coupon.type === "PERCENT") return Math.round((subtotal * coupon.value) / 100);
        return 0;
    }

    calculateShipping(subtotal: number, coupon?: any): number {
        const isFreeShipCoupon = coupon?.type === "SHIPPING";
        // Business Rule: Free shipping over 999
        return (subtotal > 999 || isFreeShipCoupon || subtotal === 0) ? 0 : 100;
    }
}

// Strategy 2: VIP Pricing (Example of Polymorphism - could be swapped in for VIP users)
export class VIPPricingStrategy implements IPricingStrategy {
    calculateTotal(items: ICartItemEntity[]): number {
        return items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
    }

    calculateDiscount(subtotal: number, coupon?: any): number {
        // VIPs get extra 5% off automatically + whatever coupon they have
        let discount = subtotal * 0.05;
        if (coupon) {
            if (coupon.type === "FLAT") discount += coupon.value;
            if (coupon.type === "PERCENT") discount += (subtotal * coupon.value) / 100;
        }
        return Math.round(discount);
    }

    calculateShipping(subtotal: number, coupon?: any): number {
        // VIPs always get free shipping
        return 0;
    }
}


// --- Facade / Service ---
// Main System entry point that utilizes the above OOP components
export class CartService {
    private items: ICartItemEntity[] = [];
    private pricingStrategy: IPricingStrategy;

    constructor(strategy: IPricingStrategy = new StandardPricingStrategy()) {
        this.pricingStrategy = strategy;
    }

    public setStrategy(strategy: IPricingStrategy) {
        this.pricingStrategy = strategy;
    }

    // Helper to hydrate raw objects back into Classes (Factory Pattern roughly)
    public loadFromState(rawItems: CartItem[]) {
        this.items = rawItems.map(item => new StandardCartItem(item, item.selectedSize, item.selectedColor, item.quantity));
    }

    public getItems(): CartItem[] {
        return this.items.map(item => item.toObject());
    }

    public calculateTotals(coupon?: any) {
        const subtotal = this.pricingStrategy.calculateTotal(this.items);
        const discount = this.pricingStrategy.calculateDiscount(subtotal, coupon);
        const shipping = this.pricingStrategy.calculateShipping(subtotal, coupon);
        // Tax - could also be extracted to Strategy, keeping simple here
        const tax = Math.round(subtotal * 0.12);

        const grandTotal = Math.max(0, subtotal + shipping + tax - discount);

        return { subtotal, tax, shipping, discount, grandTotal };
    }
}

// Singleton Instance for the store to use
export const cartService = new CartService();
