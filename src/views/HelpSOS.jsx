import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Phone, 
  AlertTriangle, 
  Shield, 
  Heart, 
  ShieldAlert, 
  X, 
  MapPin, 
  Clock, 
  Navigation, 
  PhoneCall,
  Activity,
  Plus,
  Minus,
  Compass,
  Lock,
  Zap,
  Check,
  Compass as LocateIcon
} from 'lucide-react';

export default function HelpSOS() {
  const { 
    showToast, 
    speakText, 
    sosActivated, 
    sosCountdown, 
    triggerSos, 
    cancelSos, 
    t 
  } = useApp();

  // Dynamic Leaflet Loading States
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [mapError, setMapError] = useState(null);
  
  // Geolocation States
  const [userCoords, setUserCoords] = useState(null);
  const [manuallySelectedCoords, setManuallySelectedCoords] = useState(null);
  const [gpsPermissionDenied, setGpsPermissionDenied] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  // Leaflet Refs
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef(null);

  // Map hotspots pins dataset matching Guindy, Chennai / Anna University coordinates
  const hotspots = [
    {
      id: "admin-block",
      title: "Admin Block - Safety Office",
      location: "Admin Building, Block A, Room 102",
      hours: "Open 24/7",
      phone: "1800-180-5522",
      lat: 13.0128,
      lng: 80.2355,
      iconType: "admin"
    },
    {
      id: "medical-unit",
      title: "Medical Unit - Trauma Center",
      location: "Medical Wing, Ground Floor",
      hours: "Open 24/7",
      phone: "108",
      lat: 13.0118,
      lng: 80.2362,
      iconType: "medical"
    },
    {
      id: "main-gate",
      title: "Main Gate - Security Post",
      location: "Campus Main Entrance Gate",
      hours: "Open 24/7",
      phone: "10581",
      lat: 13.0142,
      lng: 80.2341,
      iconType: "gate"
    },
    {
      id: "police-post",
      title: "Police Post - Guindy Substation",
      location: "Guindy Police Station Kiosk",
      hours: "Open 24/7",
      phone: "100 / 112",
      lat: 13.0105,
      lng: 80.2325,
      iconType: "police"
    },
    {
      id: "au-health-centre",
      title: "Anna University Health Centre (Hospital)",
      location: "AU Campus, Sardar Patel Road",
      hours: "Open 24/7",
      phone: "044-22358292",
      lat: 13.0125,
      lng: 80.2390,
      iconType: "medical"
    },
    {
      id: "guindy-hospital",
      title: "King Institute Hospital",
      location: "Guindy Preventive Medicine Wing",
      hours: "Open 24/7",
      phone: "044-22501520",
      lat: 13.0160,
      lng: 80.2185,
      iconType: "medical"
    },
    {
      id: "guindy-police-station",
      title: "Guindy Police Station",
      location: "Sardar Patel Road, Near Metro",
      hours: "Open 24/7",
      phone: "044-22350100",
      lat: 13.0090,
      lng: 80.2225,
      iconType: "police"
    },
    {
      id: "kasturba-police-kiosk",
      title: "Kasturba Nagar Police Post",
      location: "Adyar Sardar Patel Road",
      hours: "Open 24/7",
      phone: "044-22350200",
      lat: 13.0075,
      lng: 80.2440,
      iconType: "police"
    }
  ];

  const [selectedPin, setSelectedPin] = useState(hotspots[0]);

  // helplines data list matching mockup image
  const contacts = [
    { 
      label: "TN Drug Prevention Helpline", 
      phone: "10581", 
      dept: "DRUG — FREE TAMIL NADU CAMPAIGN", 
      info: "State level reporting portal. 100% confidential drug abuse helpline.",
      icon: ShieldAlert,
      color: "border-primary/20 hover:border-primary/50 text-primary bg-primary/5" 
    },
    { 
      label: "UGC Anti-Ragging Helpline", 
      phone: "1800-180-5522", 
      dept: "NATIONAL ANTI-RAGGING DESK", 
      info: "Toll-free national helpline. Immediate intervention in under 24 hours.",
      icon: ShieldAlert,
      color: "border-amber-500/20 hover:border-amber-500/50 text-amber-500 bg-amber-500/5" 
    },
    { 
      label: "TN Police Emergency", 
      phone: "100 / 112", 
      dept: "TAMIL NADU POLICE CONTROL ROOM", 
      info: "Immediate emergency police dispatch and tactical support.",
      icon: AlertTriangle,
      color: "border-red-500/20 hover:border-red-500/50 text-red-500 bg-red-500/5" 
    },
    { 
      label: "TN Medical Ambulance Support", 
      phone: "108", 
      dept: "STATE TRAUMA RESPONSE UNIT", 
      info: "Emergency medical, ambulance, and first-responder mobilization.",
      icon: Shield,
      color: "border-emerald-500/20 hover:border-emerald-500/50 text-emerald-500 bg-emerald-500/5" 
    },
    { 
      label: "TN Women & Student Welfare line", 
      phone: "181", 
      dept: "CHIEF MINISTER'S SAFETY SUPPORT", 
      info: "State welfare counseling, assistance, and guidance line.",
      icon: Heart,
      color: "border-slate-800 hover:border-gold/25 text-slate-400 bg-slate-900/40" 
    }
  ];

  // Dynamic CDNs loaders for Leaflet maps
  useEffect(() => {
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }

    // Load CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    link.crossOrigin = '';
    document.head.appendChild(link);

    // Load JS
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.crossOrigin = '';
    script.onload = () => {
      setLeafletLoaded(true);
    };
    script.onerror = () => {
      setMapError("Failed to initialize maps plugin library.");
    };
    document.body.appendChild(script);
  }, []);

  // Request actual user location using Geolocation API
  const requestUserLocation = () => {
    if (!navigator.geolocation) {
      setMapError("Geolocation is not supported by this browser.");
      return;
    }

    setGpsLoading(true);
    setGpsPermissionDenied(false);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserCoords(coords);
        setManuallySelectedCoords(null);
        setGpsLoading(false);

        // Center map to actual GPS position if map instance is initialized
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([coords.lat, coords.lng], 15);
        }
      },
      (error) => {
        console.error("GPS access blocked:", error);
        setGpsPermissionDenied(true);
        setGpsLoading(false);
        showToast("Location Unavailable", "Please select a virtual starting point on the map manually.", "error");
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  // Run location request on mount
  useEffect(() => {
    requestUserLocation();
  }, []);

  // Initialize Leaflet map instance
  useEffect(() => {
    if (!leafletLoaded || !mapContainerRef.current) return;

    const L = window.L;
    // Default fallback center (Guindy / Anna University, Chennai)
    const fallbackCenter = [13.0125, 80.2350];

    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false
    }).setView(fallbackCenter, 15);

    // Use a premium dark tile layer that perfectly matches SafeZone dark theme styling
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(map);

    mapInstanceRef.current = map;
    markersGroupRef.current = L.layerGroup().addTo(map);

    // Map click sets manual reference coords if GPS is unavailable
    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      setManuallySelectedCoords({ lat, lng });
      setUserCoords(null);
      showToast("Manual Location Set", `Coordinates updated successfully to custom selection.`, "success");
    });

    renderMarkers();

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [leafletLoaded]);

  // Reactive markers update hook
  useEffect(() => {
    if (leafletLoaded && mapInstanceRef.current) {
      renderMarkers();
    }
  }, [leafletLoaded, userCoords, manuallySelectedCoords, selectedPin]);

  // Custom marker rendering
  const renderMarkers = () => {
    const map = mapInstanceRef.current;
    const group = markersGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    const L = window.L;

    // 1. Draw Support Markers
    hotspots.forEach((pin) => {
      let icon;
      const isSelected = selectedPin.id === pin.id;
      
      if (pin.iconType === "admin") {
        icon = L.divIcon({
          html: `<div class="w-9 h-9 rounded-full bg-slate-950 border-2 border-amber-500 shadow-lg shadow-amber-500/20 flex items-center justify-center text-sm font-black text-amber-500 transition-all ${isSelected ? 'ring-4 ring-amber-500/35 scale-110 border-gold' : 'hover:scale-105'}">🔑</div>`,
          className: 'custom-leaflet-marker-wrapper',
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });
      } else if (pin.iconType === "medical") {
        icon = L.divIcon({
          html: `<div class="w-9 h-9 rounded-full bg-slate-950 border-2 border-primary shadow-lg shadow-primary/20 flex items-center justify-center text-sm font-black text-primary transition-all ${isSelected ? 'ring-4 ring-primary/35 scale-110 border-electric' : 'hover:scale-105'}">🏥</div>`,
          className: 'custom-leaflet-marker-wrapper',
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });
      } else if (pin.iconType === "gate") {
        icon = L.divIcon({
          html: `<div class="w-9 h-9 rounded-full bg-slate-950 border-2 border-emerald-500 shadow-lg shadow-emerald-500/20 flex items-center justify-center text-sm font-black text-emerald-500 transition-all ${isSelected ? 'ring-4 ring-emerald-500/35 scale-110 border-green' : 'hover:scale-105'}">🚪</div>`,
          className: 'custom-leaflet-marker-wrapper',
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });
      } else {
        icon = L.divIcon({
          html: `<div class="w-9 h-9 rounded-full bg-slate-950 border-2 border-red-500 shadow-lg shadow-red-500/20 flex items-center justify-center text-sm font-black text-red-500 transition-all ${isSelected ? 'ring-4 ring-red-500/35 scale-110 border-danger' : 'hover:scale-105'}">🚨</div>`,
          className: 'custom-leaflet-marker-wrapper',
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });
      }

      const marker = L.marker([pin.lat, pin.lng], { icon })
        .on('click', () => {
          setSelectedPin(pin);
        });

      group.addLayer(marker);
    });

    // 2. Draw active user reference position marker
    const activeCoords = userCoords || manuallySelectedCoords;
    if (activeCoords) {
      const userIcon = L.divIcon({
        html: `
          <div class="relative flex items-center justify-center">
            <div class="absolute w-8 h-8 rounded-full bg-blue-500/30 animate-ping"></div>
            <div class="relative w-5 h-5 rounded-full ${userCoords ? 'bg-blue-600' : 'bg-amber-600'} border-2 border-white shadow-md flex items-center justify-center text-[10px] font-black text-white">
              ${userCoords ? '👤' : '📍'}
            </div>
          </div>
        `,
        className: 'custom-leaflet-marker-wrapper',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const userMarker = L.marker([activeCoords.lat, activeCoords.lng], { icon: userIcon });
      group.addLayer(userMarker);
    }
  };

  // Haversine Distance Calculator
  const getHaversineDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Earth radius in metres
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // in metres
  };

  // Calculate dynamic distance and time strings
  const getDistanceDetails = (pin) => {
    const activeCoords = userCoords || manuallySelectedCoords;
    if (!activeCoords) {
      return {
        distanceStr: "Select reference location",
        timeStr: "N/A",
        rawMeters: null
      };
    }

    const distMeters = getHaversineDistance(
      activeCoords.lat,
      activeCoords.lng,
      pin.lat,
      pin.lng
    );

    let distanceStr = "";
    if (distMeters < 1000) {
      distanceStr = `${Math.round(distMeters)}m away`;
    } else {
      distanceStr = `${(distMeters / 1000).toFixed(1)} km away`;
    }

    // Walking speed: ~1.4 m/s (84 meters per min)
    const minutes = Math.ceil(distMeters / 84);
    const timeStr = minutes === 1 ? "1 min walk" : `${minutes} min walk`;

    return {
      distanceStr,
      timeStr,
      rawMeters: distMeters
    };
  };

  const simulateCall = (contactName, phoneNum) => {
    showToast("Dialing Contact", `Simulating call to ${contactName} (${phoneNum})...`);
    speakText(`Calling ${contactName}`);
  };

  const activeDetails = getDistanceDetails(selectedPin);

  return (
    <div className="space-y-10 pb-12 select-none">
      
      {/* 1. TOP HEADER & SOS TARGET ZONE CONTAINER */}
      <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 sm:p-8 rounded-3.5xl shadow-md relative overflow-hidden">
        
        {/* Pulsing Emergency Radar Backlight */}
        <div className={`absolute -right-20 -top-20 w-96 h-96 rounded-full blur-[100px] -z-10 transition-all duration-1000 ${
          sosActivated ? 'bg-danger/30 animate-pulse scale-125' : 'bg-[#e24e34]/5'
        }`} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          {/* Left Area: Title and Alert description */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3.5xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                Help &amp; SOS <ShieldAlert className="w-7 h-7 text-primary animate-pulse-safe" />
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1.5 font-semibold">
                Get immediate help or connect with official support services.
              </p>
            </div>

            {/* Info Banners */}
            <div className="space-y-4">
              <div className="flex gap-3.5 items-start">
                <div className="p-1 bg-primary/10 text-primary rounded-lg mt-0.5">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-extrabold text-xs text-slate-800 dark:text-white flex items-center gap-2">
                    Trigger SOS Alert
                    <span className="text-[8px] bg-danger/15 text-danger border border-danger/25 px-1.5 py-0.5 rounded font-black">
                      High Priority
                    </span>
                  </span>
                  <p className="text-[11px] text-slate-450 mt-1 font-semibold leading-normal">
                    Send an immediate alert to campus security and nearby support teams with your location.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="p-1 bg-[#1a120b] text-gold rounded-lg mt-0.5">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-extrabold text-xs text-slate-800 dark:text-white">
                    Your Safety. Our Priority.
                  </span>
                  <p className="text-[11px] text-slate-450 mt-1 font-semibold leading-normal">
                    Your identity will be <span className="text-gold font-bold">kept safe and confidential.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Area: SOS Ring Button */}
          <div className="md:col-span-1 flex flex-col items-center justify-center space-y-3">
            <div className="relative flex items-center justify-center">
              {/* Pulsing Radar Ring wave elements */}
              <div className="absolute w-36 h-36 rounded-full border border-[#ff3b47]/35 animate-ping opacity-60 pointer-events-none" />
              <div className="absolute w-44 h-44 rounded-full border border-[#ff3b47]/20 animate-pulse opacity-40 pointer-events-none" />
              <button
                onClick={triggerSos}
                className="w-28 h-28 bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white rounded-full flex flex-col items-center justify-center font-black text-xl shadow-xl shadow-danger/20 hover:scale-105 active:scale-95 transition-all outline-none border-8 border-red-200 dark:border-red-950/20 z-10"
              >
                <span>SOS</span>
              </button>
            </div>
            <span className="text-[9px] text-slate-400 font-black tracking-wider block uppercase select-all">
              TAP FOR IMMEDIATE ASSISTANCE
            </span>
          </div>

        </div>

        {/* SOS COUNTDOWN MODAL OVERLAY IN-CARD */}
        {sosActivated && (
          <div className="absolute inset-0 bg-[#090706]/95 backdrop-blur-md flex flex-col items-center justify-center z-30 rounded-3.5xl space-y-4 py-8 animate-fade-in">
            <div className="text-6xl font-black text-danger animate-bounce">
              {sosCountdown}s
            </div>
            <div className="text-center">
              <h3 className="text-base font-extrabold text-white">Triggering Emergency Protocol...</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 max-w-xs mx-auto leading-relaxed font-semibold">
                An emergency alert with your real-time GPS details is being sent. Click cancel below to stop dispatch.
              </p>
            </div>
            <button
              onClick={cancelSos}
              className="bg-slate-800 hover:bg-slate-700 text-white font-black px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow"
            >
              <X className="w-4 h-4" />
              <span>Cancel Dispatch</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. OFFICIAL AWARENESS HELPLINES SECTION */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Activity className="w-4.5 h-4.5 text-primary" />
          <span>Official Awareness Helplines</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {contacts.map((contact, idx) => {
            const Icon = contact.icon;
            // Center the 5th card in grid on desktop by adding col-span helper
            const isLast = idx === 4;

            return (
              <div
                key={idx}
                className={`border p-5 rounded-3.5xl shadow-sm flex flex-col justify-between gap-4 transition-all bg-white dark:bg-darkbg-card hover:scale-[1.01] ${contact.color} ${
                  isLast ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-white dark:bg-darkbg border border-slate-200/50 dark:border-gold/15 shrink-0">
                      <Icon className="w-5 h-5 text-current" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-[13px] font-black text-slate-800 dark:text-white">
                        {contact.label}
                      </h4>
                      <span className="text-[8px] text-slate-450 font-black uppercase tracking-wider block mt-0.5">
                        {contact.dept}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-450 leading-relaxed font-semibold">
                    {contact.info}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-gold/10">
                  <span className="text-xs font-black text-slate-800 dark:text-white">
                    ☎️ {contact.phone}
                  </span>
                  <button
                    onClick={() => simulateCall(contact.label, contact.phone)}
                    className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-xl transition-all shadow text-[10px] font-black tracking-wider flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Quick Call</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. INTERACTIVE CAMPUS SAFETY MAP SECTION */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <MapPin className="w-4.5 h-4.5 text-primary" />
          <span>Interactive Campus Support Map</span>
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-gold/15 p-6 rounded-3.5xl shadow-sm">
          
          {/* Real Leaflet Map Canvas */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-2.5xl border border-slate-100 dark:border-gold/15 bg-slate-900/40">
            
            {/* Map Container mount point */}
            <div 
              ref={mapContainerRef} 
              className="w-full h-80 z-10" 
            />

            {/* Locate Me and Zoom Controls overlay */}
            <div className="absolute right-4 bottom-4 z-20 flex flex-col gap-1.5">
              <button 
                onClick={() => {
                  if (mapInstanceRef.current) {
                    mapInstanceRef.current.zoomIn();
                  }
                }}
                className="w-8 h-8 rounded-lg bg-slate-900/80 dark:bg-[#120a05] text-slate-200 flex items-center justify-center border border-slate-700/50 hover:bg-slate-800 transition-colors outline-none cursor-pointer"
                title="Zoom In"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  if (mapInstanceRef.current) {
                    mapInstanceRef.current.zoomOut();
                  }
                }}
                className="w-8 h-8 rounded-lg bg-slate-900/80 dark:bg-[#120a05] text-slate-200 flex items-center justify-center border border-slate-700/50 hover:bg-slate-800 transition-colors outline-none cursor-pointer"
                title="Zoom Out"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button 
                onClick={requestUserLocation}
                className={`w-8 h-8 rounded-lg bg-slate-900/80 dark:bg-[#120a05] text-slate-200 flex items-center justify-center border border-slate-700/50 hover:bg-slate-800 transition-colors outline-none cursor-pointer ${gpsLoading ? 'animate-spin' : ''}`}
                title="Locate Me"
              >
                <LocateIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Error or Denied GPS Alert Badge overlay */}
            {gpsPermissionDenied && (
              <div className="absolute top-4 left-4 right-4 z-20 bg-danger/15 border border-danger/30 text-danger p-3 rounded-xl text-[11px] font-extrabold flex items-center justify-between backdrop-blur-md shadow-md">
                <span>Location unavailable — click any location on the map to set reference point manually.</span>
                <LocateIcon className="w-3.5 h-3.5 text-danger shrink-0 ml-2" />
              </div>
            )}

            {/* GPS Signal badge if successful */}
            {userCoords && (
              <span className="absolute top-4 left-4 z-20 text-[9px] font-black bg-slate-900/80 dark:bg-slate-950/80 text-white px-3 py-1 rounded-full tracking-wider border border-white/5 flex items-center gap-1.5 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                GPS ACTIVE
              </span>
            )}

            {/* Loader fallback before leaflet loads */}
            {!leafletLoaded && (
              <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center text-slate-400 gap-3">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs font-bold uppercase tracking-wider">Initializing Live Satellite Map...</span>
              </div>
            )}
          </div>

          {/* Interactive Help-Center details Drawer */}
          <div className="bg-[#0c0906]/90 p-6 rounded-2.5xl border border-[#241a0e] flex flex-col justify-between space-y-6">
            
            {/* Title Header */}
            <div className="space-y-3">
              <span className="text-[9px] uppercase font-black text-slate-550 tracking-wider">HELP CENTER DETAILS</span>
              
              <div className="space-y-1">
                <h4 className="text-sm sm:text-base font-black text-white leading-snug">
                  {selectedPin.title}
                </h4>
                <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>{selectedPin.location}</span>
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-[#241a0e]" />

            {/* Info Metrics */}
            <div className="space-y-3.5 text-xs text-slate-400 font-semibold">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] text-slate-500 font-black">
                  <Navigation className="w-3.5 h-3.5" />
                  <span>DISTANCE</span>
                </span>
                <span className="text-white font-black">
                  {activeDetails.distanceStr}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] text-slate-500 font-black">
                  <Clock className="w-3.5 h-3.5" />
                  <span>EST. TIME</span>
                </span>
                <span className="text-white font-black">
                  {activeDetails.timeStr}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] text-slate-500 font-black">
                  <Clock className="w-3.5 h-3.5" />
                  <span>HOURS</span>
                </span>
                <span className="text-white font-black">
                  {selectedPin.hours}
                </span>
              </div>
            </div>

            {/* Support Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => simulateCall(selectedPin.title, selectedPin.phone)}
                className="w-full py-4 bg-primary hover:bg-primary-dark text-slate-950 rounded-2xl text-xs font-black transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Center Support</span>
              </button>
              <p className="text-[9.5px] text-slate-500 text-center font-semibold">
                Directions are computed based on your current coordinates.
              </p>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
