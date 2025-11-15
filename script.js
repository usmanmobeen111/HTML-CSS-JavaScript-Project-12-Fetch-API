const jokeText = document.getElementById("joke");
const btn = document.getElementById("jokeBtn");

async function getJoke() {
    jokeText.textContent = "Loading... 🤖";

    try {
        const res = await fetch("https://icanhazdadjoke.com/", {
            headers: { Accept: "application/json" }
        });

        const data = await res.json();
        jokeText.textContent = data.joke;
    } catch (error) {
        jokeText.textContent = "Oops! Failed to fetch a joke.";
    }
}

btn.addEventListener("click", getJoke);
