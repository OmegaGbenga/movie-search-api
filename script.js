let inputField =document.querySelector("input")
let submitBtn= document.querySelector("button")
let movieWrapper= document.querySelector(".movie-wrapper")

submitBtn.addEventListener("click", async (e)=>{
    e.preventDefault();

    let query = inputField.value
     const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=e652a0dc347c766ad2b04d3d0bffd5dd&query=${query}`)

    try {
        if(!response.ok){
            throw new Error("Cannot fetch resource")
        }
    } catch (error) {
        console.error(error)
    }

    let data= await response.json()
    console.log(data)

    let movies=data.results
    // console.log(movie)
    movieWrapper.innerHTML=''

    movies.forEach(movie => {
        movieWrapper.innerHTML += `
    
              <div class="movie-container">
               <div class="thumbnail">
                   <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="">
               </div>
                 <div class="movie-info">
                 <p class="move-title">${movie.title}</p>
                  <small class="year">${movie.release_date}</small>
                   <small class="rating">${movie.vote_average}</small>
                    <button class="like">&#10084;</button>
                </div>
        
            </div>
         `

        });
        
        
        let likeBtn= document.querySelectorAll(".like")
    
        likeBtn.forEach(like=>{
            like.addEventListener("click", ()=>{
                like.classList.toggle("active");

                if(like.classList.contains("active")){
                    let  likedMovie= like.closest(".movie-container")

                  let clone =  likedMovie.cloneNode(true)
         
                    favoritesContainer.append(clone)
                }else{
                
                }
            })
    
        })
        
    })


    