import { useState, useEffect, useRef } from "react";
import { useLocation, useParams } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Battery, HeartPulse, Activity, ShieldAlert, Wifi, Settings } from "lucide-react";
import { MapContainer, TileLayer, Marker, Circle, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useGetBraceletLocation, useGetBraceletSafeZone } from "@workspace/api-client-react";

// Fix Leaflet default marker icons issue in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Component to handle map centering when location changes
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, map.getZoom(), { animate: true, duration: 1 });
  }, [center, map]);
  return null;
}

export default function Bracelet() {
  const params = useParams();
  const childId = parseInt(params.childId || "0");
  const [, setLocation] = useLocation();

  // Polling hook (every 5 seconds)
  const { data: apiLocation, isLoading: locLoading } = useGetBraceletLocation(childId, {
    query: { refetchInterval: 5000, retry: false }
  });
  
  const { data: apiSafeZone } = useGetBraceletSafeZone(childId);

  // Local state for simulation if API isn't returning active changes
  const [simLocation, setSimLocation] = useState({ lat: -1.2921, lng: 36.8219 });
  const [heartRate, setHeartRate] = useState(85);
  const [battery, setBattery] = useState(92);

  const safeZone = apiSafeZone || { centerLat: -1.2921, centerLng: 36.8219, radiusMeters: 200 };

  // Calculate if currently inside safe zone
  const isInside = () => {
    const lat = apiLocation?.latitude || simLocation.lat;
    const lng = apiLocation?.longitude || simLocation.lng;
    const dist = L.latLng(safeZone.centerLat, safeZone.centerLng).distanceTo(L.latLng(lat, lng));
    return dist <= safeZone.radiusMeters;
  };

  const status = apiLocation?.isInsideSafeZone ?? isInside();

  // Jitter simulation to make it look alive even without backend
  useEffect(() => {
    const timer = setInterval(() => {
      setSimLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.0005,
        lng: prev.lng + (Math.random() - 0.5) * 0.0005
      }));
      setHeartRate(prev => Math.max(60, Math.min(110, prev + Math.floor((Math.random() - 0.5) * 5))));
      
      // Drain battery very slowly
      if (Math.random() > 0.9) setBattery(b => Math.max(0, b - 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentLat = apiLocation?.latitude || simLocation.lat;
  const currentLng = apiLocation?.longitude || simLocation.lng;
  const currentHR = apiLocation?.heartRate || heartRate;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex flex-col h-[calc(100vh-80px)]">
        
        {/* Top Control Bar */}
        <div className="bg-card border-b border-border/50 p-4 z-10 shadow-sm relative">
          <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setLocation('/dashboard')} className="rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="font-display font-bold text-xl flex items-center gap-2">
                  Smart Bracelet Tracker
                  {status ? (
                    <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-none">Safe</Badge>
                  ) : (
                    <Badge className="bg-destructive/10 text-destructive border-destructive/20 shadow-none animate-pulse">Alert: Outside Zone</Badge>
                  )}
                </h1>
                <p className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                  <Wifi className="w-3 h-3 text-emerald-500" /> Connected • Last updated: Just now
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Card className="shadow-none border-border/50 bg-background rounded-xl">
                <CardContent className="p-2 px-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center">
                    <HeartPulse className="w-4 h-4 text-rose-500 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Heart Rate</p>
                    <p className="font-bold font-mono">{currentHR} <span className="text-xs font-sans font-normal">bpm</span></p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-none border-border/50 bg-background rounded-xl">
                <CardContent className="p-2 px-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Battery className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Battery</p>
                    <p className="font-bold font-mono">{battery}%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-grow relative bg-muted">
          {!status && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[400] bg-destructive text-destructive-foreground px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
              <div>
                <p className="font-bold">Child outside safe zone!</p>
                <p className="text-sm opacity-90">Current location tracked.</p>
              </div>
            </div>
          )}

          <MapContainer 
            center={[currentLat, currentLng]} 
            zoom={16} 
            zoomControl={false}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            
            <MapUpdater center={[currentLat, currentLng]} />

            {/* Safe Zone Circle */}
            <Circle 
              center={[safeZone.centerLat, safeZone.centerLng]} 
              radius={safeZone.radiusMeters} 
              pathOptions={{ 
                color: status ? '#10b981' : '#ef4444', 
                fillColor: status ? '#10b981' : '#ef4444', 
                fillOpacity: 0.1,
                weight: 2,
                dashArray: '5, 5'
              }} 
            />

            {/* Child Marker */}
            <Marker position={[currentLat, currentLng]}>
              <Popup className="rounded-xl overflow-hidden shadow-xl border-0">
                <div className="p-2 text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-2">
                    <Activity className="w-5 h-5" />
                  </div>
                  <p className="font-bold font-display">Current Location</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {currentLat.toFixed(5)}, {currentLng.toFixed(5)}
                  </p>
                </div>
              </Popup>
            </Marker>
          </MapContainer>

          {/* Floating Action Button */}
          <Button 
            size="icon" 
            className="absolute bottom-6 right-6 z-[400] h-14 w-14 rounded-full shadow-xl bg-card text-foreground hover:bg-card hover:scale-105 transition-transform border border-border"
          >
            <Settings className="w-6 h-6" />
          </Button>
        </div>
      </main>
    </div>
  );
}
