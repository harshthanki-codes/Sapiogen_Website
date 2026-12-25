interface ImportMetaEnv {
  /** Booking page, form or mailto: used by every consultation CTA. Optional. */
  readonly PUBLIC_CONTACT_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
