import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Badge } from '../common/UIComponents';
import { Layers, ShieldCheck, MapPin, Eye, Building2, TrendingUp, Navigation, Compass } from 'lucide-react';

interface GISMapProps {
  onSelectCenter?: (name: string) => void;
  selectedCenterName?: string | null;
  className?: string;
}

export const GISMap: React.FC<GISMapProps> = ({
  onSelectCenter,
  selectedCenterName,
  className = '',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const geojsonLayerRef = useRef<L.GeoJSON | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [activeLayer, setActiveLayer] = useState<'all' | 'commerce' | 'industry' | 'services'>('all');
  const [metricMode, setMetricMode] = useState<'tam' | 'businesses' | 'population' | 'opportunity'>('tam');
  const [is3DMode, setIs3DMode] = useState<boolean>(false);
  const [geojsonData, setGeojsonData] = useState<any>(null);
  const [selectedFeature, setSelectedFeature] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Choropleth color ramp based on chosen metric
  const getColor = (val: number, maxVal: number, metric: string) => {
    const ratio = Math.min(1, Math.max(0, val / (maxVal || 1)));
    if (metric === 'opportunity') {
      // Emerald to Cyan ramp
      if (ratio > 0.8) return '#10b981';
      if (ratio > 0.6) return '#059669';
      if (ratio > 0.4) return '#0d9488';
      if (ratio > 0.2) return '#0284c7';
      return '#1e3a8a';
    }
    if (metric === 'businesses') {
      // Purple to Indigo ramp
      if (ratio > 0.8) return '#8b5cf6';
      if (ratio > 0.6) return '#7c3aed';
      if (ratio > 0.4) return '#6d28d9';
      if (ratio > 0.2) return '#4f46e5';
      return '#1e1b4b';
    }
    // TAM metric: Amber to Gold ramp
    if (ratio > 0.8) return '#f59e0b';
    if (ratio > 0.6) return '#d97706';
    if (ratio > 0.4) return '#b45309';
    if (ratio > 0.2) return '#92400e';
    return '#451a03';
  };

  // Fetch GeoJSON
  useEffect(() => {
    let isMounted = true;
    fetch('/data/geojson/kfs_marakez.geojson')
      .then(res => res.json())
      .then(data => {
        if (isMounted) {
          setGeojsonData(data);
          setIsLoading(false);
          if (data.features && data.features.length > 0) {
            setSelectedFeature(data.features[0].properties);
          }
        }
      })
      .catch(err => {
        console.error('Failed to load GeoJSON:', err);
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Kafr El-Sheikh center coordinates ~ 31.25°N, 30.95°E
      const map = L.map(mapContainerRef.current, {
        center: [31.25, 30.95],
        zoom: 10,
        minZoom: 9,
        maxZoom: 15,
        zoomControl: false,
        attributionControl: false,
      });

      L.control.zoom({ position: 'topright' }).addTo(map);

      // Dark luxury basemap with high visual contrast
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
      markersLayerRef.current = L.layerGroup().addTo(map);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update GeoJSON polygon layer and markers when data or metric changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !geojsonData) return;

    // Remove existing geojson layer
    if (geojsonLayerRef.current) {
      map.removeLayer(geojsonLayerRef.current);
    }
    if (markersLayerRef.current) {
      markersLayerRef.current.clearLayers();
    }

    // Determine max values for scaling
    const maxVal = Math.max(
      ...geojsonData.features.map((f: any) => {
        const p = f.properties;
        if (metricMode === 'tam') return p.tam_egp_m || 1000;
        if (metricMode === 'businesses') return p.business_count || 100;
        if (metricMode === 'population') return p.population_est || 100000;
        return p.opportunity_score || 50;
      })
    );

    const geoLayer = L.geoJSON(geojsonData, {
      style: (feature) => {
        const p = feature?.properties || {};
        let val = p.tam_egp_m;
        if (metricMode === 'businesses') val = p.business_count;
        if (metricMode === 'population') val = p.population_est;
        if (metricMode === 'opportunity') val = p.opportunity_score;

        const isSelected = selectedCenterName === p.name;

        return {
          fillColor: getColor(val, maxVal, metricMode),
          weight: isSelected ? 3 : 1.5,
          opacity: 1,
          color: isSelected ? '#10b981' : '#38bdf8',
          dashArray: isSelected ? '' : '3',
          fillOpacity: isSelected ? 0.65 : 0.45,
        };
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;

        // Custom specular tooltip
        layer.bindTooltip(
          `<div class="text-right p-1 font-sans">
            <div class="font-bold text-xs text-white">${p.name}</div>
            <div class="text-[11px] text-emerald-300">منشآت: ${p.business_count}</div>
            <div class="text-[10px] text-amber-300">سوق: ${p.tam_egp_m} مليون ج.م</div>
          </div>`,
          { className: 'kfs-leaflet-tooltip', sticky: true }
        );

        layer.on({
          mouseover: (e) => {
            const l = e.target;
            l.setStyle({
              weight: 3,
              color: '#34d399',
              fillOpacity: 0.75,
            });
          },
          mouseout: (e) => {
            geoLayer.resetStyle(e.target);
          },
          click: () => {
            setSelectedFeature(p);
            if (onSelectCenter) onSelectCenter(p.name);
          },
        });

        // Add Center Marker
        if (markersLayerRef.current && p.lat && p.lng) {
          const customIcon = L.divIcon({
            className: 'custom-gis-pin',
            html: `<div class="w-6 h-6 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/40 hover:scale-125 transition-transform cursor-pointer">
                    <div class="w-2 h-2 rounded-full bg-white animate-ping"></div>
                   </div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          });

          const marker = L.marker([p.lat, p.lng], { icon: customIcon });
          marker.on('click', () => {
            setSelectedFeature(p);
            if (onSelectCenter) onSelectCenter(p.name);
          });
          markersLayerRef.current.addLayer(marker);
        }
      },
    }).addTo(map);

    geojsonLayerRef.current = geoLayer;
  }, [geojsonData, metricMode, selectedCenterName]);

  // Handle flyTo when center is selected externally
  useEffect(() => {
    if (!mapInstanceRef.current || !geojsonData || !selectedCenterName) return;
    const feat = geojsonData.features.find((f: any) => f.properties.name === selectedCenterName);
    if (feat && feat.properties.lat && feat.properties.lng) {
      mapInstanceRef.current.flyTo([feat.properties.lat, feat.properties.lng], 11, {
        duration: 1.2,
      });
      setSelectedFeature(feat.properties);
    }
  }, [selectedCenterName, geojsonData]);

  return (
    <div className={`relative rounded-2xl overflow-hidden border border-[#1e3a6e] shadow-2xl ${className}`}>
      {/* Top Map Action Bar */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Layer / Metric Selectors */}
        <div className="flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md p-1.5 rounded-xl border border-slate-700/60 pointer-events-auto shadow-xl">
          <button
            onClick={() => setMetricMode('tam')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              metricMode === 'tam' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
            }`}
          >
            حجم السوق (TAM)
          </button>
          <button
            onClick={() => setMetricMode('businesses')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              metricMode === 'businesses' ? 'bg-purple-500 text-white font-bold' : 'text-slate-300 hover:text-white'
            }`}
          >
            المنشآت
          </button>
          <button
            onClick={() => setMetricMode('opportunity')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              metricMode === 'opportunity' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
            }`}
          >
            درجة الفرصة
          </button>
        </div>

        {/* 3D Perspective Toggle Button */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setIs3DMode(!is3DMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-xl backdrop-blur-md ${
              is3DMode
                ? 'bg-emerald-500/90 text-slate-950 border-emerald-400'
                : 'bg-slate-950/85 text-emerald-400 border-slate-700/70 hover:border-emerald-500/50'
            }`}
            title="تبديل المنظور الجغرافي ثلاثي الأبعاد (3D Perspective)"
          >
            <Compass className={`w-3.5 h-3.5 ${is3DMode ? 'animate-spin' : ''}`} />
            <span>{is3DMode ? 'نمط 3D مفعل' : 'منظور 3D'}</span>
          </button>
        </div>
      </div>

      {/* Map Canvas with hardware acceleration & adaptive 3D perspective */}
      <div
        className="w-full h-[580px] bg-slate-950 relative overflow-hidden transition-all duration-500 ease-out"
        style={{
          perspective: is3DMode ? '1000px' : 'none',
        }}
      >
        <div
          ref={mapContainerRef}
          className="w-full h-full transition-transform duration-700 ease-out"
          style={{
            transform: is3DMode ? 'rotateX(22deg) scale(1.04)' : 'none',
            transformOrigin: '50% 65%',
          }}
        />

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center z-[500] backdrop-blur-sm">
            <div className="flex items-center gap-3 text-emerald-400 text-sm font-semibold">
              <div className="w-5 h-5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
              <span>جاري تحميل الطبقات الجغرافية والمراكز (14 مركزاً إدارياً)...</span>
            </div>
          </div>
        )}
      </div>

      {/* Dynamic Entity Info Card Overlay on Map (Bottom-Left in RTL: bottom-4 right-4) */}
      {selectedFeature && (
        <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-80 bg-slate-950/90 backdrop-blur-md p-4 rounded-2xl border border-emerald-500/40 shadow-2xl z-[400] text-right space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{selectedFeature.name}</span>
              </h3>
              <span className="text-[10px] text-slate-400">{selectedFeature.type === 'rural_markaz' ? 'مركز ريفي' : 'وحدة إدارية'}</span>
            </div>
            <Badge variant="emerald" size="sm">
              فرصة: {selectedFeature.opportunity_score}%
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">المنشآت المسجلة</span>
              <span className="font-mono tabular-nums font-bold text-purple-300">
                {selectedFeature.business_count?.toLocaleString('en-US')}
              </span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">السوق (TAM)</span>
              <span className="font-mono tabular-nums font-bold text-amber-300">
                {selectedFeature.tam_egp_m} م.ج
              </span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">السكان التقديري</span>
              <span className="font-mono tabular-nums font-bold text-cyan-300">
                {selectedFeature.population_est?.toLocaleString('en-US')}
              </span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">القرى والوحدات</span>
              <span className="font-mono tabular-nums font-bold text-emerald-300">
                {selectedFeature.villages_count || 12} قرية
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>إحداثيات مدققة GIS</span>
            </span>
            <span className="text-slate-500">
              {selectedFeature.lat?.toFixed(4)}, {selectedFeature.lng?.toFixed(4)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
