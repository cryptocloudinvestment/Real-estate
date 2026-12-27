export type QuoteStatus = 'new' | 'reviewed' | 'quoted' | 'archived';

export type OikServiceName =
  | 'Steel framing'
  | 'Cladding & fencing'
  | 'Scaffolding & site works'
  | 'Complete compounds'
  | 'Materials-only supply';

export interface QuoteSubmission {
  id: string;
  referenceCode: string;
  name: string;
  phone: string;
  email: string;
  service: OikServiceName | string;
  message: string;
  status: QuoteStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateQuotePayload {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}
