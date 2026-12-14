/**
 * Alle beelden op één plek.
 * Vervang `src` door Yasmina's eigen foto's (zelfde map of een nieuwe URL).
 * Het portret is bewust nog geen foto van Yasmina.
 */

export const media = {
  hero: {
    src: "/media/hero.jpg",
    width: 1728,
    height: 1152,
    alt: "Twee mensen zitten rustig samen aan een houten tafel bij het raam. Op tafel staan een beker en een schrift. Het licht is zacht.",
    caption: "Aan tafel, waar de dag begint.",
  },
  portrait: {
    src: "/media/portret.jpg",
    width: 1200,
    height: 1600,
    alt: "Een houten stoel bij een raam, met een linnen kleed en een vaas met eucalyptus. Dit beeld blijft staan tot het portret van Yasmina is toegevoegd.",
    caption: "Portret van Yasmina volgt",
  },
} as const;
