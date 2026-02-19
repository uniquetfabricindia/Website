"use client";

import { useEffect } from "react";

export default function ContentProtection() {
    useEffect(() => {
        // 1. Disable Right Click Context Menu
        const handleContextMenu = (e: MouseEvent) => {
            e.preventDefault();
            return false;
        };

        // 2. Disable Text Selection
        const handleSelectStart = (e: Event) => {
            // Allow selection in input fields and textareas for usability
            if (
                e.target instanceof HTMLInputElement ||
                e.target instanceof HTMLTextAreaElement
            ) {
                return true;
            }
            e.preventDefault();
            return false;
        };

        // 3. Disable Image/Link Dragging
        const handleDragStart = (e: DragEvent) => {
            e.preventDefault();
            return false;
        };

        // 4. Disable DevTools Shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+C, Ctrl+U)
        const handleKeyDown = (e: KeyboardEvent) => {
            // F12
            if (e.key === "F12") {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+I (Open DevTools)
            if (e.ctrlKey && e.shiftKey && e.key === "I") {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+C (Inspect Element)
            if (e.ctrlKey && e.shiftKey && e.key === "C") {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+J (Open Console)
            if (e.ctrlKey && e.shiftKey && e.key === "J") {
                e.preventDefault();
                return false;
            }

            // Ctrl+U (View Source)
            if (e.ctrlKey && e.key === "u") {
                e.preventDefault();
                return false;
            }
        };

        // Attach Event Listeners
        document.addEventListener("contextmenu", handleContextMenu);
        document.addEventListener("selectstart", handleSelectStart);
        document.addEventListener("dragstart", handleDragStart);
        document.addEventListener("keydown", handleKeyDown);

        // Additional: CSS to enforce user-select: none
        document.body.style.userSelect = "none";
        document.body.style.webkitUserSelect = "none"; // Safari

        return () => {
            // Cleanup
            document.removeEventListener("contextmenu", handleContextMenu);
            document.removeEventListener("selectstart", handleSelectStart);
            document.removeEventListener("dragstart", handleDragStart);
            document.removeEventListener("keydown", handleKeyDown);

            document.body.style.userSelect = "auto";
            document.body.style.webkitUserSelect = "auto";
        };
    }, []);

    return null; // This component renders nothing visual
}
