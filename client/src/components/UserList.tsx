import { gql, useMutation, useQuery } from '@apollo/client'
import type { User } from '../types/user';

const GET_USERS = gql`
  query GetUsers {
    users {
      age
      id
      name
    }
  }
`;

const GET_MOVIES = gql`
  query GetMovies {
    movies {
      id
      name
      year
      isInTheaters
    }
  }
`;

const CREATE_USER = gql`
 mutation Mutation($input: UpdateUserInput!) {
  createUser(input: $input) {
    id
    name
    age
  }
}
`



const UserList = () => {
  const { data, loading, error } = useQuery(GET_USERS)

  const [addUser] = useMutation(CREATE_USER, {
    refetchQueries: [{ query: GET_USERS }]
  })

  const handleAddUser = async () => {
    const mockData: Partial<User> = {
      name: 'Added John Doe',
      age: 30
    }

    try {
      await addUser({
        variables: {
          input: mockData
        }
      })


    } catch (error) {

    }

  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>Error: {error.message}</p>
  }

  return (
    <div>
      <button onClick={handleAddUser}>Add User</button>

      <h1>User List</h1>
      {
        data?.users.map((user: User) => (
          <div key={user.id} style={{ border: '1px solid black' }}>
            <p>{user.name}</p>
            <p>{user.age}</p>
          </div>
        ))
      }
    </div>
  )
}

export default UserList