const EPISODES = [];

const STYLE = "dark cinematic anime, comic-book shading, moody lighting, vertical 9:16";
const CHAR = {
  monark: "28yo Indian man, short black hair, tired eyes, smart watch on left wrist",
  vini:   "young Indian woman with big expressive eyes, long dark hair",
  bhautik:"Indian man, light brown eyes, dark blue T-shirt with Sweet Hub logo",
  vansh:  "identical twin of Bhautik but normal dark brown eyes",
  fm:     "man fully in black clothes and gloves, white creepy mask, black hair with grey streaks"
};
const P = (who, action) => who.map(w => CHAR[w]).join("; ") + "; " + action + "; " + STYLE;
