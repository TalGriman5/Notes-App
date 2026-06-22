import { request } from '@playwright/test';

async function globalSetup() {
  console.log('⏳ Waiting for ALL servers (Frontend, Backend, Attacker) to wake up...');
  const requestContext = await request.newContext();
  
  const ports = [3000, 3001, 4000]; 
  let allReady = false;

  for (let i = 0; i < 40; i++) { 
    try {
      const results = await Promise.all(
        ports.map(port => requestContext.get(`http://127.0.0.1:${port}`))
      );
      
      if (results.every(res => res.status() < 500)) {
        allReady = true;
        console.log('✅ All servers are up and running!');
        break;
      }
    } catch (error) {
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  
  if (!allReady) {
    throw new Error('❌ Timeout: One or more servers did not start.');
  }
}

export default globalSetup;