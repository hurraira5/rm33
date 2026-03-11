import { prisma } from '@/lib/prisma';

export async function getRestaurantBySlug(slug: string) {
  return await prisma.restaurant.findUnique({
    where: { slug },
    include: {
      branches: {
        include: {
          deliveryZones: true,
          menuItems: true,
        }
      }
    }
  });
}

export function findBranchForArea(restaurant: any, area: string) {
  // Simple routing logic: find the first branch that covers this area
  return restaurant.branches.find((branch: any) => 
    branch.deliveryZones.some((zone: any) => zone.name === area)
  );
}
