import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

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

/** Generated Node Admin SDK operation action function for the 'ListAllProjects' Query. Allow users to execute without passing in DataConnect. */
export function listAllProjects(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAllProjectsData>>;
/** Generated Node Admin SDK operation action function for the 'ListAllProjects' Query. Allow users to pass in custom DataConnect instances. */
export function listAllProjects(options?: OperationOptions): Promise<ExecuteOperationResponse<ListAllProjectsData>>;

/** Generated Node Admin SDK operation action function for the 'AllUsers' Query. Allow users to execute without passing in DataConnect. */
export function allUsers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<AllUsersData>>;
/** Generated Node Admin SDK operation action function for the 'AllUsers' Query. Allow users to pass in custom DataConnect instances. */
export function allUsers(options?: OperationOptions): Promise<ExecuteOperationResponse<AllUsersData>>;

