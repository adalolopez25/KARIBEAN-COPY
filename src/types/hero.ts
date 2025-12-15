export interface HeroBanner {
  id: number;
  title: string;
  subtitle: string;
  action: string;
  imageUrl: string;
  link?: string;
  buttonText?: string;
  buttonColor?: string;
  textColor?: string;
  overlayOpacity?: number;
  order?: number;
  active?: boolean;
  startDate?: string;
  endDate?: string;
}

export interface HeroResponse {
  success: boolean;
  data: HeroBanner[];
  total: number;
  message?: string;
  error?: string;
}