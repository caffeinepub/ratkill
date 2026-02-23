import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AffiliateLink {
    id: bigint;
    url: string;
    asin: string;
    createdAt: Time;
    productName: string;
    category: string;
}
export type Time = bigint;
export interface backendInterface {
    addAffiliateLink(productName: string, asin: string, url: string, category: string): Promise<AffiliateLink>;
    deleteAffiliateLink(id: bigint): Promise<void>;
    getAllLinks(): Promise<Array<AffiliateLink>>;
    getTotalClicks(linkId: bigint): Promise<bigint>;
    trackClick(linkId: bigint, userAgent: string, referrer: string): Promise<void>;
    updateAffiliateLink(id: bigint, productName: string, asin: string, url: string, category: string): Promise<void>;
}
