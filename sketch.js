// Project Title Shooting Demo
// Your Name

// player position variables
let pX = 50;
let pY = 200;
let enemyX = 550
let enemyY = 150
let enemyX1 = 550
let enemyY1 = 300
let enemyX2 = 530
let enemyY2 = 50
let score = 0
let Ray;
let zombie;
let health = 170
let gameOn = true
let map
let logo
let GO
// projectile positions
function preload() {
Ray= loadImage('img/raygun.jpg');
zombie= loadImage('img/zombie.jpg');
map= loadImage('img/map.jpg');
logo= loadImage('img/Zlogo.jpg');
GO= loadImage('img/gameOver.jpg');
}
let projectileXs = [];
let projectileYs = [];
function setup()
{
    noCursor()
    createCanvas(600, 400);
    background(240);
    rectMode(CENTER)
}

function draw()
{
    background(500);
    noStroke()
    if(gameOn === true){
    fill('black')
    image(map,0,0,600,400)
    image(logo,0,0,150,50)
    image(zombie,enemyX,enemyY,60,40)
    image(zombie,enemyX1,enemyY1,60,40)
    image(zombie,enemyX2,enemyY2,60,40)
    movePlayer();

enemyX -=10
enemyX1 -=10
enemyX2 -= 10
if(enemyX < 0){
    enemyX = 600
    enemyY= random(0,400)
}
if(enemyX2 < 0){
    enemyX2 = 600
    enemyY2= random(0,400)
}
if(enemyX1 < 0){
    enemyX1 = 600
       enemyY1= random(0,400)
}
//if(enemyX1 < 10){
    
    //health -=20
//}
//if(enemyX < 10){
    
    //health -=20
//}
if(enemyX > pX -35&& enemyX < pX + 35 && enemyY > pY -35 && enemyY < pY + 35){
    health -=20
    background('red')
}
if(enemyX2 > pX -35&& enemyX2 < pX + 35 && enemyY2 > pY -35 && enemyY2 < pY + 35){
    health -=20
    background('red')
}
if(enemyX1 > pX -35&& enemyX1 < pX + 35 && enemyY1 > pY -35 && enemyY1 < pY + 35){
    health -=20
    background('red')
}
rectMode(CORNER)
fill('red')
rect(380,20,170,20)
fill('green')
    rect(380,20,health,20)

    drawPlayer(pX,pY); 
    noFill()
stroke('red')
    ellipse(mouseX, mouseY, 25, 25)
    line(mouseX - 12, mouseY - 12, mouseX - 2, mouseY - 2)
    line(mouseX + 12, mouseY + 12, mouseX + 2, mouseY + 2)
    line(mouseX - 12, mouseY + 12, mouseX - 2, mouseY + 2)
    line(mouseX + 12, mouseY - 12, mouseX + 2, mouseY - 2)
    stroke(0)
 drawProjectiles();
 textSize(40)
 fill('white')
 text(score,550,30)
 if (health < 0) {
      gameOn = false
      isAlive = false

    }
    
}
else {
image(GO,0,0,600,400)
fill('white')

    
    fill('white')
    textSize(50)
    text('You Lost', 200, 200)
    textSize(25)
    text('R', 200, 300)
    text('to', 250, 300)
    text('reset', 300, 300)
  }
if (keyCode === 82 & keyIsPressed) {

    
    gameOn = true
    
    health = 170
    score = 0
  }
  
}

function drawPlayer(x, y)
{
    //fill('green');
    
    image(Ray,x-40,y-20,70,70)
   
}

function movePlayer()
{
    if (keyIsDown(87))
    { // w key
        pY -= 5;
    }
    if (keyIsDown(83))
    { // s key
        pY += 5;
    }
}

function keyPressed()
{
    print(keyCode);
}

//update and draw projectiles
function drawProjectiles()
{
    fill('lime');
for(let i = 0; i< projectileXs.length;i +=1){
    ellipse(projectileXs[i],projectileYs[i],20,20)
    projectileXs[i]+= 20
    //delete if the projectile is off screen
    if(projectileXs[i]>600){
        projectileXs.splice(i,i)
        projectileYs.splice(i,i)
    }
    if(abs(projectileXs[i] - enemyX) < 30){
        if(abs(projectileYs[i] - enemyY) <30){
            projectileXs.splice(i,i)
            projectileYs.splice(i,i)
            
            enemyX = 600
            enemyY = random(0,400)
            score +=1
        }
    }
    if(abs(projectileXs[i] - enemyX1) < 30){
        if(abs(projectileYs[i] - enemyY1) <30){
            projectileXs.splice(i,i)
            projectileYs.splice(i,i)
           
            enemyX1 =600
            enemyY1 = random(0,400)
            score +=1
        }
    }
        if(abs(projectileXs[i] - enemyX2) < 30){
        if(abs(projectileYs[i] - enemyY2) <30){
            projectileXs.splice(i,i)
            projectileYs.splice(i,i)
            
            enemyX2 =600
            enemyY2 = random(0,400)
            score +=1
        }
    }
}

} 
function mouseReleased(){
    projectileXs.push(pX+15);
    projectileYs.push(pY);
    print(projectileXs);
    print(projectileYs);

}
    