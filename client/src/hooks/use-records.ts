import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useRecords(delayMs: number = 0) {
  return useQuery({
    queryKey: [api.records.list.path, { delay: delayMs }],
    queryFn: async () => {
      // Build URL with delay param if > 0
      const url = delayMs > 0 
        ? `${api.records.list.path}?delay=${delayMs}`
        : api.records.list.path;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch records");
      
      const data = await res.json();
      return api.records.list.responses[200].parse(data);
    },
    // Don't refetch automatically to show the manual "Simulate Delay" effect better
    refetchOnWindowFocus: false, 
  });
}
