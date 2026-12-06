// Airlines data. The free api.instantwebtools.net airline API used before has shut down,
// so the list is now kept in the browser's localStorage, starting with a few sample airlines.
const STORAGE_KEY = "airlines";

export const logoFor = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=e74208&color=fff&size=256&bold=true`;

const SAMPLE_AIRLINES = [
  { id: 1, name: "Azerbaijan Airlines", slogan: "Fly with the spirit of Azerbaijan", website: "https://www.azal.az" },
  { id: 2, name: "Turkish Airlines", slogan: "Widen your world", website: "https://www.turkishairlines.com" },
  { id: 3, name: "Qatar Airways", slogan: "Going places together", website: "https://www.qatarairways.com" },
].map((a) => ({ ...a, logo: logoFor(a.name) }));

export const getAirlines = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_AIRLINES));
  return SAMPLE_AIRLINES;
};

export const addAirline = ({ name, logo, website, slogan }) => {
  const airline = { id: Date.now(), name, website, slogan: slogan || "", logo: logo || logoFor(name) };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([airline, ...getAirlines()]));
  return airline;
};
