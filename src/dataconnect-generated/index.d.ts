import { ConnectorConfig, DataConnect, QueryRef, QueryPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AllUsersData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    role: string;
    city: string;
    avatar?: string | null;
    phone?: string | null;
    verified?: boolean | null;
    subscription?: {
      id: UUIDString;
      name: string;
      price: Int64String;
      period: string;
      features: string[];
      popular?: boolean | null;
      color?: string | null;
    } & SubscriptionType_Key;
  } & User_Key)[];
}

export interface DPRReport_Key {
  id: UUIDString;
  __typename?: 'DPRReport_Key';
}

export interface ListAllProjectsData {
  projects: ({
    id: UUIDString;
    title: string;
    status: string;
    client: {
      id: UUIDString;
      name: string;
      email: string;
    } & User_Key;
  } & Project_Key)[];
}

export interface Product_Key {
  id: UUIDString;
  __typename?: 'Product_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Quotation_Key {
  id: UUIDString;
  __typename?: 'Quotation_Key';
}

export interface Review_Key {
  id: UUIDString;
  __typename?: 'Review_Key';
}

export interface SubscriptionType_Key {
  id: UUIDString;
  __typename?: 'SubscriptionType_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface ListAllProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllProjectsData, undefined>;
  operationName: string;
}
export const listAllProjectsRef: ListAllProjectsRef;

export function listAllProjects(): QueryPromise<ListAllProjectsData, undefined>;
export function listAllProjects(dc: DataConnect): QueryPromise<ListAllProjectsData, undefined>;

interface AllUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AllUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<AllUsersData, undefined>;
  operationName: string;
}
export const allUsersRef: AllUsersRef;

export function allUsers(): QueryPromise<AllUsersData, undefined>;
export function allUsers(dc: DataConnect): QueryPromise<AllUsersData, undefined>;

