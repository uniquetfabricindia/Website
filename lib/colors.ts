export const getColorName = (hex: string): string => {
    const colorMap: Record<string, string> = {
        '#8b0000': 'Royal Maroon',
        '#f4b400': 'Golden Yellow',
        '#1c1c1c': 'Charcoal Black',
        '#7a7a7a': 'Warm Grey',
        '#ffffff': 'Pure White',
        '#ffe8a1': 'Soft Gold',
        '#b22222': 'Soft Red',
        '#4b5320': 'Army Green',
        '#1a1a1a': 'Jet Black',
        '#55657d': 'Slate Blue',
        '#8ba5c9': 'Faded Denim',
        '#303030': 'Dark Grey',
        '#121212': 'Night Black',
        '#000000': 'Black',
        '#222222': 'Deep Black',
        '#2e2e2e': 'Carbon Grey',
        '#ece7e1': 'Bone White',
        '#d1ccc0': 'Beige',
        '#f4f4f5': 'Ghost White',
        '#a1a1aa': 'Heather Grey',
        '#2d3436': 'Graphite',
        '#808080': 'Grey',
    };

    return colorMap[hex.toLowerCase()] || "";
};
