import React, { useEffect, useState } from "react";

interface CookieConsentProps {
  handleOpenModal: () => void;
}

const CookieConsent = ({
  handleOpenModal,
}: CookieConsentProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("cookieConsent");
      if (!consent) setIsVisible(true);
    } catch {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("cookieConsent", "true");
    } catch {
      // ignore
    }
    setIsVisible(false);
  };

  return (
    <>
      {isVisible && (
        <div className="fixed inset-x-0 bottom-0 z-[120] px-4 pb-4 md:px-6 md:pb-6">
          <div className="mx-auto max-w-screen-xl">
            <div className="rounded-lg border border-slate-200 bg-hall shadow-lg">
              <div className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between md:gap-6 md:p-5">
                <div className="flex-1 text-left">
                  <p className="text-sm leading-6 text-dgreen">
                    Kasutame saidil kolmandate osapoolte veebisaitide tehnoloogiaid, et oma teenuseid pakkuda ja
                    täiustada. Nõustun veebilehte külastades rangelt vajalike küpsiste kasutamisega.
                  </p>
                </div>

                <div className="flex w-full flex-row gap-2 md:w-auto md:justify-end">
                  <button
                    type="button"
                    onClick={handleOpenModal}
                    className="inline-flex flex-1 items-center justify-center rounded-md border border-slate-300 bg-pruun px-4 py-2 text-sm font-semibold text-dgreen transition-all hover:bg-dpruun md:flex-none"
                  >
                    Loe lähemalt
                  </button>

                  <button
                    type="button"
                    onClick={handleAccept}
                    className="inline-flex flex-1 items-center justify-center rounded-md bg-pruun px-4 py-2 text-sm font-semibold text-hall transition-all hover:bg-dpruun focus:outline-none focus:ring-2 focus:ring-dpruun focus:ring-offset-2 focus:ring-offset-hall md:flex-none"
                  >
                    Nõustun
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent;
