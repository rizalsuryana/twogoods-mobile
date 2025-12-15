export interface ApiResponse<T> {
  status: {
    code: number;
    description: string;
  };
  data: T;
}
