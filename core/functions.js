function add(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  }
  return undefined;
}

function sub(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }
  return undefined;
}

function mul(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a * b;
  }
  return undefined;
}

function div(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a / b;
  }
  return undefined;
}

export { add, sub, mul, div };
