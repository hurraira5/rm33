import { getRestaurantBySlug } from '@/lib/routing';
import { ThemeProvider } from '@/lib/theme-provider';
import LocationWall from '@/components/storefront/LocationWall';
import { cookies } from 'next/headers';

export default async function StorefrontLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = await getRestaurantBySlug(slug);

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  const cookieStore = await cookies();
  const locationCookie = cookieStore.get(`location_${slug}`);
  const hasLocation = !!locationCookie;

  return (
    <ThemeProvider 
      primaryColor={restaurant.primaryColor} 
      secondaryColor={restaurant.secondaryColor}
    >
      <div className="min-h-screen bg-gray-50">
        {!hasLocation && (
          <LocationWall 
            slug={slug} 
            branches={restaurant.branches.map((b: any) => ({
              id: b.id,
              name: b.name,
              zones: b.deliveryZones
            }))} 
          />
        )}
        {children}
      </div>
    </ThemeProvider>
  );
}
