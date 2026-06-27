import { getCountryCallingCode } from "libphonenumber-js";
import { FLAG_KEYS } from "../appointmentModal";

const FLAG_KEY_TO_DIAL_ISO = {
  "gb-eng": "GB", "gb-nir": "GB", "gb-sct": "GB", "gb-wls": "GB",
  eu: "", um: "US",
};

const FLAG_KEY_TO_DISPLAY_ISO = {
  "gb-eng": "GB", "gb-nir": "GB", "gb-sct": "GB", "gb-wls": "GB", um: "US",
};

const DISPLAY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });

export const getDialIso = (flagKey) => {
  const iso = FLAG_KEY_TO_DIAL_ISO[flagKey] ?? flagKey.toUpperCase();
  return iso || null;
};

const getDialCode = (flagKey) => {
  const dialIso = FLAG_KEY_TO_DIAL_ISO[flagKey] ?? flagKey.toUpperCase();
  if (!dialIso) return "+";
  try { return `+${getCountryCallingCode(dialIso)}`; } catch { return "+"; }
};

const getDisplayName = (flagKey) => {
  const displayIso = FLAG_KEY_TO_DISPLAY_ISO[flagKey] ?? flagKey.toUpperCase();
  return DISPLAY_NAMES.of(displayIso) ?? displayIso;
};

const getSearchText = (name, code, flagKey) =>
  [name, code, code.replace("+", ""), flagKey.replace(/-/g, " ")].join(" ").toLowerCase();

export const COUNTRIES = FLAG_KEYS.map((flagKey) => {
  const name = getDisplayName(flagKey) ?? flagKey.toUpperCase();
  const code = getDialCode(flagKey);
  return { flagKey, name, code, flagSrc: `/revamp/svg/${flagKey}.svg`, searchText: getSearchText(name, code, flagKey) };
});

export const DEFAULT_COUNTRY = COUNTRIES.find((c) => c.flagKey === "np") ?? COUNTRIES[0];

export const RECAPTCHA_SITE_KEY = "6LfffegsAAAAAB1DkQPCGvCnH9AbddeYBpG3f4p8";

export const formatPhone = (rawInput, country) => {
  const prefix = country.code + " ";
  let local = rawInput.startsWith(prefix)
    ? rawInput.slice(prefix.length)
    : rawInput.replace(/^\+\d+\s*/, "");
  local = local.replace(/[^0-9]/g, "");
  if (country.flagKey === "np") {
    local = local.slice(0, 10);
    return prefix + (local.length > 3 ? local.slice(0, 3) + "-" + local.slice(3) : local);
  }
  return prefix + local;
};
