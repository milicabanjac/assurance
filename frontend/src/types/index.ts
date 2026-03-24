export enum ClassOfBusiness {
  FIRE = 'FIRE',
  STORM = 'STORM',
  FLOOD = 'FLOOD',
  EARTHQUAKE = 'EARTHQUAKE',
  SPACE = 'SPACE'
}

export enum AccumulationStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DRAFT = 'DRAFT'
}

export interface Accumulation {
  id: number;
  name: string;
  classOfBusiness: ClassOfBusiness;
  status: AccumulationStatus;
  description?: string;
  coverageCount?: number;
  minSumInsured?: number;
  coverages?: Coverage[];
}

export interface Coverage {
  id: number;
  name: string;
  sumInsured: number;
  classOfBusiness: ClassOfBusiness;
  accumulationId: number;
  accumulationName?: string;
}

export interface CreateAccumulationRequest {
  name: string;
  classOfBusiness: ClassOfBusiness;
  status: AccumulationStatus;
  description?: string;
}

export interface CreateCoverageRequest {
  name: string;
  sumInsured: number;
  classOfBusiness: ClassOfBusiness;
  accumulationId: number;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface StatusAverage {
  status: AccumulationStatus;
  averageSumInsured: number;
}

export interface DailyCount {
  date: string;
  count: number;
}
