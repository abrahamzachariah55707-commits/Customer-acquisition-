/**
 * SITE CONFIGURATION & ASSET PLACEHOLDERS
 * -------------------------------------------------------------------------
 * Replace image paths, newsletter endpoints, or legal text here without
 * modifying any page layout or UI components.
 */

export const SELAR_CHECKOUT_URL = "https://selar.com/47z1y74101";

export const BOOK_META = {
  title: "CUSTOMER ACQUISITION",
  subtitle: "Attract, Convert & Retain Profitable Customers",
  author: "Abraham Zachariah",
  productType: "Digital E-book (PDF)",
  copyrightYear: "2026",
};

export const BOOK_PRICING = {
  originalPrice: "₦5,000",
  currentPrice: "₦3,000",
  savings: "₦2,000",
};

/**
 * IMAGE ASSETS
 * -------------------------------------------------------------------------
 * Uploaded e-book cover and showcase images stored under /public/assets/aistudio/
 */
export const BOOK_ASSETS = {
  frontCoverImage:
    "/assets/aistudio/Gemini_Generated_Image__34__0a598b12.jpeg" as string | null,
  standingAndOpenImage:
    "/assets/aistudio/Gemini_Generated_Image__33__b1ff255d.jpeg" as string | null,
  backCoverImage:
    "/assets/aistudio/Gemini_Generated_Image_qgh34rqgh34rqgh3_33ea0fe4.jpeg" as string | null,
  authorPhotoImage:
    "/assets/aistudio/Abraham_700396a9.jpeg" as string | null,
};

/**
 * OFFICIAL MAILCHIMP EMBEDDED FORM CONFIGURATION
 * -------------------------------------------------------------------------
 * Configured from the user's official Mailchimp embedded form code.
 */
export const MAILCHIMP_CONFIG = {
  postUrl:
    "https://gmail.us11.list-manage.com/subscribe/post?u=74f415d2bf94e90cd9ee56775&id=1426d68c5e&f_id=005423e1f0",
  postJsonUrl: "https://gmail.us11.list-manage.com/subscribe/post-json",
  u: "74f415d2bf94e90cd9ee56775",
  id: "1426d68c5e",
  fId: "005423e1f0",
  honeypotFieldName: "b_74f415d2bf94e90cd9ee56775_1426d68c5e",
};
