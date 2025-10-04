document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent form from submitting

        const login = document.getElementById('_Login').value;
        const password = document.getElementById('_Password').value;

        // Example: Hardcoded credentials
        const correctLogin1 = 'admin';
        const correctLogin2 = 'Tural';
        const correctLogin3 = 'Leman';
        const correctLogin4 = 'Aliko';
        const correctLogin5 = 'MuradSenior';
        const correctLogin6 = 'MuradJunior';
        const correctLogin7 = 'Gunes';
        const correctPassword = '123456';

        const res = document.getElementById('result');

        if (login === correctLogin1 && password === correctPassword) {
            res.innerText = 'Login successful!';
        } else if (login === correctLogin2 && password === correctPassword) {
            res.innerText = 'Login successful!';
        }
        else if (login === correctLogin3 && password === correctPassword) {
            res.innerText = 'Login successful!';
        }
        else if (login === correctLogin4 && password === correctPassword) {
            res.innerText = 'Login successful!';
        }
        else if (login === correctLogin5 && password === correctPassword) {
            res.innerText = 'Login successful!';
        }
        else if (login === correctLogin6 && password === correctPassword) {
            res.innerText = 'Login successful!';
        }
        else if (login === correctLogin7 && password === correctPassword) {
            res.innerText = 'Login successful!';
        }
        else {
            res.innerText = 'Incorrect login or password.';
        }
    });
});