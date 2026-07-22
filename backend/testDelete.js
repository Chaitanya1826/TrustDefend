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

    // Get users list
    const usersRes = await fetch('http://localhost:5000/api/admin/users', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const users = await usersRes.json();
    
    // Find the one we just created
    const userToDelete = users.find(u => u.email === 'delete_test@example.com');
    
    if (!userToDelete) {
        console.log('User not found!');
        return;
    }

    const res = await fetch(`http://localhost:5000/api/admin/users/${userToDelete._id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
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
