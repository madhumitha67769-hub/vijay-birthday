
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    background: #100609;
    color: #fff;
    font-family: Georgia, serif;
    text-align: center;
}

#welcome-screen {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: radial-gradient(circle, #641326, #100609 75%);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.welcome-content h1 {
    color: #ffb6c1;
    font-size: 42px;
    margin-bottom: 20px;
}

.welcome-content p {
    font-size: 20px;
    margin-bottom: 30px;
}

button, .main-button {
    background: #9e183b;
    color: white;
    border: 1px solid #ff9bad;
    padding: 14px 25px;
    border-radius: 30px;
    cursor: pointer;
    font-size: 16px;
    text-decoration: none;
    transition: 0.3s;
}

button:hover, .main-button:hover {
    background: #d12d59;
    transform: scale(1.05);
}

nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: #1a080e;
    padding: 18px 10px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
}

nav a {
    color: #ffc1ce;
    text-decoration: none;
    font-size: 16px;
}

nav a:hover {
    color: white;
}

section {
    padding: 85px 20px;
    min-height: 350px;
}

h1 {
    color: #ff9bad;
    margin-bottom: 20px;
    font-size: 34px;
}

h2 {
    color: #ffc1ce;
    margin-bottom: 18px;
}

p {
    line-height: 1.8;
    margin-bottom: 18px;
}

.hero {
    min-height: 85vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: linear-gradient(#100609d9, #100609e8),
                radial-gradient(circle, #781a38, #100609);
}

.hero h1 {
    font-size: 48px;
}

.hero h2 {
    margin-bottom: 25px;
}

.photo-grid {
    max-width: 1100px;
    margin: 35px auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
}

.photo-grid img {
    width: 100%;
    height: 330px;
    object-fit: cover;
    border: 3px solid #9e183b;
    border-radius: 15px;
    box-shadow: 0 0 20px #7b1837;
}

.letter-box {
    max-width: 750px;
    margin: 30px auto;
    padding: 35px;
    background: #240c15;
    border: 1px solid #9e183b;
    border-radius: 20px;
    box-shadow: 0 0 25px #4d1025;
    font-size: 18px;
    line-height: 2;
}

.memory-grid {
    max-width: 1000px;
    margin: 35px auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.memory-card {
    background: #280d18;
    border: 1px solid #a3294d;
    padding: 30px 18px;
    border-radius: 18px;
    cursor: pointer;
    transition: 0.3s;
}

.memory-card:hover {
    transform: translateY(-7px);
    box-shadow: 0 0 20px #a3294d;
}

.memory-message {
    display: none;
    margin-top: 20px;
    padding: 15px;
    background: #3a1020;
    border-radius: 12px;
}

.memory-message.show {
    display: block;
}

.memory-message h3 {
    color: #ffb6c1;
    margin-bottom: 12px;
}

.cake {
    font-size: 100px;
    margin: 25px;
}

#secret-message {
    display: none;
    max-width: 650px;
    margin: 30px auto;
    padding: 30px;
    background: #350e20;
    border: 2px solid #d12d59;
    border-radius: 20px;
    box-shadow: 0 0 25px #a3294d;
}

.floating-music {
    position: fixed;
    bottom: 15px;
    right: 15px;
    z-index: 200;
    background: #250b15;
    border: 1px solid #a3294d;
    border-radius: 12px;
    padding: 10px;
    box-shadow: 0 0 15px #7b1837;
}

footer {
    padding: 30px;
    background: #1a080e;
    color: #ffb6c1;
}

@media (max-width: 700px) {
    .welcome-content h1,
    .hero h1 {
        font-size: 30px;
    }

    .photo-grid,
    .memory-grid {
        grid-template-columns: 1fr;
    }

    .photo-grid img {
        height: 300px;
    }

    nav {
        gap: 12px;
    }

    nav a {
        font-size: 13px;
    }

    .letter-box {
        padding: 22px;
    }
}
