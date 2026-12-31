fetch("https://api.github.com/repos/sakshamgusain-arc/Larpers/commits?per_page=1")
    .then(response => {
 if (!response.ok) {
            throw new Error(response.status);
   }
               return response.json();
    })
    .then(data => {
        const commit = document.getElementById("commit");

        commit.textContent = data[0].sha.slice(0, 7);
        commit.href = data[0].html_url;
    })
    .catch(error => {
        console.error(error);
 document.getElementById("commit").textContent = "Unavailable";
    });