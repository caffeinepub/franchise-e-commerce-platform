import { useMemo, useState, useEffect } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import type { Product } from '../backend';

interface Filters {
  search: string;
  category: string;
  priceMin: number;
  priceMax: number;
  inStock: boolean;
}

export function useProductFilters(products: Product[]) {
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as any;

  const [filters, setFilters] = useState<Filters>({
    search: searchParams?.search || '',
    category: searchParams?.category || '',
    priceMin: Number(searchParams?.priceMin) || 0,
    priceMax: Number(searchParams?.priceMax) || 1000,
    inStock: searchParams?.inStock === 'true',
  });

  useEffect(() => {
    const params: any = {};
    if (filters.search) params.search = filters.search;
    if (filters.category) params.category = filters.category;
    if (filters.priceMin > 0) params.priceMin = filters.priceMin.toString();
    if (filters.priceMax < 1000) params.priceMax = filters.priceMax.toString();
    if (filters.inStock) params.inStock = 'true';

    navigate({
      search: params,
      replace: true,
    });
  }, [filters, navigate]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (!product.isActive) return false;

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        if (
          !product.name.toLowerCase().includes(searchLower) &&
          !product.description.toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }

      if (filters.category && !product.category.toLowerCase().includes(filters.category.toLowerCase())) {
        return false;
      }

      if (product.price < filters.priceMin || product.price > filters.priceMax) {
        return false;
      }

      if (filters.inStock && product.globalStock <= 0n) {
        return false;
      }

      return true;
    });
  }, [products, filters]);

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      priceMin: 0,
      priceMax: 1000,
      inStock: false,
    });
  };

  return {
    filters,
    setFilters,
    filteredProducts,
    clearFilters,
  };
}
