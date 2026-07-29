import { db } from './index';
import { buildings, rooms, users } from './schema';

const categories = ['Meeting Rooms', 'Office Spaces', 'Full Day Pass', 'Co-working Space'];

const buildingImages = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80'
];

const roomImages = [
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80'
];

const facilities = ['High-speed Wi-Fi', '4K Display', 'Premium Coffee', 'Glass Whiteboard', 'Climate Control', 'Secured Printing', 'Ergonomic Chairs', 'Projector'];
const services = ['Reception Services', 'Security Services', 'Cleaning Services', 'IT Support', 'Mail Handling'];

function getRandomItem(arr: any[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomSubset(arr: any[], count: number) {
  const shuffled = arr.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

async function seed() {
  console.log('🌱 Starting database seeding (10 Buildings, 3 Rooms each)...');

  try {
    for (let i = 1; i <= 10; i++) {
      console.log(`Building ${i}/10...`);
      
      const [building] = await db.insert(buildings).values({
        name: `FlexSpace Branch ${i}`,
        location: `Business District ${i}, City Center`,
        description: `Premium workspace offering state-of-the-art facilities for professionals and businesses in District ${i}.`,
        category: getRandomItem(categories),
        pricePerDay: Math.floor(Math.random() * 500) + 200,
        pricePerMonth: Math.floor(Math.random() * 5000) + 2000,
        contractPeriod: '6 Month',
        images: getRandomSubset(buildingImages, 3),
        size: `${Math.floor(Math.random() * 50) + 20} m²`,
        capacity: `${Math.floor(Math.random() * 20) + 5} people`,
        operatingHours: '08:00-20:00',
        facilities: getRandomSubset(facilities, 4),
        services: getRandomSubset(services, 3),
      }).returning();
      
      for (let j = 1; j <= 3; j++) {
        await db.insert(rooms).values({
          buildingId: building.id,
          name: `Suite ${i}-${j}`,
          capacity: Math.floor(Math.random() * 20) + 2,
          pricePerDay: Math.floor(Math.random() * 200) + 50,
          description: `An exquisite space designed for high-stakes meetings and prestige presentations in Suite ${j}.`,
          maxBookHours: 8,
          minBookHours: 1,
          operatingHours: '08:00-20:00',
          facilities: getRandomSubset(facilities, 5),
          images: getRandomSubset(roomImages, 3),
        });
      }
    }
    
    // Seed 1 dummy user
    console.log('Creating a dummy user...');
    await db.insert(users).values({
      name: 'John Doe',
      phoneNumber: '+6281234567890',
      email: 'john@example.com'
    }).onConflictDoNothing(); // Prevent error if it already exists

    console.log('🎉 Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
  } finally {
    process.exit(0);
  }
}

seed();
