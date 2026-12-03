// Photos are hot-linked from Unsplash (free licence) and need internet in the browser.
// To use your own: put files in /public/images and replace the URLs here. Every <img> has a fallback.
const u = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero: u('1486406146926-c627a92ad1ab', 2000),
  about: u('1560518883-ce09059eeffa', 1200),
  login: u('1512917774080-9991f1c4c750', 1400),
  signup: u('1545324418-cc1a3fa10c00', 1400),
  market: u('1480714378408-67cf0d13bc1b', 2000),
  cta: u('1486406146926-c627a92ad1ab', 2000),
};

// Used when a property has no photo (or its photo fails to load), chosen by property type.
export const TYPE_IMAGES = {
  APARTMENT: u('1545324418-cc1a3fa10c00', 900),
  VILLA: u('1512917774080-9991f1c4c750', 900),
  COMMERCIAL: u('1486406146926-c627a92ad1ab', 900),
  PLOT: u('1500382017468-9049fed747ef', 900),
  WAREHOUSE: u('1586528116311-ad8dd3c8310d', 900),
};
