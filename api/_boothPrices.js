// Booth prices (AUD) — the ONE place they live. The booking page shows them and
// api/booking.js charges them; the server never trusts a price sent by the browser.
// (Files starting with "_" inside api/ are not exposed as endpoints by Vercel.)
export const BOOTH_PRICES = {
  "Open Booth": { "2 Hours": 400, "3 Hours": 560, "4 Hours": 700, "5 Hours": 800 },
  "Glam Booth": { "2 Hours": 490, "3 Hours": 590, "4 Hours": 750, "5 Hours": 860 },
  "Enclosed Booth": { "2 Hours": 400, "3 Hours": 560, "4 Hours": 700, "5 Hours": 800 },
};

export function priceFor(boothType, packageDuration) {
  return BOOTH_PRICES[boothType]?.[packageDuration] || 0;
}
