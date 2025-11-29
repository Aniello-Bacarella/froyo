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

function displayCounts(counts) {
  console.log("Your order summary:");
  for (let flavor in counts) {
    console.log(`${flavor}: ${counts[flavor]}`);
  }
}

function main() {
  const input = userInput();
  const flavorsArray = countFlavors(input);
  const flavorCount = countFlavors(flavorsArray);
  displayResullts(flavorCount);
}

main();
