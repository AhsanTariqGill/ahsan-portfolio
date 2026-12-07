/**
 * Experience, education and activities. Verified facts only.
 */

export type Role = {
  title: string;
  dates: string;
  org: string;
  body: string;
};

export const experience: Role[] = [
  {
    title: 'Team Lead',
    dates: 'June 2026 to present',
    org: "A'sTechware · Lahore, Pakistan · full-time, on-site",
    body: 'Leads the work on Serva and Restaurant Resource.',
  },
  {
    title: 'Software Engineer',
    dates: 'September 2025 to June 2026',
    org: "A'sTechware · Lahore, Pakistan · full-time, on-site",
    body: 'Main backend lead on Serva and Restaurant Resource, including code reviews and optimisation.',
  },
  {
    title: 'Associate Software Engineer',
    dates: 'July 2024 to September 2025',
    org: "A'sTechware · Lahore, Pakistan · full-time, on-site",
    body: 'Worked on Golfpay, including bug fixing and query optimisation.',
  },
];

export type Activity = {
  role: string;
  org: string;
  dates: string;
  body?: string;
};

export const activities: Activity[] = [
  {
    role: 'Class Representative, B.Sc. Computer Science',
    org: 'UET Narowal',
    dates: '2020 to 2024',
    body: 'Elected for all four years, the link between students and faculty on scheduling, coursework and class coordination.',
  },
  {
    role: 'Registration Team Lead',
    org: 'Future Fest',
    dates: 'February 2024',
    body: 'Led a team of 30 volunteers running on-site registration and attendee verification, managing credential distribution and verification against pre-registered lists for thousands of attendees.',
  },
  {
    role: 'Assistant Coordinator',
    org: 'UET Narowal Newsline',
    dates: 'August 2023 to January 2024',
    body: 'Planned and led an alumni get-together as the main lead, handling event planning and passes.',
  },
  {
    role: 'Chair, CS Chapter',
    org: 'IET On Campus UET Lahore',
    dates: 'March 2023 to June 2023',
  },
  {
    role: 'Content Writer and Finance Manager',
    org: 'Codator, UET society',
    dates: 'December 2020 to July 2024',
    body: 'Content Writer from December 2020 to May 2023, then Finance Manager from May 2023 to July 2024. Wrote social-media content, contributed to the campus magazine, and served as master of ceremonies for the society seminars and webinars, introducing speakers before live audiences and in online sessions.',
  },
];

export const finalYearProject =
  'An image forgery detection and localisation tool, built by a team of four with me as team lead. It detects and localises copy-move, copy-paste and deepfake manipulations. A Flask API serves the models to a React front end that displays the results. The detection models use the Xception architecture for feature extraction. I trained and evaluated the models in Google Colab on the CASIA v1 and CASIA v2 datasets.';
