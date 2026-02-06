import { MOCK_PRODUCTS } from "@/lib/data";
import { Metadata } from 'next';
import ProductClientPage from './ProductClientPage';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const product = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[0];

    return {
        title: `${product.name} | UNIQUE T.`,
        description: product.description,
        openGraph: {
            title: `${product.name} | UNIQUE T.`,
            description: product.description,
            images: [{ url: product.image }],
        },
    };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    return <ProductClientPage params={resolvedParams} />;
}
