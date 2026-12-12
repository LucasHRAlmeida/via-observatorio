declare module "virtual:via-feed" {
  export const PUBLIC_ONLY: boolean;
  export const evidence: any[];
  export const pendingReview: number;
  export const platforms: any[];
  export const sources: Record<string, { url: string; title: string }>;
}
