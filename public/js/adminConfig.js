async function populateConfig() {
    try {
        const response = await fetch('/admin/config');
        if (response.ok) {
            const config = await response.json();
            document.getElementById('numberOfWheelSegments').value = config.numberOfWheelSegments;
        } else {
            document.getElementById('popup').textContent = 'Failed to fetch configuration.';
            document.getElementById('popup').classList.remove('hidden');
        }
    } catch (error) {
        document.getElementById('popup').textContent = 'Failed to fetch configuration.';
        document.getElementById('popup').classList.remove('hidden');
    }
}

populateConfig();

document.querySelector('form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const numberOfWheelSegments = parseInt(document.getElementById('numberOfWheelSegments').value, 10);


    try {
        const response = await fetch('/admin/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ numberOfWheelSegments })
        });

        if (response.ok) {
            document.getElementById('popup').textContent = 'Configuration updated successfully.';
            document.getElementById('popup').classList.remove('hidden');
        } else {
            document.getElementById('popup').textContent = 'Failed to update configuration.';
            document.getElementById('popup').classList.remove('hidden');
        }
    } catch (error) {
        document.getElementById('popup').textContent = 'Error connecting to the server.';
        document.getElementById('popup').classList.remove('hidden');
    }
});