/*
For this exercise, I tried using stochastic techiniques to create small animations to a graphic design. I decided to use this technique as I found the grainy quality to be very reminiscent of risograph or screen printing. I wanted to hence achieve a similar effect by playing with overlap, density, and fading. 

I used random distributions for the wavy lines, and a Gaussian distribution for the background for contrast. 

As for the circle, I found that a random distribution through -1 and 1 already had a natural bias towards the more central values around 0, causing an uneven spot in the centre. However, I wanted a more even grain, hence I applied a biased distribution away from the centre (closer to the value of 1) to calibrate it. 

For the square, I applied a random distribution to the base shape, but added a bottom left corner bias shadow over it to create an illusion of the tilt caused by the weight of the shadow. 

Finally, for the blue rectangle. I applied a bottom bias distribution to create a fade effect. 

Moving on, I could improve in making the sketch more dynamic, in which one distribution could transition into another.

Overall, I was very surprised at the effectiveness of stochastic techiniques to create visual texture and interest and I would definitely use this method for graphic design projects and many other things in the future. 
*/

function setup() {
  createCanvas(750, 750);
  frameRate(20);
  noFill();
}

function draw() {
  background(171, 227, 225);

  // background stars
  stroke(0);
  let standardDeviation = 400;
  for (let i = 0; i < 5000; i++) {
    let backDist = randomGaussian(0, standardDeviation);
    let b = createVector(backDist, random(-height, height));
    point(b.x + width / 2, b.y + height / 2);
  }

  // move origin to center for face and body
  push();
  translate(width / 2, height / 2);

  // face
  stroke(0);
  circle(0);

  // face details
  stroke(246, 157, 199);
  for (let i = 0; i < 5000; i++) {
    let cirDist = (max(random(0, 0.5), random(0, 0.5)) * width) / 4;
    let angle = random(0, TWO_PI);
    let c = createVector(cos(angle), sin(angle));
    c.mult(cirDist * 0.6);
    point(c.x, c.y);
  }

  // left ear
  for (let i = 0; i < 1500; i++) {
    let lineX = random(-75, -55);
    let lineY = max(random(-80, 40), random(-80, 40));
    point(lineX, lineY);
  }

  // right ear
  for (let i = 0; i < 1500; i++) {
    let lineX = random(55, 75);
    let lineY = max(random(-80, 40), random(-80, 40));
    point(lineX, lineY);
  }

  // ear definition
  stroke(0, 157, 0);
  for (let i = 0; i < 500; i++) {
    point(random(-85, -75), random(-10, 20));
    point(random(75, 85), random(-10, 20));
  }

  // mouth
  stroke(233, 73, 73);
  for (let i = 0; i < 2000; i++) {
    let sqX = random(-20, 20);
    let sqY = random(10, 40);
    push();
    rotate(-PI / 100);
    point(sqX, sqY);
    pop();
  }

  // eyes
  stroke(0);
  for (let i = 0; i < 500; i++) {
    let r = random(0, 12);
    let angle = random(0, TWO_PI);
    point(-30 + cos(angle) * r, 5 + sin(angle) * r);
    point(30 + cos(angle) * r, 5 + sin(angle) * r);
  }

  // body
  stroke(246, 157, 199);
  for (let i = 0; i < 10000; i++) {
    let rectX = random(-40, 40);
    let rectY = random(-70, 70) + 125;
    point(rectX, rectY);
  }

  // arms
  for (let i = 0; i < 2000; i++) {
    let rectWidth = random(35, 60);
    let rectHeight = random(-12, 60);

    let leftX = -30 - rectWidth + rectHeight * 0.5;
    let leftY = 40 + rectHeight;
    point(leftX, leftY);

    let rightX = 30 + rectWidth - rectHeight * 0.5;
    let rightY = 40 + rectHeight;
    point(rightX, rightY);
  }

  // legs
  for (let i = 0; i < 1500; i++) {
    let lineX = random(-40, -20);
    let lineY = max(random(-80, 40), random(-80, 40)) + 240;
    point(lineX, lineY);
  }

  for (let i = 0; i < 1500; i++) {
    let lineX = random(20, 40);
    let lineY = max(random(-80, 40), random(-80, 40)) + 240;
    point(lineX, lineY);
  }

  // land
  push();
  stroke(255, 213, 0);
  translate(0, 375);
  let amp = 15;
  for (let i = 0; i < 80000; i++) {
    let waveX = random(-500, 500);
    let waveY = cos((waveX / width) * PI * 6) * amp;
    waveY += random(-100, 100);
    point(waveX, waveY);
  }
  pop();
}
