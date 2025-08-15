const { MovieList } = require("../../FakeData");

module.exports = {
  Query: {
    movies: () => MovieList,
    movie: (_, args) => MovieList.find(movie => movie.name === args.name)
  }
};
