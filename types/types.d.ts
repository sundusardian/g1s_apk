export interface Games {
  id: string;
  name: string;
  active: boolean;
  image: string;
}

export interface Variant {
  id: string;
  name: string;
  active: boolean;
  gameId: string;
  image: string;
  amount: number;
  unit: string;
  price: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  active: boolean;
}

export interface Settings {
  id: string;
  logoUrl: string;
  whatsappNumber: string;
  bannerUrl: string;
}
