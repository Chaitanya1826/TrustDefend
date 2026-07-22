async function test() {
  try {
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'chaitanya01826@gmail.com',
        password: 'Chaitu@2606'
      })
    });
    const loginData = await loginRes.json();
    const token = loginData.token;
    console.log('Logged in, got token');

    const res = await fetch('http://localhost:5000/api/admin/notifications/broadcast', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title: 'test',
        message: 'test message',
        targetGroup: 'all'
      })
    });
    
    if (!res.ok) {
      console.log('Error status:', res.status);
      console.log('Error body:', await res.text());
    } else {
      console.log('Success:', await res.json());
    }
  } catch (err) {
    console.error('Error:', err);
  }
}

test();
