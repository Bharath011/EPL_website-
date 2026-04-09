export const latLonToNormalized = ({ lat, lon }) => {
  const x = (lon + 180) / 360;
  const y = (90 - lat) / 180;
  return { x, y };
};
