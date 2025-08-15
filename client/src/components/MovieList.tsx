import { gql, useQuery, useLazyQuery } from '@apollo/client'
import type { Movie } from '../types/movie';
import { useState } from 'react';

const GET_MOVIES = gql`
  query GetMovies {
    movies {
      id
      name
      year
    }
  }
`;

const GET_MOVIE_BY_NAME = gql`
query GetMovieByName($name: String!) {
  movie(name: $name) {
    id
    name
    year
  }
}
`



const MovieList = () => {
  const [searchMovieName, setSearchMovieName] = useState('')

  const { data, loading, error } = useQuery(GET_MOVIES)
  const [fetchMovie, { data: movieData, loading: movieLoading, error: movieError }] = useLazyQuery(GET_MOVIE_BY_NAME, {
    variables: {
      name: searchMovieName
    }
  })



  if (loading) {
    return <p>Loading...</p>
  }

  if (error || movieError) {
    return <p>Error: {error?.message || movieError?.message}</p>
  }

  return (
    <div>

      <h1>Movie List</h1>
      <input onChange={async (e) => {
        setSearchMovieName(e.target.value)
        await fetchMovie({
          variables: {
            name: e.target.value
          }
        })
      }} placeholder='Search movie name' style={{ marginBottom: 10 }} />
      {
        searchMovieName ? (
          movieData?.movie && (
            <div>
              <p>{movieData.movie.name}</p>
              <p>{movieData.movie.year}</p>
            </div>
          )
        ) : data?.movies.map((user: Movie) => (
          <div key={user.id} style={{ border: '1px solid black' }}>
            <p>{user.name}</p>
          </div>
        ))
      }




    </div>
  )
}

export default MovieList