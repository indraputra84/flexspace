import { authController } from './src/controllers/authController';

async function test() {
  try {
    const user = await authController.createUserFromPhone('+111111111');
    console.log('Created user:', user);
  } catch (e) {
    console.error('Error creating user:', e);
  }
}
test();
