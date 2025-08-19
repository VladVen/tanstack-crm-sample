import type { AxiosError } from 'axios';

export type ApiError = {
  message?: string;
  error?: string;
  errorParameters?: Record<string, string>;
  timestamp: string;
};

export type ResponseError = AxiosError<ApiError>;

export type ImageType = {
  id: number;
  contentUrl: string;
  entity: string;
  originalName: string;
  mimeType: string;
  originalExtension: string;
  filesize: number;
  createdBy: string;
  createdAt: string;
  updatedBy: string;
  updatedAt: string;
};

export type UserDepartmentType = {
  id: number;
  externalCode: string;
  title: string;
  sorting: number;
  isActive: boolean;
  isMain: boolean;
  chief: string;
  users: [string];
  lft: number;
  lvl: number;
  rgt: number;
  root: string;
  parent: string;
  isRemoved: boolean;
  createdBy: string;
  createdAt: string;
  updatedBy: string;
  updatedAt: string;
};

export type UserResponse = {
  externalCode: string;
  isActive: boolean;
  name: string;
  lastName: string;
  patronymic: string;
  fullName: string;
  fullNameEnglish: string;
  birthDay: string;
  email: string;
  phones: string[];
  position: string;
  departments: UserDepartmentType[];
  gmailAppPassword: string;
  image: ImageType;
  lastActivityAt: string;
  id: number;
  login: string;
  roles: string[];
  accessProperties: string[];
  createdAt: string;
  updatedAt: string;
  sorting: number;
};

export type SignInRequest = {
  login: string;
  password: string;
};

export type SignInResponse = {
  token: string;
  mercure_token: string;
  refresh_token: string;
  refresh_token_expiration: number;
};

export type ForgotPasswordRequest = {
  login: string;
};

export type SearchUsersRequest = {
  itemsPerPage: number;
  page: number;
};

export type SearchHierarchyRequest = {
  itemsPerPage: number;
  page: number;
  isMain?: boolean;
  isRemoved?: boolean;
};

export type PagedResponse<T> = {
  'hydra:member': T[];
  'hydra:totalItems': number;
  'hydra:view': {
    type: string;
    'hydra:first': string;
    'hydra:last': string;
    'hydra:previous': string;
    'hydra:next': string;
  };
  'hydra:search': {
    'hydra:template': string;
    'hydra:variableRepresentation': string;
    'hydra:mapping': [
      {
        '@type': string;
        variable: string;
        property: string;
        required: boolean;
      },
    ];
  };
};

export type PageUserResponse = PagedResponse<UserResponse>;

export type ShortUserType = {
  isActive: boolean;
  name: string;
  lastName: string;
  patronymic: string;
  fullName: string;
  fullNameEnglish: string;
  email: string;
  phones: string[];
  position: string;
  image: ImageType;
  id: number;
  sorting: number;
};

export type DepartmentResponse = {
  id: number;
  externalCode: string;
  title: string;
  sorting: number;
  isActive: boolean;
  isMain: boolean;
  chief: ShortUserType;
  users?: ShortUserType[];
  lft?: number;
  lvl?: number;
  rgt?: number;
  root?: string;
  parent?: DepartmentResponse;
  isRemoved?: boolean;
  createdBy?: ShortUserType;
  createdAt?: string;
  updatedBy?: ShortUserType;
  updatedAt?: string;
};

export type PageDepartmentResponse = PagedResponse<DepartmentResponse>;
