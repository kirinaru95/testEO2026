const button = document.getElementById('fetch-btn');
const image = document.getElementById('pokemon-image');
const nameText = document.getElementById('pokemon-name');

button.addEventListener('click', async () => {
    // Menghasilkan ID Pokemon acak antara 1 dan 898
    const randomId = Math.floor(Math.random() * 898) + 1;
    
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await response.json();
        
        image.src = data.sprites.front_default;
        nameText.textContent = data.name;
    } catch (error) {
        nameText.textContent = "Gagal memuat!";
    }
});