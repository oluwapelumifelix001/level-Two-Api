
function getS() {
    const url = "https://jsonplaceholder.typicode.com/users"
    fetch(url)
        .then((response) =>  response.json())
        .then((newResponse) => {
            console.log(newResponse);

            const display = document.getElementById("display");
            display.innerHTML = ""; // clear before adding new content

            newResponse.map((user, i) => {
                display.innerHTML += `<p>${i + 1}. ${user.login}</p>`;
            });
        })
        .catch((err) => {
            console.log("Error:", err);
        });
}
