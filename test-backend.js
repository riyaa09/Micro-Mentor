// Test script to check backend data
// Run this in browser console at http://localhost:3001

// Test internships API
fetch('/api/internships')
  .then(res => res.json())
  .then(data => console.log('Internships:', data))
  .catch(err => console.error('Error:', err));

// Test profile API (replace 'test-user' with actual userId)
fetch('/api/profile?userId=test-user')
  .then(res => res.json())
  .then(data => console.log('Profile:', data))
  .catch(err => console.error('Error:', err));

// Test assessment API
fetch('/api/assessment?userId=test-user')
  .then(res => res.json())
  .then(data => console.log('Assessment:', data))
  .catch(err => console.error('Error:', err));

// Test projects API
fetch('/api/projects?userId=test-user')
  .then(res => res.json())
  .then(data => console.log('Projects:', data))
  .catch(err => console.error('Error:', err));

// Save test data
const testUserId = 'test-user-' + Date.now();
idkddiodooowoo
// Save profile
fetch('/api/profile', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    userId: testUserId,
    name: 'Test User',
    classLevel: '10',
    interests: ['Technology', 'Science'],
    languages: ['English', 'Hindi'],
    background: 'urban',
    academics: 'Good'
  })
})
.then(res => res.json())
.then(data => {
  console.log('Saved profile:', data);

  // Then fetch it back
  return fetch(`/api/profile?userId=${testUserId}`);
})
.then(res => res.json())
.then(data => console.log('Fetched profile:', data))
.catch(err => console.error('Error:', err));