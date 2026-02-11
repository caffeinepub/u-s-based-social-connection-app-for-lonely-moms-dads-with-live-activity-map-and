import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Location {
    city?: string;
    state: string;
}
export interface ActiveUser {
    principal: Principal;
    profile: UserProfile;
}
export interface UserProfile {
    displayName: string;
    available: boolean;
    location: Location;
    parentRole: ParentRole;
}
export enum ParentRole {
    dad = "dad",
    mom = "mom",
    other = "other"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteProfile(): Promise<void>;
    getActiveUsers(): Promise<Array<ActiveUser>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getProfile(_target: Principal): Promise<UserProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    heartbeat(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveProfile(profile: UserProfile): Promise<void>;
    updateAvailability(isAvailable: boolean): Promise<void>;
}
