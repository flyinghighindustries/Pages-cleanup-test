export function getBackgroundColorDeclaration(backgroundColor?: string): string {
  const normalizedColor = backgroundColor?.replace(/\s+/g, "").toLowerCase() || "white";
  return `--backgroundColor: ${normalizedColor};`;
}
