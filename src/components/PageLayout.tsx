import * as React from "react";
import { TemplateProps } from "@yext/pages";
import { AnalyticsProvider, AnalyticsScopeProvider } from "@yext/pages-components";
import ChatWidget from "./chat/ChatWidget";
import Footer from "./Footer";
import Navigation from "./Navigation";
import type { LocationDocument } from "../types/yext";
import { getBackgroundColorDeclaration } from "../utils/theme";

export interface PageLayoutProps {
  children?: React.ReactNode;
  data: LocationDocument;
  templateData: TemplateProps;
}

const PageLayout = ({ children, data, templateData }: PageLayoutProps) => {
  const backgroundColor = getBackgroundColorDeclaration(data.c_backgroundColor);

  return (
    <>
      <style>{`:root { ${backgroundColor} }`}</style>
      <AnalyticsProvider templateData={templateData}>
        <div className="min-h-screen">
          <Navigation data={data} />
          {children}
          <AnalyticsScopeProvider name="footer">
            <Footer c_privacyPolicy={data.c_privacyPolicy} />
          </AnalyticsScopeProvider>
          <ChatWidget />
        </div>
      </AnalyticsProvider>
    </>
  );
};

export default PageLayout;
