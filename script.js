* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #fff0f6, #eee5ff, #e4f1ff);
    color: #30264b;
}

/* Navigation */
header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 8%;
    background: rgba(255,255,255,0.75);
    position: sticky;
    top: 0;
    z-index: 10;
}

.logo {
    font-size: 28px;
    font-weight: bold;
    color: #8652c9;
    text-decoration: none;
}

.logo span {
    color: #ed72ad;
}

nav a {
    text-decoration: none;
    color: #49365f;
    margin-left: 20px;
    font-size: 14px;
}

nav a:hover {
    color: #d34e9b;
}

/* Home */
.hero {
    min-height: 85vh;
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 60px 8%;
    flex-wrap: wrap;
    gap: 30px;
}

.hero-content {
    max-width: 550px;
}

.tag {
    color: #a14fbd;
    letter-spacing: 2px;
    font-size: 13px;
    margin-bottom: 20px;
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 15px;
}

.hero h1 span,
.section h2 span {
    color: #a45acb;
}

.hero h2 {
    color: #d45b9e;
    margin-bottom: 20px;
}

.hero p {
    line-height: 1.8;
    margin-bottom: 25px;
}

.btn {
    display: inline-block;
    padding: 13px 25px;
    border-radius: 25px;
    background: linear-gradient(90deg, #b66cda, #ee83b5);
    color: white;
    text-decoration: none;
}

.btn:hover {
    opacity: 0.8;
}

/* Profile */
.profile-circle {
    width: 230px;
    height: 230px;
    border-radius: 50%;
    background: linear-gradient(135deg, #dca6ee, #f7a8c9, #a8c8f5);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 65px;
    font-weight: bold;
    color: white;
    border: 8px solid white;
    box-shadow: 0 10px 35px #c7a5dc;
}

/* Common sections */
.section {
    padding: 75px 8%;
    text-align: center;
}

.section h2 {
    font-size: 32px;
    margin-bottom: 35px;
}

.about-box {
    max-width: 800px;
    margin: auto;
    padding: 30px;
    background: rgba(255,255,255,0.75);
    border-radius: 18px;
    line-height: 1.9;
    box-shadow: 0 5px 20px #d8c9e7;
}

/* Cards */
.cards {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 22px;
}

.card {
    width: 220px;
    padding: 28px 20px;
    background: white;
    border-radius: 18px;
    box-shadow: 0 5px 20px #d8c9e7;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-8px);
    background: #fff1fa;
}

.card h3 {
    color: #a45acb;
    margin-bottom: 12px;
}

.card p {
    line-height: 1.6;
    margin-bottom: 10px;
}

.card small {
    color: #d45b9e;
}

/* Footer */
footer {
    text-align: center;
    padding: 25px;
    background: #e8dafa;
    color: #49365f;
}

/* Mobile responsive */
@media (max-width: 768px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
    }

    nav a {
        margin: 0;
    }

    .hero {
        text-align: center;
    }

    .hero h1 {
        font-size: 32px;
    }

    .profile-circle {
        width: 180px;
        height: 180px;
    }

    .card {
        width: 100%;
    }
}