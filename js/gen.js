function* generate() {
  for(let i = 0; i < 10; i++) {
    yield i;
  }
}

let gen = generate()

for(let m of gen) {
  console.log(m);
}


// function* show() {
//   console.log('step1');
//   yield;
//   console.log('step2');
//   yield;
//   console.log('step3');
//   yield;
// }

// let s = show();
// s.next();
// s.next();
// s.next();







