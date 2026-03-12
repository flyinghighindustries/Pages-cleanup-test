import * as React from "react";
import Banner from "./Banner";
import Navigation from "./Navigation";
import type { LocationDocument } from "../types/yext";

export interface HeaderProps {
  data?: LocationDocument;
}

const Header = ({ data }: HeaderProps) => {
  if (!data) {
    return null;
  }

  return (
    <React.Fragment>
      <Navigation data={data} />
      <Banner
        c_heroImage={data.c_heroImage}
        c_primaryCta={data.c_primaryCta}
        c_heroSlogan={data.c_heroSlogan}
        c_heroDescription={data.c_heroDescription}
      />
    </React.Fragment>
  );
};

export default Header;
