import MovieCard from "../components/MovieCard";
import "../css/Home.css";
function Home() {
    const movies = [
        { id: 1, title: "The Matrix", release_date: "1999", url:"https://th.bing.com/th/id/OIP.7TrHbd7X7zqXPKAOf0krAQHaLH?w=186&h=279&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
        { id: 2, title: "Avatar", release_date: "2009",url: "https://th.bing.com/th/id/OIP.kJ3ehUj-frYhoVv2B6q4TwHaFj?w=213&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
        { id: 3, title: "Titanic", release_date: "1997",url:"https://th.bing.com/th/id/OIP.1ZnV5hn4cervaLMPTzH84gHaLz?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
    ];

    const handleSearch = () => {};
    return (  

        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search movies..." 
                
                />  
            </form>
            
            <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
        ))} 
            </div>
        </div>
    );
}
export default Home;