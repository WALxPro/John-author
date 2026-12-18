/**
 * Single source of truth for every external link.
 * Replace the placeholder URLs before launch.
 */
export const LINKS = {
  retailers: {
    amazon: "https://www.amazon.com/HOPE-WOLF-Paranormal-John-Rhoads/dp/B0HSHZBMX1/ref=tmm_pap_swatch_0?_encoding=UTF8&dib_tag=se&dib=eyJ2IjoiMSJ9.oQVp5AosZi1iOitTKTzwASjs80tQjU7LCPHAyeQCQNPYuQQ_jXErJcUw0z0t89IndzpnlykS2scsolQ0pLBP9rNjLoMpw3Xie0pM-ZpRMqpwtOWiWxl1xqjnqvD6Mhq_x6tPb2WDhzaLx5vRqp4DCCNKXqdpexSTuoLQyIOy19UW2YnFOVwNQXnVP421WKYhl4liYb3xtZ1E8w1m_aM70NmOcIVadZt5dtVd1rfKv5c.hHmDyrfKc7ANhtW8if35bFjToRIhVVKtPSYg2S3lJOo&qid=1797614133&sr=1-1", // TODO: product URL
    appleBooks: "https://books.apple.com/", // TODO
    kobo: "https://www.kobo.com/", // TODO
    kindle: "https://www.amazon.com/kindle", // TODO
    barnesNoble: "https://www.barnesandnoble.com/w/hope-for-the-wolf-john-rhoads/1152027143?ean=2940184886985",
  },
  social: {
    facebook: "https://www.facebook.com/", // TODO
    instagram: "https://www.instagram.com/", // TODO
    x: "https://x.com/", // TODO
    tiktok: "https://www.tiktok.com/", // TODO
    goodreads: "https://www.goodreads.com/", // TODO
    youtube: "https://www.youtube.com/", // TODO
  },
  email: "author@example.com", // TODO: placeholder contact address
  credit: "https://chicagowrite.com",
};

export const RETAILERS = [
  { key: "amazon", label: "Amazon" },
  { key: "barnesNoble", label: "Barnes & Noble" },
];

export const MARQUEE_RETAILERS = [
  { key: "appleBooks", label: "Apple Books" },
  { key: "kobo", label: "Kobo" },
  { key: "kindle", label: "Amazon Kindle" },
  { key: "barnesNoble", label: "Barnes & Noble" },
  { key: "amazon", label: "Amazon" },
];

export const SOCIALS = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },

];
