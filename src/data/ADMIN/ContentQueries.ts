import { useQuery } from "@tanstack/react-query";
import { adminKeys } from "./AdminKeys";
import { listAdminContent } from "./ContentServices";

export const useAdminContent = () =>
  useQuery({ queryKey: adminKeys.content(), queryFn: listAdminContent });
