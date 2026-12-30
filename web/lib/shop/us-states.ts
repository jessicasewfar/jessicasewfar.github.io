/** Medusa matches state sales tax on codes such as us-ks, so a state is picked from a list, not typed. */
const NAMES =
  "al Alabama|ak Alaska|az Arizona|ar Arkansas|ca California|co Colorado|ct Connecticut|de Delaware|dc District of Columbia|" +
  "fl Florida|ga Georgia|hi Hawaii|id Idaho|il Illinois|in Indiana|ia Iowa|ks Kansas|ky Kentucky|la Louisiana|me Maine|" +
  "md Maryland|ma Massachusetts|mi Michigan|mn Minnesota|ms Mississippi|mo Missouri|mt Montana|ne Nebraska|nv Nevada|" +
  "nh New Hampshire|nj New Jersey|nm New Mexico|ny New York|nc North Carolina|nd North Dakota|oh Ohio|ok Oklahoma|or Oregon|" +
  "pa Pennsylvania|ri Rhode Island|sc South Carolina|sd South Dakota|tn Tennessee|tx Texas|ut Utah|vt Vermont|va Virginia|" +
  "wa Washington|wv West Virginia|wi Wisconsin|wy Wyoming";

export const US_STATES = NAMES.split("|").map((entry) => ({ code: `us-${entry.slice(0, 2)}`, name: entry.slice(3) }));
/** us-ks as KS, and anything else as it is. */
export const provinceLabel = (code: string | null | undefined) =>
  code && /^us-[a-z]{2}$/i.test(code) ? code.slice(3).toUpperCase() : (code ?? "");
