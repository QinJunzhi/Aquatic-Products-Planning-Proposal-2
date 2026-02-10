
/**
 * AzureOcean Backend API Service
 * Replace the base URL with your actual server address
 */
const BASE_URL = '/api/v1'; 

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    
    // For demo/mock purposes, if the fetch fails (as the server doesn't exist yet),
    // we return mock data. In production, throw the error.
    if (!response.ok) throw new Error('Network response was not ok');
    
    return await response.json();
  } catch (error) {
    console.warn(`API Error at ${endpoint}:`, error);
    // Simulate server delay and success for development
    await new Promise(r => setTimeout(r, 1200));
    return null; 
  }
};

export const BrandService = {
  getOverview: () => apiClient('/brand/overview'),
  updateVision: (data: any) => apiClient('/brand/vision', { method: 'PATCH', body: JSON.stringify(data) }),
  getMarketReport: () => apiClient('/reports/market'),
};

export const ProductService = {
  getAll: () => apiClient('/products'),
  getDetails: (id: number) => apiClient(`/products/${id}`),
};

export const MarketingService = {
  generateCopy: (productName: string) => apiClient('/marketing/templates', { 
    method: 'POST', 
    body: JSON.stringify({ product: productName }) 
  }),
};

export const PartnerService = {
  submitInquiry: (data: any) => apiClient('/partners/inquiry', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  }),
};
