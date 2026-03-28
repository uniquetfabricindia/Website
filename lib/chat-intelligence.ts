import { Product } from "@/types";

export interface ChatContext {
    category?: string;
    productType?: string;
    filters?: string[];
    priceLimit?: number;
    lastQuery?: string;
    quizStep?: number;
    quizAnswers?: Record<number, string>;
}

export interface ChatResponse {
    type: "recommendation" | "info" | "status" | "error" | "quiz";
    content: string;
    products?: Product[];
    filtersApplied?: string[];
    newContext?: ChatContext;
    suggestions?: string[];
    quizOptions?: string[];
}

export const START_STYLE_QUIZ_TRIGGERS = ["find my style", "find for me", "style quiz", "start quiz"];

const QUIZ_STEPS = [
    {
        id: 1,
        question: "Initialize Style Quiz. Which aesthetic resonates with your current identity?",
        options: ["Minimalist Tech", "Grunge / Distressed", "Oversized Comfort", "High-End Luxury"]
    },
    {
        id: 2,
        question: "Select your preferred color palette for this curation.",
        options: ["Monochrome (Black/White)", "Earth Tones (Beige/Brown)", "Vibrant / Neon", "Muted Pastels"]
    },
    {
        id: 3,
        question: "What is the primary function of your desired item?",
        options: ["Daily Driver (Everyday)", "Statement Piece (Events)", "Lounge / Home", "Layering System"]
    }
];

export function getCrossSellSuggestions(productName: string, allProducts: Product[]): Product[] {
    const name = productName.toLowerCase();
    let query = "";

    if (name.includes("hoodie")) query = "jogger";
    else if (name.includes("jogger")) query = "hoodie";
    else if (name.includes("tee") || name.includes("t-shirt")) query = "pant";
    else if (name.includes("pant")) query = "tee";
    else return [];

    return allProducts.filter(p => p.name.toLowerCase().includes(query)).slice(0, 2);
}

export function analyzeProductRequest(query: string, allProducts: Product[], context?: ChatContext): ChatResponse {
    const q = query.toLowerCase();

    // --- 0. Quiz Logic ---
    // Start Quiz
    if (START_STYLE_QUIZ_TRIGGERS.some(t => q.includes(t))) {
        return {
            type: "quiz",
            content: QUIZ_STEPS[0].question,
            quizOptions: QUIZ_STEPS[0].options,
            newContext: { ...context, quizStep: 1, quizAnswers: {} }
        };
    }

    // Continue Quiz
    if (context?.quizStep && context.quizStep <= QUIZ_STEPS.length) {
        const currentStep = context.quizStep;
        const answer = query; // Assume user typed/clicked the answer

        // Store answer
        const newAnswers = { ...context.quizAnswers, [currentStep]: answer };

        // If matched an option (fuzzy check could be better but exact match for now via chips)

        if (currentStep < QUIZ_STEPS.length) {
            // Next Step
            const nextStep = QUIZ_STEPS[currentStep];
            return {
                type: "quiz",
                content: nextStep.question,
                quizOptions: nextStep.options,
                newContext: { ...context, quizStep: currentStep + 1, quizAnswers: newAnswers }
            };
        } else {
            // Quiz Complete - Generate Results
            // Simple logic: Map answers to tags (mocked logic for now)
            let resultType = "Hoodie";
            if (newAnswers[3]?.includes("Layering") || newAnswers[3]?.includes("Statement")) resultType = "Jacket";
            if (newAnswers[1]?.includes("Comfort")) resultType = "Jogger";

            let filtered = allProducts.filter(p => p.name.includes(resultType) || p.category === "Men"); // Generic fallback + Type

            // Color filter logic (mocked)
            if (newAnswers[2]?.includes("Monochrome")) filtered = filtered.filter(p => p.name.includes("Black") || p.name.includes("White") || p.name.includes("Grey"));

            return {
                type: "recommendation",
                content: "Style Quiz Complete. Identity Analysis: 'Neo-Urban Minimalist'. Selected these items for you.",
                products: filtered.slice(0, 3),
                newContext: { ...context, quizStep: undefined, quizAnswers: undefined, lastQuery: "quiz_result" },
                suggestions: ["Restart Quiz", "Show More Like This"]
            };
        }
    }


    let filtered = [...allProducts];
    let filtersApplied: string[] = [];

    let currentCategory = context?.category;
    let currentProductType = context?.productType;
    let currentPriceLimit = context?.priceLimit;

    const categories = ['men', 'women', 'kid', 'child', 'junior'];
    const types = ['hoodie', 'shirt', 'tee', 't-shirt', 'top', 'jogger', 'pant', 'trouser', 'bottom', 'jacket', 'coat', 'parka', 'vest', 'gilet'];

    const hasNewCategory = categories.some(c => q.includes(c));
    const hasNewType = types.some(t => q.includes(t));

    // If new explicit category/type, reset context for those fields
    if (hasNewCategory) currentCategory = undefined;
    if (hasNewType) currentProductType = undefined;

    // --- 1. Category Detection ---
    if (q.includes("men") && !q.includes("women")) {
        currentCategory = 'Men';
    } else if (q.includes("women")) {
        currentCategory = 'Women';
    } else if (q.includes("kid") || q.includes("child") || q.includes("junior")) {
        currentCategory = 'Kids';
    }

    // Apply Category
    if (currentCategory) {
        filtered = filtered.filter(p => p.category === currentCategory);
        filtersApplied.push(`${currentCategory}'s Collection`);
    }

    // --- 2. Product Type Detection ---
    if (q.includes("hoodie")) {
        currentProductType = "Hoodies";
        filtered = filtered.filter(p => p.name.toLowerCase().includes("hoodie"));
    } else if (q.includes("shirt") || q.includes("tee") || q.includes("t-shirt") || q.includes("top")) {
        currentProductType = "T-Shirts";
        filtered = filtered.filter(p => p.name.toLowerCase().includes("tee") || p.name.toLowerCase().includes("shirt"));
    } else if (q.includes("jogger") || q.includes("pant") || q.includes("trouser") || q.includes("bottom")) {
        currentProductType = "Bottoms";
        filtered = filtered.filter(p => p.name.toLowerCase().includes("jogger") || p.name.toLowerCase().includes("pant") || p.name.toLowerCase().includes("trouser"));
    } else if (q.includes("jacket") || q.includes("coat") || q.includes("parka") || q.includes("vest") || q.includes("gilet")) {
        currentProductType = "Outerwear";
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes("jacket") ||
            p.name.toLowerCase().includes("coat") ||
            p.name.toLowerCase().includes("parka") ||
            p.name.toLowerCase().includes("vest") ||
            p.name.toLowerCase().includes("gilet")
        );
    }
    // If we have a type from context but no new type in query, apply the context type
    else if (currentProductType && !hasNewType) {
        // Simple name check again
        if (currentProductType === "Hoodies") filtered = filtered.filter(p => p.name.toLowerCase().includes("hoodie"));
        if (currentProductType === "T-Shirts") filtered = filtered.filter(p => p.name.toLowerCase().includes("tee") || p.name.toLowerCase().includes("shirt"));
        if (currentProductType === "Bottoms") filtered = filtered.filter(p => p.name.toLowerCase().includes("jogger") || p.name.toLowerCase().includes("pant"));
        if (currentProductType === "Outerwear") filtered = filtered.filter(p => p.name.toLowerCase().includes("jacket") || p.name.toLowerCase().includes("coat"));
    }

    if (currentProductType) filtersApplied.push(currentProductType);


    // --- 3. Price Filter ---
    const priceMatch = q.match(/(?:under|below|less than)\s?(\d+)/);
    if (priceMatch && priceMatch[1]) {
        currentPriceLimit = parseInt(priceMatch[1]);
    } else if (q.includes("cheaper") || q.includes("lower price")) {
        currentPriceLimit = (currentPriceLimit || 5000) * 0.7; // Reduce by 30%
        filtersApplied.push("Cheaper Options");
    }

    if (currentPriceLimit) {
        filtered = filtered.filter(p => p.price <= currentPriceLimit!);
        filtersApplied.push(`Under ₹${Math.round(currentPriceLimit)}`);
        filtered.sort((a, b) => b.price - a.price);
    }

    // --- 4. Size Detection ---
    const sizeMap: Record<string, string> = {
        "extra small": "XS", "xs": "XS",
        "small": "S", "s": "S",
        "medium": "M", "m": "M",
        "large": "L", "l": "L",
        "extra large": "XL", "xl": "XL",
        "xxl": "XXL", "2xl": "XXL"
    };

    let requestedSize: string | null = null;
    for (const [key, value] of Object.entries(sizeMap)) {
        if (new RegExp(`\\b${key}\\b`, 'i').test(q)) {
            requestedSize = value;
            break;
        }
    }
    // Numeric/Kids fallback
    if (!requestedSize) {
        const kidsMatch = q.match(/(\d+)\s?(y|year|yrs?)/i);
        if (kidsMatch) requestedSize = `${kidsMatch[1]}Y`;
        else {
            const numericMatch = q.match(/\b(24|26|28|30|32|34|36|38|40)\b/);
            if (numericMatch) requestedSize = numericMatch[1];
        }
    }

    if (requestedSize) {
        filtered = filtered.filter(p => p.sizes && p.sizes.includes(requestedSize!));
        filtersApplied.push(`Size ${requestedSize}`);
    }

    // --- Generate Suggestions ---
    const suggestions: string[] = [];
    if (!currentPriceLimit) suggestions.push("Under ₹2000", "Under ₹5000");
    if (!requestedSize) suggestions.push("Size M", "Size L", "Size XL");
    if (!currentCategory && !hasNewCategory) suggestions.push("For Men", "For Women");
    if (filtered.length > 5) suggestions.push("Cheaper", "New Arrivals");
    suggestions.push("Find My Style"); // Always suggest the quiz if appropriate


    // --- Generate Response ---
    const newContext: ChatContext = {
        category: currentCategory,
        productType: currentProductType,
        priceLimit: currentPriceLimit,
        lastQuery: q
    };

    if (filtersApplied.length > 0) {
        if (filtered.length > 0) {
            const intros = [
                "I've curated these matches based on your request.",
                "Criteria matched. Here are the specific items.",
                "Analyzing specifications... Found these optimal selections.",
            ];
            const intro = intros[Math.floor(Math.random() * intros.length)];
            const filterText = filtersApplied.length > 0 ? ` (Filtered by: ${filtersApplied.join(", ")})` : "";

            return {
                type: "recommendation",
                content: `${intro}${filterText}`,
                products: filtered.slice(0, 4),
                filtersApplied,
                newContext,
                suggestions: suggestions.slice(0, 3)
            };
        } else {
            return {
                type: "info",
                content: `I searched for ${filtersApplied.join(" + ")} but found no exact matches.`,
                newContext,
                suggestions: ["Show New Arrivals", "Clear Filters", "Find My Style"]
            };
        }
    }

    // Fallback
    if (q.includes("new") || q.includes("latest") || q.includes("arrival")) {
        filtered = allProducts.filter(p => p.isNew).slice(0, 4);
        return {
            type: "recommendation",
            content: "Here are the latest additions to the Archive.",
            products: filtered,
            newContext,
            suggestions: ["Men", "Women", "Hoodies"]
        };
    }

    return {
        type: "info",
        content: "",
        newContext,
        suggestions: ["Find My Style", "New Arrivals"]
    };
}
