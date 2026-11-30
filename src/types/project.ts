export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  liveUrl: string;
  githubUrl: string;
  /** Case-study fields (optional): shown only when filled in. */
  problem?: string;
  solution?: string;
  result?: string;
  tech?: string[];
};
