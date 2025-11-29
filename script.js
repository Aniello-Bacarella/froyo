function userInput() {
  return prompt("Please enter your flavor, seprated by commas:");
}

function parseInput(input) {
  return input.split(",").map((flavor) => flavor.trim().toLowerCase());
}

function countFlavors(flavorsArray) {
  const flavorCount = {};

  for (let flavor of flavorsArray) {
    if (flavorCount[flavor]) {
      flavorCount[flavor] += 1;
    } else {
      flavorCount[flavor] = 1;
    }
  }

  return flavorCount;
}
