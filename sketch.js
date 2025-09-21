function setup() {
  createCanvas(400, 400);
  background(250, 245, 220); // light cream background
  noStroke();

  // Body
  fill(220); // light gray
  rect(100, 150, 200, 120, 60);

  // Spots
  fill(80);
  ellipse(160, 180, 50, 30);
  ellipse(200, 230, 80, 40);
  ellipse(240, 180, 40, 25);

  // Tail
  fill(80);
  ellipse(95, 190, 20, 40);

  // Head
  fill(220);
  rect(280, 160, 80, 80, 20);

  // Muzzle
  fill(250, 180, 170);
  rect(280, 200, 80, 40, 10);

  // Nostrils
  fill(100);
  ellipse(300, 220, 6, 6);
  ellipse(340, 220, 6, 6);

  // Eyes
  fill(0);
  ellipse(300, 190, 6, 6);
  ellipse(340, 190, 6, 6);

  // Horns
  fill(80);
  ellipse(290, 150, 20, 40);
  ellipse(350, 150, 20, 40);

  // Legs
  fill(220);
  rect(120, 250, 20, 60);
  rect(160, 250, 20, 60);
  rect(220, 250, 20, 60);
  rect(260, 250, 20, 60);

  // Hooves
  fill(80);
  triangle(120, 310, 140, 310, 130, 330);
  triangle(160, 310, 180, 310, 170, 330);
  triangle(220, 310, 240, 310, 230, 330);
  triangle(260, 310, 280, 310, 270, 330);

  // Udder
  fill(250, 150, 170);
  ellipse(160, 270, 30, 30);
}
