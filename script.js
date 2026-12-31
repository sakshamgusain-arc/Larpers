fetch("https://api.github.com/repos/sakshamgusai-arc/Larpers/commits/main")
.then(response =>{
    if(!response.ok){
        throw new Error("Unable to fetch commit");
    }
    return response.json();
})
.then(data =>{
    const commit = document.getElementById("commit");
    commit.textContent=data.sha.substring(0,7);
    commit.href=data.html_url;
})
.catch(()=>{
    document.getElementById("commit").textContent="Unavailable";
});
