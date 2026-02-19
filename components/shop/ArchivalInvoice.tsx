"use client";
import { useEffect } from "react";
import { Order } from "@/store/useOrderStore";

interface ArchivalInvoiceProps {
    order: Order;
    onClose?: () => void;
}

export default function ArchivalInvoice({ order, onClose }: ArchivalInvoiceProps) {
    useEffect(() => {
        if (order) {
            generateInvoicePDF();
            if (onClose) onClose();
        }
    }, [order, onClose]);

    if (!order) return null;

    const generateInvoicePDF = async () => {
        const { default: jsPDF } = await import("jspdf");
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 25;
        const bottomMargin = 40;

        // Brand Colors
        const maroon = { r: 128, g: 0, b: 0 };      // #800000
        const gold = { r: 212, g: 175, b: 55 };     // #D4AF37
        const cream = { r: 252, g: 251, b: 249 };   // #fcfbf9
        const darkText = { r: 60, g: 60, b: 60 };   // Dark gray for readability

        // Helper function to format currency
        const formatCurrency = (amount: number): string => {
            return `Rs. ${amount.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
        };

        // Helper function to add watermark
        const addWatermark = () => {
            pdf.saveGraphicsState();
            pdf.setGState(new (pdf as any).GState({ opacity: 0.03 }));
            pdf.setTextColor(180, 180, 180);
            pdf.setFontSize(60);
            pdf.setFont("helvetica", "bold");

            // Draw diagonal watermark text across the page
            for (let i = 0; i < 5; i++) {
                pdf.text("Unique t", 30, 60 + (i * 60), { angle: 45 });
                pdf.text("Unique t", 120, 60 + (i * 60), { angle: 45 });
            }
            pdf.restoreGraphicsState();
        };

        // Helper function to add header to each page
        const addHeader = async () => {
            // Add Watermark first so it stays in background
            addWatermark();

            // Cream background for top section
            pdf.setFillColor(cream.r, cream.g, cream.b);
            pdf.rect(0, 0, pageWidth, 50, 'F');

            // Maroon accent border at top
            pdf.setFillColor(maroon.r, maroon.g, maroon.b);
            pdf.rect(0, 0, pageWidth, 8, 'F');

            // Gold accent stripe
            pdf.setFillColor(gold.r, gold.g, gold.b);
            pdf.rect(0, 8, pageWidth, 2, 'F');

            // Logo Integration at top center
            try {
                const logoUrl = '/logo/logo.png';
                const img = new Image();
                img.src = logoUrl;
                await new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve; // Continue even if logo fails
                });
                if (img.complete && img.naturalWidth > 0) {
                    const logoWidth = 65; // Significantly increased size
                    const logoHeight = (img.naturalHeight / img.naturalWidth) * logoWidth;
                    pdf.addImage(img, 'PNG', (pageWidth - logoWidth) / 2, 10, logoWidth, logoHeight);
                }
            } catch (e) {
                console.error("Logo failed to load", e);
            }

            // Invoice details at left/right edges below the header block
            pdf.setTextColor(maroon.r, maroon.g, maroon.b);
            pdf.setFontSize(14);
            pdf.setFont("helvetica", "bold");
            pdf.text("INVOICE", margin, 60);

            pdf.setTextColor(gold.r, gold.g, gold.b);
            pdf.setFontSize(10);
            pdf.text(`#${order.id}`, margin, 66);

            pdf.setTextColor(maroon.r, maroon.g, maroon.b);
            pdf.setFontSize(10);
            pdf.text("DATE", pageWidth - margin - 20, 60, { align: 'right' });

            pdf.setTextColor(darkText.r, darkText.g, darkText.b);
            const dateText = new Date(order.date).toLocaleDateString('en-IN', {
                day: '2-digit', month: 'short', year: 'numeric'
            });
            pdf.text(dateText, pageWidth - margin, 66, { align: 'right' });
        };

        // Helper function to add footer
        const addFooter = (pageNum: number) => {
            const footerY = pageHeight - 15;

            // Gold divider line
            pdf.setDrawColor(gold.r, gold.g, gold.b);
            pdf.setLineWidth(0.5);
            pdf.line(margin, footerY - 5, pageWidth - margin, footerY - 5);

            pdf.setFontSize(10); // Bigger brand name in footer
            pdf.setTextColor(maroon.r, maroon.g, maroon.b);
            const footer1 = "Unique t";
            const footer1Width = pdf.getTextWidth(footer1);
            pdf.text(footer1, (pageWidth - footer1Width) / 2, footerY);

            pdf.setTextColor(gold.r, gold.g, gold.b);
            pdf.setFontSize(8);
            const footer2 = "support@uniquet.com | www.uniquet.com";
            const footer2Width = pdf.getTextWidth(footer2);
            pdf.text(footer2, (pageWidth - footer2Width) / 2, footerY + 5);

            // Page number in maroon
            pdf.setTextColor(maroon.r, maroon.g, maroon.b);
            pdf.setFontSize(8);
            pdf.text(`Page ${pageNum}`, pageWidth - margin, footerY, { align: 'right' });
        };

        let currentPage = 1;

        // ===== FIRST PAGE - HEADER =====
        await addHeader();

        // ===== CUSTOMER & ORDER INFO =====
        let yPos = 85;

        // Customer section
        pdf.setTextColor(maroon.r, maroon.g, maroon.b);
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "bold");
        pdf.text("BILL TO:", margin, yPos);

        pdf.setTextColor(darkText.r, darkText.g, darkText.b);
        pdf.setFontSize(12);
        pdf.text(order.address.name, margin, yPos + 8);

        pdf.setFontSize(9);
        pdf.setFont("helvetica", "normal");
        pdf.text(order.address.street, margin, yPos + 16);
        pdf.text(`${order.address.city}, ${order.address.state}`, margin, yPos + 22);
        pdf.text(`${order.address.zip}, ${order.address.country}`, margin, yPos + 28);
        pdf.text(order.address.phone, margin, yPos + 34);

        // Order details section
        const rightColX = pageWidth - margin - 60;

        pdf.setTextColor(maroon.r, maroon.g, maroon.b);
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "bold");
        pdf.text("ORDER DATE:", rightColX, yPos);

        pdf.setTextColor(darkText.r, darkText.g, darkText.b);
        pdf.setFontSize(9);
        pdf.setFont("helvetica", "normal");
        const dateText = new Date(order.date).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
        });
        pdf.text(dateText, rightColX, yPos + 8);

        pdf.setTextColor(maroon.r, maroon.g, maroon.b);
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "bold");
        pdf.text("PAYMENT:", rightColX, yPos + 20);

        pdf.setTextColor(darkText.r, darkText.g, darkText.b);
        pdf.setFontSize(9);
        pdf.setFont("helvetica", "normal");
        pdf.text(order.paymentMethod.toUpperCase(), rightColX, yPos + 28);
        pdf.text(order.paymentStatus, rightColX, yPos + 34);

        // ===== ITEMS TABLE =====
        yPos = 135;

        const colItem = margin + 5;
        const colSize = margin + 85;
        const colQty = margin + 110;
        const colPrice = pageWidth - margin - 5;

        const rowHeight = 12;
        const tableHeaderHeight = 12;

        // Function to add table header
        const addTableHeader = (y: number) => {
            // Maroon header background
            pdf.setFillColor(maroon.r, maroon.g, maroon.b);
            pdf.rect(margin, y, pageWidth - (margin * 2), tableHeaderHeight, 'F');

            // Gold accent line on top of header
            pdf.setFillColor(gold.r, gold.g, gold.b);
            pdf.rect(margin, y, pageWidth - (margin * 2), 2, 'F');

            pdf.setTextColor(cream.r, cream.g, cream.b);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(9);

            pdf.text("ITEM", colItem, y + 8);
            pdf.text("SIZE", colSize, y + 8);
            pdf.text("QTY", colQty, y + 8);
            pdf.text("PRICE", colPrice - 25, y + 8);

            return y + tableHeaderHeight;
        };

        // Add first table header
        yPos = addTableHeader(yPos);

        // Add table rows with pagination
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);

        let rowCount = 0;

        for (let i = 0; i < order.items.length; i++) {
            const item = order.items[i];

            // Check if we need a new page
            if (yPos + rowHeight > pageHeight - bottomMargin) {
                addFooter(currentPage);
                pdf.addPage();
                currentPage++;
                await addHeader();
                yPos = 85;
                yPos = addTableHeader(yPos);
                rowCount = 0;
            }

            // Alternating row background - cream and light gold
            if (rowCount % 2 === 0) {
                pdf.setFillColor(252, 250, 245); // Very light cream
                pdf.rect(margin, yPos, pageWidth - (margin * 2), rowHeight, 'F');
            } else {
                pdf.setFillColor(255, 253, 245); // Very light gold
                pdf.rect(margin, yPos, pageWidth - (margin * 2), rowHeight, 'F');
            }

            pdf.setTextColor(darkText.r, darkText.g, darkText.b);

            // Item name
            const itemName = item.name.length > 25 ? item.name.substring(0, 25) + '...' : item.name;
            pdf.text(itemName, colItem, yPos + 8);

            // Size
            pdf.text(item.selectedSize, colSize, yPos + 8);

            // Quantity
            pdf.text(item.quantity.toString(), colQty + 3, yPos + 8);

            // Price in maroon
            pdf.setTextColor(maroon.r, maroon.g, maroon.b);
            pdf.setFont("helvetica", "bold");
            const itemTotal = item.price * item.quantity;
            const priceText = formatCurrency(itemTotal);
            const priceWidth = pdf.getTextWidth(priceText);
            pdf.text(priceText, colPrice - priceWidth, yPos + 8);
            pdf.setFont("helvetica", "normal");

            yPos += rowHeight;
            rowCount++;
        }

        // ===== TOTALS SECTION =====
        yPos += 10;

        // Check if we need a new page for totals
        if (yPos + 50 > pageHeight - bottomMargin) {
            addFooter(currentPage);
            pdf.addPage();
            currentPage++;
            await addHeader();
            yPos = 85;
        }

        const totalsX = pageWidth - margin - 70;

        const subtotal = order.items.reduce((acc, i) => acc + (i.price * i.quantity), 0);
        const shipping = order.total < 1000 ? 100 : 0;

        // Subtotal
        pdf.setFontSize(9);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(darkText.r, darkText.g, darkText.b);

        pdf.text("Subtotal:", totalsX, yPos);
        pdf.setTextColor(maroon.r, maroon.g, maroon.b);
        const subtotalText = formatCurrency(subtotal);
        const subtotalWidth = pdf.getTextWidth(subtotalText);
        pdf.text(subtotalText, colPrice - subtotalWidth, yPos);

        // Shipping
        yPos += 8;
        pdf.setTextColor(darkText.r, darkText.g, darkText.b);
        pdf.text("Shipping:", totalsX, yPos);
        pdf.setTextColor(gold.r, gold.g, gold.b);
        const shippingText = shipping === 0 ? 'FREE' : formatCurrency(shipping);
        const shippingWidth = pdf.getTextWidth(shippingText);
        pdf.text(shippingText, colPrice - shippingWidth, yPos);

        // Total box with gradient effect
        yPos += 12;

        // Maroon background
        pdf.setFillColor(maroon.r, maroon.g, maroon.b);
        pdf.rect(totalsX - 5, yPos - 8, 75, 14, 'F');

        // Gold accent on top
        pdf.setFillColor(gold.r, gold.g, gold.b);
        pdf.rect(totalsX - 5, yPos - 8, 75, 2, 'F');

        pdf.setTextColor(cream.r, cream.g, cream.b);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(11);
        pdf.text("TOTAL:", totalsX, yPos);

        const totalText = formatCurrency(order.total);
        const totalWidth = pdf.getTextWidth(totalText);
        pdf.text(totalText, colPrice - totalWidth, yPos);

        // ===== THANK YOU MESSAGE =====
        yPos += 30;

        // Gold separator line
        pdf.setDrawColor(gold.r, gold.g, gold.b);
        pdf.setLineWidth(1);
        pdf.line(margin, yPos, pageWidth - margin, yPos);

        yPos += 15;

        pdf.setTextColor(maroon.r, maroon.g, maroon.b);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(16);
        const thankYou = "Thank You for Your Order!";
        const thankYouWidth = pdf.getTextWidth(thankYou);
        pdf.text(thankYou, (pageWidth - thankYouWidth) / 2, yPos);

        yPos += 10;
        pdf.setTextColor(gold.r, gold.g, gold.b);
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        const visitMsg = "We look forward to serving you again.";
        const visitWidth = pdf.getTextWidth(visitMsg);
        pdf.text(visitMsg, (pageWidth - visitWidth) / 2, yPos);

        // Add footer to last page
        addFooter(currentPage);

        // Download PDF
        pdf.save(`Invoice-${order.id}.pdf`);
    };

    return (
        <button
            onClick={generateInvoicePDF}
            className="hidden"
            id={`invoice-generator-${order.id}`}
        >
            Generate Invoice
        </button>
    );
}
