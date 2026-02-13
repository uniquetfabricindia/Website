"use client";

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Button } from "@/components/ui/button";
import { Locate, Loader2 } from "lucide-react";
import { toast } from "sonner";

// Fix Leaflet marker icon issue in Next.js
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

interface LocationPickerProps {
    onLocationSelect: (location: {
        lat: number;
        lng: number;
        address: {
            street: string;
            city: string;
            state: string;
            zip: string;
            country: string;
            display_name: string;
        }
    }) => void;
    initialLat?: number;
    initialLng?: number;
}

function LocationMarker({ onLocationSelect, position, setPosition }: any) {
    const map = useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            setPosition([lat, lng]);
            map.flyTo(e.latlng, map.getZoom());
            fetchAddress(lat, lng);
        },
        dragend() {
            // Handle map drag if needed, but usually pin drag is better
        }
    });

    const markerRef = useRef<any>(null);

    const eventHandlers = {
        dragend() {
            const marker = markerRef.current;
            if (marker != null) {
                const { lat, lng } = marker.getLatLng();
                setPosition([lat, lng]);
                fetchAddress(lat, lng);
            }
        },
    };

    const fetchAddress = async (lat: number, lng: number) => {
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await response.json();

            if (data && data.address) {
                const addr = data.address;

                // Construct a detailed street address from multiple fields
                const streetParts = [
                    addr.tourism, addr.historic, addr.leisure, // POIs
                    addr.amenity, addr.office, addr.shop, // Places
                    addr.road, addr.pedestrian, addr.highway, // Streets
                    addr.suburb, addr.neighbourhood, addr.residential, // Areas
                    addr.hamlet, addr.croft // Small settlements
                ].filter(Boolean);

                // Remove duplicates and join
                const uniqueStreet = [...new Set(streetParts)].join(", ");

                const address = {
                    street: uniqueStreet || '',
                    city: addr.city || addr.town || addr.village || addr.municipality || addr.city_district || addr.county || '',
                    state: addr.state || '',
                    zip: addr.postcode || '',
                    country: addr.country || '',
                    landmark: addr.landmark || addr.commercial || addr.building || '',
                    apartmentName: addr.apartment || addr.building || addr.house_number || '',
                    display_name: data.display_name
                };
                onLocationSelect({ lat, lng, address });
            }
        } catch (error) {
            console.error("Error fetching address:", error);
            toast.error("Could not fetch address details.");
        }
    };

    return position === null ? null : (
        <Marker
            position={position}
            icon={icon}
            draggable={true}
            eventHandlers={eventHandlers}
            ref={markerRef}
        />
    );
}

export default function LocationPicker({ onLocationSelect, initialLat = 20.5937, initialLng = 78.9629 }: LocationPickerProps) {
    const [position, setPosition] = useState<[number, number]>([initialLat, initialLng]);
    const [loading, setLoading] = useState(false);
    const [mapInstance, setMapInstance] = useState<any>(null);

    // Auto-capture on mount
    useEffect(() => {
        handleLocateMe();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleLocateMe = () => {
        setLoading(true);
        if (!navigator.geolocation) {
            toast.error("Geolocation is not supported by your browser");
            setLoading(false);
            return;
        }

        const success = (position: any) => {
            const { latitude, longitude } = position.coords;
            setPosition([latitude, longitude]);

            if (mapInstance) {
                mapInstance.flyTo([latitude, longitude], 18);
            }

            // Fetch address for the new location
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
                .then(res => res.json())
                .then(data => {
                    if (data && data.address) {
                        const addr = data.address;

                        // Construct a detailed street address from multiple fields
                        const streetParts = [
                            addr.tourism, addr.historic, addr.leisure, // POIs
                            addr.amenity, addr.office, addr.shop, // Places
                            addr.road, addr.pedestrian, addr.highway, // Streets
                            addr.suburb, addr.neighbourhood, addr.residential, // Areas
                            addr.hamlet, addr.croft // Small settlements
                        ].filter(Boolean);

                        // Remove duplicates and join
                        const uniqueStreet = [...new Set(streetParts)].join(", ");

                        const address = {
                            street: uniqueStreet || '',
                            city: addr.city || addr.town || addr.village || addr.municipality || addr.city_district || addr.county || '',
                            state: addr.state || '',
                            zip: addr.postcode || '',
                            country: addr.country || '',
                            landmark: addr.landmark || addr.commercial || addr.building || '',
                            apartmentName: addr.apartment || addr.building || addr.house_number || '',
                            display_name: data.display_name
                        };
                        onLocationSelect({ lat: latitude, lng: longitude, address });
                        toast.success("Location Found");
                    }
                })
                .catch(() => toast.error("Found location but failed to get address details."))
                .finally(() => setLoading(false));
        };

        const error = (err: any) => {
            console.error("Geolocation error:", err);
            // Don't show error on auto-load if it's just permission denied silently,
            // but do show if user clicked button. For now, show simple toast.
            if (err.code === 1) toast.error("Location permission denied.");
            else if (err.code === 2) toast.error("Location unavailable.");
            else if (err.code === 3) toast.error("Location request timed out.");
            setLoading(false);
        };

        const options = {
            enableHighAccuracy: true,
            timeout: 5000, // Reduced from 10s to 5s for speed
            maximumAge: 10000 // Accept cached position up to 10s old
        };

        navigator.geolocation.getCurrentPosition(success, error, options);
    };

    return (
        <div className="relative w-full h-[300px] rounded-2xl overflow-hidden border border-slate/10 shadow-inner">
            <MapContainer
                center={position}
                zoom={13}
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%", zIndex: 0 }}
                ref={setMapInstance}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker
                    onLocationSelect={onLocationSelect}
                    position={position}
                    setPosition={setPosition}
                />
            </MapContainer>

            <Button
                onClick={handleLocateMe}
                disabled={loading}
                className="absolute top-4 right-4 z-[400] bg-white text-slate hover:bg-slate hover:text-white shadow-lg rounded-full p-2 h-10 w-10 flex items-center justify-center transition-all"
                title="Use Current Location"
            >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Locate size={18} />}
            </Button>

            <div className="absolute bottom-4 left-4 right-14 z-[400] bg-white/90 backdrop-blur-md p-2 rounded-lg text-[10px] font-bold text-slate shadow-lg border border-slate/10 pointer-events-none">
                Drag marker to adjust location
            </div>
        </div>
    );
}
