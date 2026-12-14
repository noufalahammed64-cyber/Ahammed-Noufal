import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {useRestaurant} from '../context/RestaurantContext';

interface LocationContactSectionProps {
  mapsQuotaExceeded?: boolean;
}

export function LocationContactSection({
  mapsQuotaExceeded = false,
}: LocationContactSectionProps) {
  const {settings} = useRestaurant();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const position = {
    lat: Number(settings.latitude) || 25.1972,
    lng: Number(settings.longitude) || 55.2744,
  };

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${position.lat},${position.lng}`,
  )}`;

  const cleanPhoneHref = settings.phonePlaceholder.replace(/[^0-9+]/g, '');
  const hasDialablePhone = cleanPhoneHref.length >= 6 && !/^0+$/.test(cleanPhoneHref.replace('+', ''));

  const cleanWhatsapp = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappUrl = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        'Hello LAYALI, I would like to inquire about dining reservations.',
      )}`
    : 'https://wa.me/';

  return (
    <section id="location" className="bg-[#151614] py-20 lg:py-28 text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#C6A46B]/25 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
              <span>Location &amp; Contact</span>
              <span aria-hidden="true">·</span>
              <span lang="ar" dir="rtl" className="font-arabic text-base">
                الموقع والتواصل
              </span>
            </div>
            <h2 className="font-display mt-3 text-4xl font-medium leading-tight text-[#F5F0E6] sm:text-5xl">
              Visit the House of LAYALI.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#D8C8A9]">
            Update address, telephone, WhatsApp concierge, and map coordinates anytime through the
            Admin Portal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Google Maps Container */}
          <div className="lg:col-span-7">
            <div className="h-[380px] lg:h-full lg:min-h-[440px] w-full overflow-hidden border border-[#C6A46B]/30 bg-[#10251F]">
              {apiKey && !mapsQuotaExceeded ? (
                <APIProvider apiKey={apiKey} language="en">
                  <GoogleMap
                    defaultCenter={position}
                    center={position}
                    defaultZoom={15}
                    mapId="DEMO_MAP_ID"
                    gestureHandling="cooperative"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{width: '100%', height: '100%'}}
                  >
                    <AdvancedMarker position={position} title={settings.brandName}>
                      <Pin
                        background="#10251F"
                        borderColor="#C6A46B"
                        glyphColor="#C6A46B"
                        scale={1.25}
                      />
                    </AdvancedMarker>
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <MapPin className="h-10 w-10 text-[#C6A46B]" aria-hidden="true" />
                  <h3 className="font-display mt-4 text-2xl text-[#F5F0E6]">
                    {settings.brandName} Hospitality Destination
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-[#D8C8A9]">
                    {settings.addressPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-[#D8C8A9]/70 tabular-nums">
                    Coordinates: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#C6A46B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151614]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Contact & Concierge Details */}
          <div className="flex flex-col justify-between border border-[#C6A46B]/30 bg-[#10251F]/50 p-7 sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46B]">
                  {settings.cityCountry}
                </p>
                <h3 className="font-display mt-2 text-3xl font-medium text-[#F5F0E6]">
                  Concierge &amp; Directions
                </h3>
              </div>

              <dl className="space-y-5 border-t border-[#C6A46B]/20 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#D8C8A9]/70">
                      Address
                    </dt>
                    <dd className="mt-1 text-[#F5F0E6]">{settings.addressPlaceholder}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#D8C8A9]/70">
                      Opening Hours
                    </dt>
                    <dd className="mt-1 text-[#F5F0E6]">{settings.openingHours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#D8C8A9]/70">
                      Telephone
                    </dt>
                    <dd className="mt-1 text-[#F5F0E6] tabular-nums">
                      {settings.phonePlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#D8C8A9]/70">
                      Instagram
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={settings.instagramUrl || 'https://instagram.com'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C6A46B] underline-offset-4 hover:underline"
                      >
                        Follow LAYALI on Instagram
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 pt-6 border-t border-[#C6A46B]/20">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#C6A46B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] transition-colors hover:bg-[#D8C8A9]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={hasDialablePhone ? `tel:${cleanPhoneHref}` : '#reservations'}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#C6A46B]/50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F0E6] transition-colors hover:border-[#C6A46B] hover:bg-[#10251F]"
                >
                  <Phone className="h-4 w-4 text-[#C6A46B]" aria-hidden="true" />
                  Call Restaurant
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#C6A46B]/50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F0E6] transition-colors hover:border-[#C6A46B] hover:bg-[#10251F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A46B]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
