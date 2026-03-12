import * as React from "react";
import * as ReactDOM from "react-dom";
import { PageContext } from "@yext/pages";
import type { LocationDocument } from "../types/yext";
import { getBackgroundColorDeclaration } from "../utils/theme";

export { render };

const render = async (pageContext: PageContext<{ document: LocationDocument }>) => {
  const { Page, pageProps } = pageContext;
  const backgroundColor = getBackgroundColorDeclaration(pageProps.document.c_backgroundColor);
  const reactRoot = document.getElementById("reactele");
  if (!reactRoot) return;

  ReactDOM.hydrate(
    <Page {...pageProps}>
      <style>{`:root { ${backgroundColor} }`}</style>
    </Page>,
    reactRoot
  );
};
