function setup() {
  createCanvas(600, 600);
  background(20, 30, 60);
  noLoop();
}

function draw() {
  background(20, 30, 60);
  noStroke();

  // Octopus head
  fill(150, 0, 200);
  ellipse(width / 2, height / 2, 200, 180);

  // Eyes
  fill(255);
  ellipse(width / 2 - 40, height / 2 - 20, 40, 40);
  ellipse(width / 2 + 40, height / 2 - 20, 40, 40);

  fill(0);
  ellipse(width / 2 - 40, height / 2 - 20, 20, 20);
  ellipse(width / 2 + 40, height / 2 - 20, 20, 20);

  // Tentacles
  stroke(150, 0, 200);
  strokeWeight(20);
  noFill();

  // 8 tentacles around
  drawTentacle(width / 2, height / 2 + 60, -200, 300);
  drawTentacle(width / 2, height / 2 + 60, 200, 300);
  drawTentacle(width / 2 - 40, height / 2 + 60, -250, 200);
  drawTentacle(width / 2 + 40, height / 2 + 60, 250, 200);
  drawTentacle(width / 2 - 80, height / 2 + 60, -200, 150);
  drawTentacle(width / 2 + 80, height / 2 + 60, 200, 150);
  drawTentacle(width / 2 - 20, height / 2 + 80, -100, 250);
  drawTentacle(width / 2 + 20, height / 2 + 80, 100, 250);
}

function drawTentacle(x, y, dx, dy) {
  bezier(x, y, x + dx / 2, y, x + dx / 2, y + dy, x + dx, y + dy);
}
