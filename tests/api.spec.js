const { test, expect } = require('@playwright/test');
const { assert } = require('node:console');
// ============================================
// API TESTING - Learning Examples
// ============================================

test('API Test - GET Request to JSONPlaceholder', async ({ request }) => {
  // Step 1: Send a GET request to the API endpoint
  const response = await request.get('https://jsonplaceholder.typicode.com/posts');
  
  // Step 2: Assert the response status code is 200 (OK)
  expect(response.status()).toBe(200);
  
  // Step 3: Parse the response body as JSON
  const responseBody = await response.json();
  
  // Step 4: Assert specific fields in the response
  expect(responseBody.length == 100, 'Response should contain 100 posts');
  
  // Optional: Log the response body for debugging purposes
  console.log('API Response:', responseBody);
});