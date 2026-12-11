import { BRAND_LINE, CONTACT_ORDERS, MARKETING_DOOR } from "@/lib/constants";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-700">Terms</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950">Terms of use</h1>
      <p className="mt-4 font-semibold text-navy-950">{BRAND_LINE}</p>
      <div className="mt-6 space-y-4 text-navy-800/80">
        <p>
          This site takes booking requests for medical logistics and freight, including Express
          Air, Standard Sea, and hard-to-reach medical cargo. Submitting a booking is a request;
          ops confirms it and emails an invoice you can pay later. No card is charged on this site.
        </p>
        <p>
          This site is not a clinic, pharmacy, or prescribing provider, and there is no drug
          catalog. Do not enter patient data in the booking form.
        </p>
        <p>
          Customs support is documentation help only. We are not a licensed customs broker.
        </p>
        <p>
          A drone medical-delivery program is in development. It is not a live delivery service and
          does not hold FAA authorization for commercial drone delivery.
        </p>
        <p>
          BloomDock and telehealth are programs in development. They are not live services and they
          cannot be booked on this site.
        </p>
        <p>
          MedStead Group arranges transport through third-party licensed carriers and is not an
          air carrier.
        </p>
        <p>
          Shippers are responsible for accurate declarations and for any permits that regulated
          items need (prescription drugs, hazardous materials). We may refuse any shipment.
        </p>
        <p>
          Questions: <a className="font-medium text-brand-blue hover:underline" href={`mailto:${CONTACT_ORDERS}`}>{CONTACT_ORDERS}</a>
          {" · "}
          <a className="font-medium text-brand-blue hover:underline" href={MARKETING_DOOR}>{MARKETING_DOOR}</a>
        </p>
      </div>
    </div>
  );
}
