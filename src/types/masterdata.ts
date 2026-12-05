export interface MasterDataItem {
  id: number;
  prefixName: string;
  firstName: string;
  lastName: string;
}

export interface GradeLevel {
  id: number;
  code: string;
  name: string;
  fullName: string;
}

export interface Gender {
  id: number;
  name: string;
}

export interface Prefix {
  id: number;
  name: string;
  genderId: number;
}
