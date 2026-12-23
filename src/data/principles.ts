export const principles = [
  {
    title: "Separate frontend from backend before changing code.",
    text: "I compare against Swagger, curl or Postman first, so I fix the side that is actually broken.",
  },
  {
    title: "Protect the contract and the data.",
    text: "I'd rather fix the data source than loosen a relation, and API responses don't change during a migration.",
  },
  {
    title: "Prefer changes that can be undone.",
    text: "For example, an extra permission through a grant/revoke seeder instead of a rewritten workflow.",
  },
  {
    title: "Report limits honestly.",
    text: "If an API doesn't provide the data yet, I report it instead of filling the gap with fake data. If research says \"this can't be done\", I tell you that too.",
  },
  {
    title: "Show the evidence.",
    text: "I explain logic and results with screen recordings, READMEs and API documentation.",
  },
];

export const improvements = [
  "Visual accuracy against Figma designs. It's the correction I've received most often, so I now check element by element.",
  "Asking for help sooner. I once spent a full day on a bug that took 15 minutes of pairing to solve.",
  "Putting the conclusion first. Readers need the answer before the explanation.",
];
