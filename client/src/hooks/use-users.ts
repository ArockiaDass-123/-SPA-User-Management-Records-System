import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useAdminUsers() {
  return useQuery({
    queryKey: [api.admin.users.list.path],
    queryFn: async () => {
      const res = await fetch(api.admin.users.list.path);
      
      if (res.status === 403) {
        throw new Error("Access denied: Admin privileges required");
      }
      
      if (!res.ok) throw new Error("Failed to fetch users");
      
      return api.admin.users.list.responses[200].parse(await res.json());
    },
  });
}
