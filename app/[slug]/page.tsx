import { getRestaurantBySlug, findBranchForArea } from '@/lib/routing';
import { cookies } from 'next/headers';
import StorefrontContent from '@/components/storefront/StorefrontContent';

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = await getRestaurantBySlug(slug);

  if (!restaurant) return null;

  const cookieStore = await cookies();
  const locationCookie = cookieStore.get(`location_${slug}`);
  
  let currentBranch = null;
  let locationData = null;

  if (locationCookie) {
    locationData = JSON.parse(locationCookie.value);
    currentBranch = findBranchForArea(restaurant, locationData.area);
  }

  return (
    <StorefrontContent 
      restaurant={restaurant} 
      currentBranch={currentBranch}
      locationData={locationData}
    />
  );
}
