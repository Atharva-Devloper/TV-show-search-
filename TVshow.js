const show = document.querySelector('#TVS');
const resultsContainer = document.querySelector('#resultsContainer');
show.addEventListener('submit',async function (e) {
    e.preventDefault();
    const searchTerm = show.elements.query.value;
    const config = {params :{q :searchTerm}}
    const res = await axios.get('http://api.tvmaze.com/search/shows', config);
    img(res.data);
    show.elements.query.value = '';
    

})
const img = (shows)=>{
    resultsContainer.innerHTML = '';
    for(let result of shows){
        if(result.show.image){
            const img =document.createElement('img');
            img.src = result.show.image.medium;
            resultsContainer.append(img);
        }
    }
}