import { prisma } from './lib/prisma';

async function main() {
  // Create Super Admin
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@fuse.com' },
    update: {},
    create: {
      email: 'admin@fuse.com',
      password: 'adminpassword', // In a real app, hash this!
      role: 'SUPER_ADMIN',
    },
  });

  const restaurant = await prisma.restaurant.upsert({
    where: { slug: 'fuse' },
    update: {},
    create: {
      name: 'Fuse Restaurant',
      slug: 'fuse',
      primaryColor: '#ef4444',
      secondaryColor: '#ffffff',
      branches: {
        create: [
          {
            name: 'Fuse D.H.A Phase 6',
            deliveryZones: {
              create: [
                { name: 'Bahadurabad', charge: 350 },
                { name: 'DHA Phase 6', charge: 150 },
                { name: 'Clifton', charge: 250 },
              ]
            },
            menuItems: {
              create: [
                { name: 'Fusion X (Infused Thigh Fillet Burger)', price: 863, category: 'INFUSED FISH', imageUrl: 'https://picsum.photos/seed/burger1/400/400' },
                { name: 'Fire BOM (6 Infused Burger)', price: 1034, category: 'BURGERS', imageUrl: 'https://picsum.photos/seed/burger2/400/400' },
                { name: 'Infused Fried Chicken (2 Pcs)', price: 978, category: 'INFUSED FRIED CHICK', imageUrl: 'https://picsum.photos/seed/chicken1/400/400' },
              ]
            }
          }
        ]
      }
    }
  });

  console.log('Seeded Super Admin:', superAdmin.email);
  console.log('Seeded restaurant:', restaurant.slug);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
