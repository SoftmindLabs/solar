/** Placeholder stock photography. Swap these for real project photos in /public before launch. */
export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

/** Photo ids grouped by what they show, so swapping one swaps it everywhere it is used. */
export const photo = {
  rooftopWide: "1509391366360-2e959784a276",
  rooftopInstall: "1624397640148-949b1732bb0a",
  panelCloseup: "1559302504-64aae6ca6b6d",
  installerCrew: "1542336391-ae2936d8efe4",
  homeEvening: "1611365892117-00ac5ef43c90",
  field: "1508514177221-188b1cf16e9d",
  heroPanels: "1613665813446-82a78c468a1d",
  battery: "1620714223084-8fcacc6dfd8b",
  inverter: "1581092918056-0c4c3acd3789",
  control: "1581091226825-a6a2a5aee158",
  warehouse: "1587293852726-70cdb56c2866",
  engineer: "1581093588401-fbb62a02f120",
  city: "1580060839134-75a5edca2e99",
  app: "1512941937669-90a1b58e7e9c",
  meeting: "1552664730-d307ca884978",
  community: "1573164713988-8665fc963095",
  training: "1517048676732-d65bc937f952",
  factory: "1565514020179-026b92b2d70b",
} as const;
