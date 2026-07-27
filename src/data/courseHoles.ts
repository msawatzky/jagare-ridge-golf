export interface CourseHole {
  hole: number;
  blue: number;
  white: number;
  red: number;
  menPar: number;
  ladiesPar: number;
  menHcp: number;
  ladiesHcp: number;
  youtubeId: string;
}

export const courseOverviewVideo = "dPc8jz_DLh8";

export const courseHoles: CourseHole[] = [
  { hole: 1, blue: 555, white: 521, red: 487, menPar: 5, ladiesPar: 5, menHcp: 5, ladiesHcp: 2, youtubeId: "mplGJyIAJoI" },
  { hole: 2, blue: 327, white: 315, red: 280, menPar: 4, ladiesPar: 4, menHcp: 13, ladiesHcp: 10, youtubeId: "gNr4QPTP16Q" },
  { hole: 3, blue: 430, white: 390, red: 338, menPar: 4, ladiesPar: 4, menHcp: 1, ladiesHcp: 4, youtubeId: "YeHY425jL2E" },
  { hole: 4, blue: 131, white: 111, red: 92, menPar: 3, ladiesPar: 3, menHcp: 17, ladiesHcp: 18, youtubeId: "lwE8Htt-sT4" },
  { hole: 5, blue: 514, white: 498, red: 385, menPar: 5, ladiesPar: 5, menHcp: 7, ladiesHcp: 6, youtubeId: "q_2MIuuuWwM" },
  { hole: 6, blue: 304, white: 283, red: 204, menPar: 4, ladiesPar: 4, menHcp: 9, ladiesHcp: 12, youtubeId: "cNG3aWGEmQ0" },
  { hole: 7, blue: 160, white: 157, red: 134, menPar: 3, ladiesPar: 3, menHcp: 11, ladiesHcp: 16, youtubeId: "UD67Syp_8qE" },
  { hole: 8, blue: 307, white: 264, red: 250, menPar: 4, ladiesPar: 4, menHcp: 15, ladiesHcp: 14, youtubeId: "YlWOqVyo1H8" },
  { hole: 9, blue: 419, white: 407, red: 334, menPar: 4, ladiesPar: 5, menHcp: 3, ladiesHcp: 8, youtubeId: "fiwO1jR7Ylo" },
  { hole: 10, blue: 301, white: 282, red: 184, menPar: 4, ladiesPar: 4, menHcp: 10, ladiesHcp: 15, youtubeId: "QRSGQseOIV8" },
  { hole: 11, blue: 317, white: 266, red: 247, menPar: 4, ladiesPar: 4, menHcp: 12, ladiesHcp: 11, youtubeId: "43jN8_VcqzE" },
  { hole: 12, blue: 403, white: 360, red: 325, menPar: 4, ladiesPar: 4, menHcp: 8, ladiesHcp: 7, youtubeId: "jMEt7PKus8E" },
  { hole: 13, blue: 155, white: 148, red: 124, menPar: 3, ladiesPar: 3, menHcp: 18, ladiesHcp: 13, youtubeId: "U9cL25m_LeE" },
  { hole: 14, blue: 580, white: 508, red: 457, menPar: 5, ladiesPar: 5, menHcp: 4, ladiesHcp: 1, youtubeId: "y0hdNxxF60E" },
  { hole: 15, blue: 208, white: 170, red: 108, menPar: 3, ladiesPar: 3, menHcp: 14, ladiesHcp: 17, youtubeId: "EJtJ_OCm7qk" },
  { hole: 16, blue: 444, white: 397, red: 327, menPar: 4, ladiesPar: 4, menHcp: 2, ladiesHcp: 3, youtubeId: "jNB5K4s0Kbc" },
  { hole: 17, blue: 570, white: 543, red: 455, menPar: 5, ladiesPar: 5, menHcp: 6, ladiesHcp: 5, youtubeId: "87H2gietHU0" },
  { hole: 18, blue: 296, white: 286, red: 252, menPar: 4, ladiesPar: 4, menHcp: 16, ladiesHcp: 9, youtubeId: "pYX8rC-Z7JE" }
];

export const youtubeEmbed = (id: string) => `https://www.youtube.com/embed/${id}`;

export const youtubeThumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
