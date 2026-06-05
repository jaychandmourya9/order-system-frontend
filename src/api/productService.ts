import axios from 'axios';

// Base URL for product API
const BASE_URL = 'http://localhost:8000/api/products';

// Create axios instance with no-cache headers to prevent 304 responses
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
  },
});

// Add response interceptor to handle 304 responses
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 304) {
      console.warn('304 Not Modified response - returning empty data');
      return Promise.resolve({ data: { items: [], total: 0 } });
    }
    return Promise.reject(error);
  }
);

export interface FetchProductsResponse {
  items: Product[];
  total: number;
}

// Normalize MongoDB _id to id field for frontend consistency
const normalizeProduct = (product: any): Product => {
  const { _id, id, ...rest } = product;
  return {
    id: _id || id,
    ...rest,
  } as Product;
};

export const fetchProducts = async (page: number = 1, limit: number = 10): Promise<FetchProductsResponse> => {
  try {
    const response = await axiosInstance.get(`?page=${page}&limit=${limit}`);
    const payload = response.data;

    let items: any[] = [];
    let total = 0;

    if (Array.isArray(payload)) {
      items = payload;
      total = payload.length;
    } else if (payload?.products && Array.isArray(payload.products)) {
      items = payload.products;
      total = typeof payload.total === 'number' ? payload.total : payload.products.length;
    } else if (payload?.items && Array.isArray(payload.items)) {
      items = payload.items;
      total = typeof payload.total === 'number' ? payload.total : payload.items.length;
    }

    // Normalize all products to use 'id' instead of '_id'
    const normalizedItems = items.map(normalizeProduct);
    return { items: normalizedItems, total };
  } catch (error: any) {
    // Handle 304 Not Modified - return empty array as fallback
    if (error.response?.status === 304) {
      return { items: [], total: 0 };
    }
    throw error;
  }
};

export const createProduct = async (product: Omit<Product, 'id'>) => {
  const response = await axiosInstance.post('', product);
  return normalizeProduct(response.data);
};

export const updateProduct = async (id: string, product: Partial<Product>) => {
  const response = await axiosInstance.put(`/${id}`, product);
  return normalizeProduct(response.data);
};

export const deleteProduct = async (id: string) => {
  const response = await axiosInstance.delete(`/${id}`);
  return response.data;
};

// Type definition for a product – adjust fields as needed (see open question).
export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  reorderLevel: number;
  isActive: boolean;
  description?: string;
}
