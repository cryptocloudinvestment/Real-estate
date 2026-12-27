import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { OIK_CONTACT } from '../../data/oikContent';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface ResolvedLocation {
  lat: number;
  lng: number;
  title: string;
  address: string;
}

// Resolves V26P+XG Port Harcourt live through Places API (New) rather than hardcoding coordinates
function YardPlacePin() {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!map || !placesLibrary) return;
    let active = true;

    const locate = async () => {
      try {
        const { places } = await placesLibrary.Place.searchByText({
          textQuery: OIK_CONTACT.placeQuery,
          fields: ['location', 'displayName', 'formattedAddress'],
          maxResultCount: 1,
        });

        const match = places?.[0];
        if (!active || !match?.location) return;

        const nextLoc: ResolvedLocation = {
          lat: match.location.lat(),
          lng: match.location.lng(),
          title: match.displayName || OIK_CONTACT.legalName,
          address: match.formattedAddress || OIK_CONTACT.fullAddress,
        };
        setResolved(nextLoc);
        map.setCenter({ lat: nextLoc.lat, lng: nextLoc.lng });
        map.setZoom(15);
      } catch (err) {
        console.error('Unable to resolve yard location via Places API:', err);
        const msg = String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void locate();
    return () => {
      active = false;
    };
  }, [map, placesLibrary]);

  if (!resolved) return null;

  return (
    <>
      <AdvancedMarker
        position={{ lat: resolved.lat, lng: resolved.lng }}
        title={OIK_CONTACT.legalName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#F59E0B" borderColor="#0A0D10" glyphColor="#0A0D10" />
      </AdvancedMarker>
      {infoOpen && (
        <InfoWindow
          position={{ lat: resolved.lat, lng: resolved.lng }}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900 max-w-[210px]">
            <p className="text-xs font-bold leading-snug">{OIK_CONTACT.legalName}</p>
            <p className="mt-1 text-[11px] text-slate-600 leading-snug">
              {resolved.address}
            </p>
            <p className="mt-1 text-[11px] font-mono text-amber-700">{OIK_CONTACT.plusCode}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function OikYardMap({ quotaExceeded }: { quotaExceeded: boolean }) {
  if (!MAPS_API_KEY || quotaExceeded) {
    return (
      <div className="w-full h-[320px] sm:h-[360px] rounded-xl border border-white/10 bg-[#12171D] p-6 flex flex-col justify-between">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-display text-base font-semibold text-white">
              {OIK_CONTACT.legalName}
            </p>
            <p className="mt-1 text-sm text-white/70">{OIK_CONTACT.fullAddress}</p>
            <p className="mt-2 font-mono text-xs text-amber-400">{OIK_CONTACT.plusCode}</p>
          </div>
        </div>
        <a
          href={OIK_CONTACT.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-md transition-colors w-fit"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="w-full h-[320px] sm:h-[360px] rounded-xl overflow-hidden border border-white/15 bg-[#12171D]">
        <APIProvider apiKey={MAPS_API_KEY} region="NG" language="en">
          <Map
            defaultCenter={{ lat: 4.86, lng: 7.03 }}
            defaultZoom={12}
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            gestureHandling="cooperative"
            disableDefaultUI={false}
            style={{ width: '100%', height: '100%' }}
          >
            <YardPlacePin />
          </Map>
        </APIProvider>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-mono text-white/60">{OIK_CONTACT.plusCode}</span>
        <a
          href={OIK_CONTACT.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-medium transition-colors"
        >
          <span>Get directions on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
