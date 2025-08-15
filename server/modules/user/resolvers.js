const { UserList, MovieList } = require("../../FakeData");

module.exports = {
  Query: {
    users: () => {
      if (!UserList || UserList.length === 0) {
        return { message: "No users found" }; // UsersResultError
      }
      return { data: UserList }; // UsersResultSuccess
    },
    user: (_, args) => {
      return UserList.find(user => +user.id === +args.id);
    }
  },
  User: {
    favoriteMovies: () => {
      return MovieList.filter(movie => movie.isInTheaters && movie.year > 2008);
    }
  },
  Mutation: {
    createUser: (_, args) => {
      const user = {
        id: UserList.length + 1,
        ...args.input
      };
      UserList.push(user);
      return user;
    },
    updateUser: (_, args) => {
      const { id, input } = args;
      const user = UserList.find(user => user.id === +id);
      if (!user) {
        throw new Error("User not found");
      }
      Object.assign(user, input);
      return user;
    },
    deleteUser: (_, args) => {
      const { id } = args;
      const userIndex = UserList.findIndex(user => user.id === +id);
      if (userIndex === -1) {
        throw new Error("User not found");
      }
      const deletedUser = UserList[userIndex];
      UserList.splice(userIndex, 1);
      return deletedUser;
    }
  },
  UsersResult: {
    __resolveType(obj) {
      if (obj.data) {
        return "UsersResultSuccess";
      }
      if (obj.message) {
        return "UsersResultError";
      }
      return null;
    }
  }
};
