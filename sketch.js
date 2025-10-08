let x, y, d, r, g, b, xDir, yDir, speed, colorAdj;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = width/2;
  y = height/2;
  d = random(70,100);
  xDir = random(-1,1);
  yDir = random(-1,1);

  r = 242;
  g = 190;
  b = 60;

  speed = 10;

}

function draw() {
  background(90,106,60,30);

  r = random(10,255);
  g = 145;
  b = 80;
fill(r,g,b);
noStroke();
circle(x,y,d);

//keep the ball inside the frame
if ((x > width)||(x < 0)){
  xDir =-xDir;
}
if((y > height)||(y < 0)){
  yDir =-yDir;
}
x += xDir*speed;
y += yDir*speed;

}
