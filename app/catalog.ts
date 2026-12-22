export type Role = "Director" | "Actor" | "Writer" | "Producer" | "Craft";
export type Kind = "Film" | "Television" | "Streaming";
export type Person = {
  id: string;
  name: string;
  role: Role;
  x: number;
  y: number;
  about: string;
};
export type Project = {
  id: string;
  title: string;
  wiki?: string;
  year: number;
  kind: Kind;
  people: string[];
};
export const people: Person[] = [
  {
    id: "nolan",
    name: "Christopher Nolan",
    role: "Director",
    x: 585,
    y: 390,
    about:
      "Writer-director known for large-scale stories about time, memory, and moral choices.",
  },
  {
    id: "murphy",
    name: "Cillian Murphy",
    role: "Actor",
    x: 850,
    y: 420,
    about:
      "Actor known for precise, immersive work across independent film, television, and blockbusters.",
  },
  {
    id: "stone",
    name: "Emma Stone",
    role: "Actor",
    x: 900,
    y: 145,
    about:
      "Actor and producer whose work spans comedy, musicals, television, and experimental film.",
  },
  {
    id: "gosling",
    name: "Ryan Gosling",
    role: "Actor",
    x: 1120,
    y: 300,
    about:
      "Actor whose collaborations range from intimate drama to musicals and studio releases.",
  },
  {
    id: "gerwig",
    name: "Greta Gerwig",
    role: "Director",
    x: 1110,
    y: 115,
    about:
      "Writer-director known for character-led stories with sharp humor and emotional detail.",
  },
  {
    id: "robbie",
    name: "Margot Robbie",
    role: "Producer",
    x: 1240,
    y: 210,
    about:
      "Actor and producer working across independent projects, franchises, and filmmaker-led films.",
  },
  {
    id: "dicaprio",
    name: "Leonardo DiCaprio",
    role: "Actor",
    x: 400,
    y: 590,
    about:
      "Actor and producer with recurring collaborations across ambitious historical dramas.",
  },
  {
    id: "scorsese",
    name: "Martin Scorsese",
    role: "Director",
    x: 210,
    y: 540,
    about:
      "Director and film historian whose recurring creative teams span more than five decades.",
  },
  {
    id: "deniro",
    name: "Robert De Niro",
    role: "Actor",
    x: 95,
    y: 670,
    about:
      "Actor at the center of one of American cinema’s most durable creative partnerships.",
  },
  {
    id: "chazelle",
    name: "Damien Chazelle",
    role: "Director",
    x: 785,
    y: 70,
    about:
      "Director drawn to stories about performance, ambition, and creative obsession.",
  },
  {
    id: "baumbach",
    name: "Noah Baumbach",
    role: "Writer",
    x: 1290,
    y: 78,
    about:
      "Writer-director of dialogue-driven comedy and drama built with recurring collaborators.",
  },
  {
    id: "jonathan",
    name: "Jonathan Nolan",
    role: "Writer",
    x: 590,
    y: 610,
    about:
      "Writer and producer working across feature films and ambitious science-fiction television.",
  },
  {
    id: "hoyte",
    name: "Hoyte van Hoytema",
    role: "Craft",
    x: 395,
    y: 185,
    about:
      "Cinematographer recognized for large-format imagery and a tactile approach to natural light.",
  },
  {
    id: "pfister",
    name: "Wally Pfister",
    role: "Craft",
    x: 505,
    y: 235,
    about:
      "Cinematographer whose practical style shaped a run of influential studio films.",
  },
  {
    id: "schoonmaker",
    name: "Thelma Schoonmaker",
    role: "Craft",
    x: 130,
    y: 390,
    about:
      "Editor whose rhythm and structure define a decades-long filmmaking partnership.",
  },
  {
    id: "ronan",
    name: "Saoirse Ronan",
    role: "Actor",
    x: 1240,
    y: 385,
    about:
      "Actor known for expressive performances across literary adaptations and independent drama.",
  },
  {
    id: "pugh",
    name: "Florence Pugh",
    role: "Actor",
    x: 820,
    y: 650,
    about:
      "Actor connecting intimate dramas, major ensembles, and filmmaker-led franchises.",
  },
  {
    id: "bale",
    name: "Christian Bale",
    role: "Actor",
    x: 470,
    y: 745,
    about:
      "Actor known for committed performances and recurring work with major directors.",
  },
  {
    id: "hathaway",
    name: "Anne Hathaway",
    role: "Actor",
    x: 650,
    y: 755,
    about:
      "Actor whose filmography spans comedy, musical performance, drama, and science fiction.",
  },
  {
    id: "damon",
    name: "Matt Damon",
    role: "Actor",
    x: 790,
    y: 775,
    about:
      "Actor, writer, and producer with collaborations across drama, comedy, and science fiction.",
  },
];
export const projects: Project[] = [
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    wiki: "Oppenheimer_(film)",
    year: 2023,
    kind: "Film",
    people: ["nolan", "murphy", "hoyte", "pugh", "damon"],
  },
  {
    id: "inception",
    title: "Inception",
    year: 2010,
    kind: "Film",
    people: ["nolan", "murphy", "dicaprio", "pfister"],
  },
  {
    id: "tdkr",
    title: "The Dark Knight Rises",
    year: 2012,
    kind: "Film",
    people: ["nolan", "murphy", "bale", "hathaway", "pfister", "jonathan"],
  },
  {
    id: "tdk",
    title: "The Dark Knight",
    wiki: "The_Dark_Knight",
    year: 2008,
    kind: "Film",
    people: ["nolan", "murphy", "bale", "pfister", "jonathan"],
  },
  {
    id: "begins",
    title: "Batman Begins",
    year: 2005,
    kind: "Film",
    people: ["nolan", "murphy", "bale", "pfister"],
  },
  {
    id: "interstellar",
    title: "Interstellar",
    year: 2014,
    kind: "Film",
    people: ["nolan", "hathaway", "damon", "hoyte", "jonathan"],
  },
  {
    id: "dunkirk",
    title: "Dunkirk",
    wiki: "Dunkirk_(2017_film)",
    year: 2017,
    kind: "Film",
    people: ["nolan", "murphy", "hoyte"],
  },
  {
    id: "barbie",
    title: "Barbie",
    wiki: "Barbie_(film)",
    year: 2023,
    kind: "Film",
    people: ["gerwig", "robbie", "gosling", "baumbach"],
  },
  {
    id: "little-women",
    title: "Little Women",
    wiki: "Little_Women_(2019_film)",
    year: 2019,
    kind: "Film",
    people: ["gerwig", "ronan", "pugh"],
  },
  {
    id: "lady-bird",
    title: "Lady Bird",
    wiki: "Lady_Bird_(film)",
    year: 2017,
    kind: "Film",
    people: ["gerwig", "ronan"],
  },
  {
    id: "la-la-land",
    title: "La La Land",
    year: 2016,
    kind: "Film",
    people: ["chazelle", "stone", "gosling"],
  },
  {
    id: "first-man",
    title: "First Man",
    wiki: "First_Man_(film)",
    year: 2018,
    kind: "Film",
    people: ["chazelle", "gosling"],
  },
  {
    id: "crazy-stupid-love",
    title: "Crazy, Stupid, Love.",
    year: 2011,
    kind: "Film",
    people: ["stone", "gosling"],
  },
  {
    id: "gangster-squad",
    title: "Gangster Squad",
    year: 2013,
    kind: "Film",
    people: ["stone", "gosling"],
  },
  {
    id: "wolf-wall-street",
    title: "The Wolf of Wall Street",
    wiki: "The_Wolf_of_Wall_Street_(2013_film)",
    year: 2013,
    kind: "Film",
    people: ["scorsese", "dicaprio", "robbie", "schoonmaker"],
  },
  {
    id: "aviator",
    title: "The Aviator",
    wiki: "The_Aviator_(2004_film)",
    year: 2004,
    kind: "Film",
    people: ["scorsese", "dicaprio", "schoonmaker"],
  },
  {
    id: "shutter-island",
    title: "Shutter Island",
    wiki: "Shutter_Island_(film)",
    year: 2010,
    kind: "Film",
    people: ["scorsese", "dicaprio", "schoonmaker"],
  },
  {
    id: "killers",
    title: "Killers of the Flower Moon",
    wiki: "Killers_of_the_Flower_Moon_(film)",
    year: 2023,
    kind: "Film",
    people: ["scorsese", "dicaprio", "deniro", "schoonmaker"],
  },
  {
    id: "gangs-new-york",
    title: "Gangs of New York",
    year: 2002,
    kind: "Film",
    people: ["scorsese", "dicaprio", "schoonmaker"],
  },
  {
    id: "goodfellas",
    title: "Goodfellas",
    year: 1990,
    kind: "Film",
    people: ["scorsese", "deniro", "schoonmaker"],
  },
  {
    id: "casino",
    title: "Casino",
    wiki: "Casino_(1995_film)",
    year: 1995,
    kind: "Film",
    people: ["scorsese", "deniro", "schoonmaker"],
  },
  {
    id: "irishman",
    title: "The Irishman",
    year: 2019,
    kind: "Streaming",
    people: ["scorsese", "deniro", "schoonmaker"],
  },
  {
    id: "taxi-driver",
    title: "Taxi Driver",
    year: 1976,
    kind: "Film",
    people: ["scorsese", "deniro", "schoonmaker"],
  },
  {
    id: "peaky",
    title: "Peaky Blinders",
    wiki: "Peaky_Blinders_(TV_series)",
    year: 2013,
    kind: "Television",
    people: ["murphy"],
  },
  {
    id: "maniac",
    title: "Maniac",
    wiki: "Maniac_(miniseries)",
    year: 2018,
    kind: "Television",
    people: ["stone"],
  },
];
