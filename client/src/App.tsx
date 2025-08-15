import './App.css'
import { ApolloClient, InMemoryCache, ApolloProvider, useQuery } from '@apollo/client'
import UserList from './components/UserList'
import MovieList from './components/MovieList'


function App() {
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    uri: 'http://localhost:4000/graphql'
  })
  return (
    <ApolloProvider client={client}>
      <UserList />


      <MovieList />
    </ApolloProvider>
  )
}

export default App
