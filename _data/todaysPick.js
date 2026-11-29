const bands = require("./bands.js")();

module.exports = () => {

  const today = new Date();

  const seed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();

  const random =
    Math.abs(
      Math.sin(seed) * 10000
    );

  const index =
    Math.floor(random) % bands.length;

  return bands[index];

};