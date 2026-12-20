import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { AlertCircle, Car, ExternalLink, MapPin, Navigation, Route } from 'lucide-react';
import { MFR_INFO } from '../data/mfrData';

interface RouteResult {
  distanceMeters: number;
  duration: string;
  encodedPolyline: string;
}

function formatDuration(rawDuration: string): string {
  const seconds = parseInt(rawDuration.replace('s', ''), 10);
  if (!Number.isFinite(seconds) || seconds <= 0) return rawDuration;
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const rem = mins % 60;
  return `${h} h ${rem.toString().padStart(2, '0')}`;
}

function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '';
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
}

const RoutePolylineOverlay: React.FC<{ encodedPolyline: string | null }> = ({
  encodedPolyline,
}) => {
  const map = useMap();
  const geometryLib = useMapsLibrary('geometry');

  useEffect(() => {
    if (!map || !geometryLib || !encodedPolyline) return;
    const path = geometryLib.encoding.decodePath(encodedPolyline);
    const polyline = new google.maps.Polyline({
      path,
      map,
      strokeColor: '#8B651B',
      strokeOpacity: 0.95,
      strokeWeight: 5,
    });

    if (path.length > 1) {
      const bounds = new google.maps.LatLngBounds();
      path.forEach((pt) => bounds.extend(pt));
      map.fitBounds(bounds, 48);
    }

    return () => {
      polyline.setMap(null);
    };
  }, [map, geometryLib, encodedPolyline]);

  return null;
};

export const MfrInteractiveMap: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

  const [showInfo, setShowInfo] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [originInput, setOriginInput] = useState('Coutances, France');
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);

  useEffect(() => {
    const win = window as unknown as { gm_authFailure?: () => void };
    win.gm_authFailure = () => {
      setAuthError(
        'Échec d’authentification Google Maps (gm_authFailure). Vérifiez les restrictions de votre clé API et les services activés dans Google Cloud Console.'
      );
    };
    return () => {
      delete win.gm_authFailure;
    };
  }, []);

  const handleComputeRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    const origin = originInput.trim();
    if (!origin) return;

    setRouteLoading(true);
    setRouteError(null);

    try {
      const resp = await fetch('/api/routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin,
          destination: {
            latitude: MFR_INFO.coordinates.lat,
            longitude: MFR_INFO.coordinates.lng,
          },
          travelMode: 'DRIVE',
        }),
      });
      const data = await resp.json().catch(() => null);
      if (!resp.ok) {
        throw new Error(
          data?.error ||
            `Impossible de calculer l’itinéraire (erreur ${resp.status}).`
        );
      }
      const firstRoute = data?.routes?.[0];
      if (!firstRoute) {
        throw new Error('Aucun itinéraire routier trouvé pour cette adresse de départ.');
      }
      setRouteResult({
        distanceMeters: firstRoute.distanceMeters ?? 0,
        duration: firstRoute.duration ?? '',
        encodedPolyline: firstRoute.polyline?.encodedPolyline ?? '',
      });
    } catch (err) {
      setRouteResult(null);
      setRouteError(
        err instanceof Error
          ? err.message
          : 'Erreur lors du calcul d’itinéraire via Google Maps Routes API.'
      );
    } finally {
      setRouteLoading(false);
    }
  };

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${MFR_INFO.coordinates.lat},${MFR_INFO.coordinates.lng}`;

  return (
    <div className="rounded-3xl bg-white border border-[#DFD7CD] overflow-hidden shadow-xs">
      {/* Barre de calcul d'itinéraire */}
      <div className="p-5 sm:p-6 bg-[#F7F4EF] border-b border-[#EDE6DC] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#101820] flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#8B651B]" aria-hidden="true" />
              Plan d’accès & Calcul d’itinéraire
            </h2>
            <p className="text-xs text-[#4A5562] mt-0.5">
              {MFR_INFO.fullAddress} — Coordonnées GPS : {MFR_INFO.coordinates.lat},{' '}
              {MFR_INFO.coordinates.lng}
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#DFD7CD] hover:border-[#101820] text-xs font-bold text-[#101820] transition-colors shrink-0"
          >
            Ouvrir dans Google Maps
            <ExternalLink className="w-3.5 h-3.5 text-[#8B651B]" aria-hidden="true" />
          </a>
        </div>

        <form onSubmit={handleComputeRoute} className="flex flex-col sm:flex-row gap-2.5">
          <label htmlFor="route-origin" className="sr-only">
            Votre commune ou adresse de départ
          </label>
          <input
            id="route-origin"
            type="text"
            value={originInput}
            onChange={(e) => setOriginInput(e.target.value)}
            placeholder="Votre ville de départ (ex. Coutances, Saint-Lô, Granville…)"
            className="flex-1 rounded-xl bg-white border border-[#DFD7CD] px-4 py-2.5 text-sm text-[#101820]"
          />
          <button
            type="submit"
            disabled={routeLoading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#101820] hover:bg-[#222C36] disabled:opacity-60 text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
          >
            <Route className="w-4 h-4 text-[#ECC747]" aria-hidden="true" />
            {routeLoading ? 'Calcul en cours…' : 'Calculer mon trajet'}
          </button>
        </form>

        {routeResult && (
          <div
            role="status"
            className="rounded-xl bg-[#EDF5F0] border border-[#C5DFD0] px-4 py-3 text-sm text-[#224B38] flex flex-wrap items-center justify-between gap-2"
          >
            <span className="inline-flex items-center gap-2 font-bold">
              <Car className="w-4 h-4" aria-hidden="true" />
              Trajet estimé depuis {originInput} :
            </span>
            <span>
              <strong>{formatDistance(routeResult.distanceMeters)}</strong> • environ{' '}
              <strong>{formatDuration(routeResult.duration)}</strong> en voiture
            </span>
          </div>
        )}

        {routeError && (
          <div
            role="alert"
            className="rounded-xl bg-[#FBF0EC] border border-[#ECC8BC] px-4 py-3 text-xs sm:text-sm text-[#7E341D] flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{routeError}</span>
          </div>
        )}
      </div>

      {/* Zone Carte interactive Google Maps (hauteur explicite obligatoire) */}
      {!apiKey || authError ? (
        <div
          role="alert"
          className="p-6 sm:p-8 bg-[#FBF7EE] text-[#101820] space-y-4 min-h-[260px] flex flex-col justify-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-[#A44A2F] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h3 className="font-display text-base font-bold text-[#101820]">
                Carte interactive Google Maps en attente de clé API
              </h3>
              <p className="text-sm text-[#222C36] leading-relaxed">
                {authError ??
                  'La variable d’environnement VITE_GOOGLE_MAPS_API_KEY n’est pas encore configurée. Ajoutez une clé client Google Maps Platform (restreinte par référent HTTP) dans votre fichier .env pour activer la carte interactive et le marqueur personnalisé.'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#DFD7CD] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-[#8B651B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="block">{MFR_INFO.name}</strong>
                <span className="text-[#4A5562]">{MFR_INFO.fullAddress}</span>
              </div>
            </div>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#CEAB5D] hover:bg-[#BFA051] text-[#101820] text-xs font-bold shrink-0"
            >
              Lancer l’itinéraire GPS
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <APIProvider apiKey={apiKey} language="fr" region="FR">
          <div className="w-full h-[420px]">
            <Map
              defaultCenter={MFR_INFO.coordinates}
              defaultZoom={13}
              mapId={mapId}
              internalUsageAttributionIds={['gmp_git_agentskills_v1']}
              gestureHandling="greedy"
              style={{ width: '100%', height: '100%' }}
            >
              <AdvancedMarker
                position={MFR_INFO.coordinates}
                title={MFR_INFO.name}
                onClick={() => setShowInfo(true)}
              >
                <Pin
                  background="#CEAB5D"
                  glyphColor="#101820"
                  borderColor="#6E4F14"
                />
              </AdvancedMarker>

              {showInfo && (
                <InfoWindow
                  position={MFR_INFO.coordinates}
                  onCloseClick={() => setShowInfo(false)}
                >
                  <div className="p-1 max-w-[230px] text-[#101820]">
                    <h3 className="font-display font-bold text-sm">{MFR_INFO.name}</h3>
                    <p className="text-xs text-[#4A5562] mt-1">
                      {MFR_INFO.addressLine}
                      <br />
                      {MFR_INFO.postalCity}
                    </p>
                    <p className="text-xs font-semibold text-[#6E4F14] mt-1.5">
                      Tél. {MFR_INFO.phone}
                    </p>
                  </div>
                </InfoWindow>
              )}

              <RoutePolylineOverlay encodedPolyline={routeResult?.encodedPolyline ?? null} />
            </Map>
          </div>
        </APIProvider>
      )}
    </div>
  );
};
