export function formatCompactNumber(value) {
  if (typeof value !== "number") {
    return "0";
  }

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatNumber(value) {
  if (typeof value !== "number") {
    return "0";
  }
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatPercent(value) {
  if (typeof value !== "number") {
    return "0.0%";
  }
  return `${value.toFixed(1)}%`;
}
