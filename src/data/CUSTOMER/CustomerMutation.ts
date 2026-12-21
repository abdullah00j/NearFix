import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customerKeys } from "./CustomerKey";
import { toggleCustomerFavourite } from "./CustomerServices";

export const useToggleCustomerFavourite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleCustomerFavourite,


    onSuccess: (_saved, variables) =>
      queryClient.invalidateQueries({
        queryKey: customerKeys.favourites(variables.userId),
      }),
  });
};



// export const useToggleCustomerFavourite = () => {


//     onMutate: async (variables) => {
//       const queryKey = customerKeys.favourites(variables.userId);

//       // Cancel ongoing fetches
//       await queryClient.cancelQueries({ queryKey });

//       // Save previous cache
//       const previousFavourites =
//         queryClient.getQueryData<any[]>(queryKey);

//       // Update cache immediately
//       queryClient.setQueryData<any[]>(
//         queryKey,
//         (oldData = []) => {
//           const existing = oldData.some(
//             (item) =>
//               item.providerService === variables.providerService,
//           );

//           if (existing) {
//             return oldData.filter(
//               (item) =>
//                 item.providerService !== variables.providerService,
//             );
//           }

//           return [
//             ...oldData,
//             {
//               id: `optimistic-${variables.providerService}`,
//               userId: variables.userId,
//               providerService: variables.providerService,
//             },
//           ];
//         },
//       );

//       return { previousFavourites, queryKey };
//     },

//     // Restore cache if API fails
//     onError: (_error, _variables, context) => {
//       if (context) {
//         queryClient.setQueryData(
//           context.queryKey,
//           context.previousFavourites,
//         );
//       }
//     },

//     // Synchronize with backend
//     onSettled: (_data, _error, variables) => {
//       queryClient.invalidateQueries({
//         queryKey: customerKeys.favourites(variables.userId),
//       });
//     },
//   });
// };
