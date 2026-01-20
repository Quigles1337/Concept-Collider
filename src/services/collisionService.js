import { getMockCollision, generateDynamicCollision } from '../data/mockCollisions'

/**
 * Mock collision service - simulates Claude API calls
 * When ready to use real API, replace this with actual API calls
 */
export async function collideConceptsMock(conceptA, conceptB) {
  // Simulate API latency
  await new Promise(resolve => setTimeout(resolve, 500))

  // Check for pre-built collisions first
  const prebuilt = getMockCollision(conceptA, conceptB)
  if (prebuilt) {
    return prebuilt
  }

  // Generate dynamic collision for any concept pair
  return generateDynamicCollision(conceptA, conceptB)
}

/**
 * Real collision service - uses Claude API
 * Uncomment and configure when ready
 */
export async function collideConcepts(conceptA, conceptB, apiKey) {
  const baseUrl = '/api/collide'

  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({ conceptA, conceptB })
  })

  if (!response.ok) {
    throw new Error('Collision failed')
  }

  return response.json()
}
