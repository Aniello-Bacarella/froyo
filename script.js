function userInput() {
  return prompt("Please enter your flavor, seprated by commas:");
}

function parseInput(input) {
  return input.split(",").map((flavor) => flavor.trim().toLowerCase());
}
