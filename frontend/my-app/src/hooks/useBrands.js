import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
  restoreBrand,
} from "../api/brandApi";

const KEY = "brands";

export const useBrands = (params = {}) =>
  useQuery({
    queryKey: [KEY, params],
    queryFn: () => getBrands(params),
    staleTime: 1000 * 60 * 5,
    keepPreviousData: true,
  });

export const useCreateBrand = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createBrand,
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  });
};

export const useUpdateBrand = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateBrand,
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  });
};

export const useDeleteBrand = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteBrand,
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  });
};

export const useRestoreBrand = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: restoreBrand,
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  });
};