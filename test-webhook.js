async function testWebhook() {
  const webhookUrl = 'https://n8n.code2bai.com/webhook/6f13ae36-d2a2-4665-80b6-4c79191824c0';
  const apiKey = 'hg5j4gh64jgh56gh4j6gh4j6gh6l54jh6se';

  console.log('=== Testing different authentication methods ===');

  // Test 1: Bearer token (current method)
  try {
    console.log('\n1. Testing with Bearer token...');
    const response1 = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        message: 'test message',
        timestamp: new Date().toISOString(),
      }),
    });

    console.log('Status:', response1.status);
    const text1 = await response1.text();
    console.log('Response:', text1 || '(empty)');
  } catch (error) {
    console.error('Error:', error.message);
  }

  // Test 2: API key in header
  try {
    console.log('\n2. Testing with X-API-Key header...');
    const response2 = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': apiKey,
      },
      body: JSON.stringify({
        message: 'test message',
        timestamp: new Date().toISOString(),
      }),
    });

    console.log('Status:', response2.status);
    const text2 = await response2.text();
    console.log('Response:', text2 || '(empty)');
  } catch (error) {
    console.error('Error:', error.message);
  }

  // Test 3: API key in query parameter
  try {
    console.log('\n3. Testing with API key in query parameter...');
    const urlWithKey = `${webhookUrl}?api_key=${apiKey}`;
    const response3 = await fetch(urlWithKey, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'test message',
        timestamp: new Date().toISOString(),
      }),
    });

    console.log('Status:', response3.status);
    const text3 = await response3.text();
    console.log('Response:', text3 || '(empty)');
  } catch (error) {
    console.error('Error:', error.message);
  }

  // Test 4: Simple GET request
  try {
    console.log('\n4. Testing with GET request...');
    const response4 = await fetch(`${webhookUrl}?message=test`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });

    console.log('Status:', response4.status);
    const text4 = await response4.text();
    console.log('Response:', text4 || '(empty)');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testWebhook();
