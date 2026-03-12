import * as React from "react";
import BasicForm from "./BasicForm";
import Hours from "./Hours";
import PageSection from "./PageSection";
import type { HolidayHour, HoursWeek, RichTextV2, YextAddress } from "../types/yext";
import { formatAddress, getFirstRichTextText } from "../utils/locationData";

interface LocationsProps {
  c_sectionTitle4?: string;
  c_sectionDescription4?: string;
  hours?: HoursWeek;
  holidayHours?: HolidayHour[];
  c_mapIframe?: RichTextV2;
  address?: YextAddress;
}

const Locations: React.FC<LocationsProps> = ({
  c_sectionTitle4,
  c_sectionDescription4,
  hours,
  holidayHours,
  address,
  c_mapIframe,
}) => {
  const formattedAddress = formatAddress(address);
  const iframeHtml = getFirstRichTextText(c_mapIframe);

  return (
    <PageSection
      id="kontakt"
      className="flex justify-center border-b border-slate-50 bg-hall px-6 py-20"
      containerClassName="flex w-full max-w-screen-xl flex-col gap-10 md:flex-row"
    >
      <div className="w-full md:w-1/2 md:pr-12">
        <h2 className="mb-6 text-2xl font-semibold text-dgreen">{c_sectionTitle4}</h2>

        <p className="mb-6 text-lg leading-8 text-dgreen/90">{c_sectionDescription4}</p>

        {hours && (
          <div className="mb-6">
            <Hours title="Lahtiolekuajad" hours={hours} holidayHours={holidayHours} />
          </div>
        )}

        {formattedAddress && (
          <div className="mb-4 text-sm text-dgreen">
            <span className="font-semibold text-dgreen">Aadress:</span> {formattedAddress}
          </div>
        )}

        {iframeHtml && (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="relative aspect-[16/9] w-full [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0">
              {/* eslint-disable-next-line react/no-danger */}
              <div dangerouslySetInnerHTML={{ __html: iframeHtml }} />
            </div>
          </div>
        )}
      </div>

      <div id="kontakt-vorm" className="w-full md:w-1/2">
        <BasicForm />
      </div>
    </PageSection>
  );
};

export default Locations;
