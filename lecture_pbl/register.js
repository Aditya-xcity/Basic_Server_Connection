document.getElementById('registerForm').addEventListener('submit', async(e) => {
    e.preventDefault();

    try{
        const response = await fetch('http://localhost:8080/api/v1/auth/register',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify({username, email, password})
        });

        const data = await response.json();

        if(response.ok){
            const messageElement = document.getElementById('message');
            messageElement.className = 'success';
            messageElement.textContent = 'Registration successful!';
        } else {
            const messageElement = document.getElementById('message');
            messageElement.className = 'error';
            messageElement.textContent = data.message || 'Registration failed.';
        }
    } catch(error) {
        console.error('Error during registration:', error);
        const messageElement = document.getElementById('message');
        messageElement.className = 'error';
        messageElement.textContent = 'An error occurred during registration.';
    }
});
