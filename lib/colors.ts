export const getColorName = (hex: string): string => {
    const colorMap: { [key: string]: string } = {
        '#000000': 'Black',
        '#FFFFFF': 'White',
        '#808080': 'Gray',
        '#3b82f6': 'Electric Blue',
        '#800000': 'Maroon',
        '#FFD700': 'Gold',
        '#556b2f': 'Olive Green',
        '#ff0000': 'Red',
        '#00ff00': 'Green',
        '#0000ff': 'Blue',
        '#ffff00': 'Yellow',
        '#ffa500': 'Orange',
        '#800080': 'Purple',
        '#ffc0cb': 'Pink',
        '#a52a2a': 'Brown',
        '#f5f5dc': 'Beige',
        '#00ffff': 'Cyan',
        '#ff00ff': 'Magenta',
    };

    return colorMap[hex.toLowerCase()] || hex;
};
