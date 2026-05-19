import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { geoCentroid } from 'd3-geo';

const GEO_URL = '/data/tn-districts.json';

/** 5-tier discrete shading for the governance choropleth. */
export const TIERS = [
  { min: 92, color: '#C90F18', label: '92+' },
  { min: 85, color: '#FF5544', label: '85' },
  { min: 75, color: '#FF8A78', label: '75' },
  { min: 60, color: '#FFC9BC', label: '60' },
  { min: 0, color: '#FFE8E4', label: '0' },
];

function tier(v: number): string {
  for (const t of TIERS) if (v >= t.min) return t.color;
  return TIERS[TIERS.length - 1].color;
}

interface DistrictMapProps {
  height: number;
  /** 'select' = single highlighted district + pin; 'metric' = 5-tier choropleth. */
  mode?: 'select' | 'metric';
  selected?: string;
  metric?: Record<string, number>;
  onSelect?: (district: string) => void;
  /** Projection scale multiplier override. Default 9.5. */
  scaleK?: number;
  className?: string;
}

/**
 * The "this system actually knows Tamil Nadu, district by district"
 * moment. Real 30-district GeoJSON. Quiet in onboarding (one solid-red
 * district + a centroid pin so tiny Chennai still reads), the
 * centrepiece on the governance dashboard (5-tier choropleth).
 */
export default function DistrictMap({
  height,
  mode = 'select',
  selected,
  metric = {},
  onSelect,
  scaleK = 9.5,
  className = '',
}: DistrictMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className={className} style={{ height }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: [78.4, 10.85], scale: height * scaleK }}
        width={390}
        height={height}
        style={{ width: '100%', height: '100%' }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) => {
            const sel =
              mode === 'select' && selected
                ? geographies.find(
                    (g) =>
                      g.properties.district.toLowerCase() ===
                      selected.toLowerCase()
                  )
                : null;
            const pin = sel ? geoCentroid(sel) : null;

            return (
              <>
                {geographies.map((geo) => {
                  const name: string = geo.properties.district;
                  const isSel =
                    mode === 'select' &&
                    selected &&
                    name.toLowerCase() === selected.toLowerCase();

                  let fill: string;
                  if (mode === 'metric') {
                    fill = tier(metric[name] ?? 55);
                    if (hovered === name) fill = '#0F1115';
                  } else if (isSel) {
                    fill = '#E5121C';
                  } else {
                    fill = '#F7D7CB';
                  }

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onMouseEnter={() => setHovered(name)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => onSelect?.(name)}
                      style={{
                        default: {
                          fill,
                          stroke: '#FFFFFF',
                          strokeWidth: 0.6,
                          outline: 'none',
                          transition: 'fill 200ms ease',
                        },
                        hover: {
                          fill: mode === 'metric' ? '#0F1115' : fill,
                          stroke: '#FFFFFF',
                          strokeWidth: 0.6,
                          outline: 'none',
                          cursor: onSelect ? 'pointer' : 'default',
                        },
                        pressed: { fill, outline: 'none' },
                      }}
                    />
                  );
                })}

                {pin && (
                  <Marker coordinates={pin as [number, number]}>
                    <circle r={7} fill="#E5121C" stroke="#FFFFFF" strokeWidth={2.5} />
                    <circle r={13} fill="none" stroke="#E5121C" strokeWidth={1} opacity={0.4} />
                  </Marker>
                )}
              </>
            );
          }}
        </Geographies>
      </ComposableMap>
    </div>
  );
}
