import * as React from "react";
import type { YextAddress, YextImageField } from "../types/yext";

export interface WhySectionProps {
  address?: YextAddress;
  phone?: string;
  email?: string;
  c_paymentPartnerDescription?: string;
  c_paymentPartnerImage?: YextImageField;
}

const WhySection = ({
  address,
  phone,
  email,
  c_paymentPartnerDescription,
  c_paymentPartnerImage,
}: WhySectionProps) => {
  return (
    <>
      <section
        id="miks-valida-meid"
        className="bg-stone-200 py-40 border-b border-stone-200 px-6 md:px-10 sm:px-6"
      >
        <div className="container mx-auto max-w-screen-xl">
          <h2 className="text-5xl font-bold md:text-center mb-10 text-stone-800">
            Miks külastada meie füsioteraapia stuudiot?
          </h2>
          <div className="grid gap-6 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1">
            <div>
              <h3 className="text-stone-800 text-3xl py-4 font-semibold">
                Personaalsus
              </h3>
              <p className="mb-8 text-stone-800 font-light leading-6">Minu jaoks on oluline anda kliendile konkreetseid soovitusi ja harjutuskavasid, et ta saavutaks kiiremini püstitatud eesmärke. Ravi ajal olen kliendi jaoks olemas- vastan küsimustele, vajadusel muudan raviplaani või harjutuskava. Meie kehas on kõik omavahel seotud ja ma proovin alati lahendada probleemi kompleksselt- kui ma ise ei oska aidata, siis soovitan kliendile teist spetsialisti.</p>
            </div>
            <div>
              <h3 className="text-stone-800 text-3xl py-4 font-semibold">
                Teaduspõhisus ja kogemus
              </h3>
              <p className="mb-8 text-stone-800 font-light leading-6">Kõik aastatega kogutud teadmised proovin klientidele edasi anda. Kui õpin midagi uut, siis jagan alati teadmisi ka teistega.</p>
            </div>
            <div>
              <h3 className="text-stone-800 text-3xl py-4 font-semibold">
                Sõbralikkus ja ausus
              </h3>
              <p className="mb-8 text-stone-800 font-light leading-6">Minu jaoks on oluline anda kliendile positiivset energiat ja tagasiside tema edusammude kohta. Olen kliendiga alati aus ja räägin asjadest nii nagu need on.</p>
            </div>
            <div>
              <h3 className="text-stone-800 text-3xl py-4 font-semibold">
                Lahendused ka ettevõttele
              </h3>
              {/* New field for payment partner description */}
              {c_paymentPartnerDescription && (
                <p className="text-stone-800 font-light leading-6 mb-4">
                  {c_paymentPartnerDescription}
                </p>
              )}

              {/* Static image for partner logo */}
              {c_paymentPartnerImage?.image?.url ? (
                <img
                  src={c_paymentPartnerImage.image.url}
                  alt={c_paymentPartnerImage.altText || "Payment Partner Logo"}
                  className="w-24 h-auto mt-2" // Adjusted size for a small logo
                  style={{
                     display: "inline-block", // Align inline with the text
                     marginRight: "10px", // Add some space between image and text
                     verticalAlign: "middle", // Align the image with the start of the text
                  }}
                />
              ) : (
                <p className="text-stone-600">Image not available</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhySection;
