/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * p5 Tweets Example
 */

// run one tweet at a time by uncommenting it
// comment it again before running the next one

// Fredrik Oloffson's Tweets

// --002
//i=0;function setup(){createCanvas(1200,900)}function draw(){for(j=0;j<99;)rect(i++%(1199-j++),int(i/99)%(999-j),i%12,j%16)}

// --0004
//s=900,i=j=0;function setup(){createCanvas(s,s);stroke(255,9);fill(9,3)}function draw(){quad(i++,j++,j,i,s-i,i-50,s-j,j);i=(i<<j%4)%1200;j=j%s}

// --0010
//i=0,k=450;function setup(){createCanvas(900,900);textSize(k)}function draw(){translate(k,k);fill(i%1*k/2,60);rotate(i+=+.01);text("<3",9,0)}

// --0015
//i=0,s=900;function setup(){createCanvas(s,s);stroke(255,25)}function draw(){fill(i++%89,0,0,127);rect(i%90*9,i%91*9,i*i%92,i*i%93)}

// --0016
//i=0,s=900,t=1200;function setup(){createCanvas(t,s);noStroke()}function draw(){fill(i++%256,25);quad(i%t,i/3%s,i/4%t,i%s,i/5%t,i/4%s,i/3%t,i/2%s)}

// --0017
//t=0;function setup(){createCanvas(900,900);background(0);stroke(255,4)}function draw(){translate(450,450);line(sin(t)*421,cos(t++)*400,t%9,t%9)}

// --0022
//j=0;function setup(){createCanvas(1024,768)}function draw(){translate(512,384);i=frameCount;while(i-->1){rect(j++%i,j%i,3,i/9%9);rotate(0.009)}}

// --try 
//i=0;function setup(){createCanvas(900,900)}function draw(){fill(i%255,100,200,50);ellipse(i%900,i*2%900,i%50);i++}

//--try2
//i=0;function setup(){createCanvas(900,900)}function draw(){for(j=0;j<5;j++){fill(i%255,100,200,50);ellipse(i%900,(i*j)%900,i%50);i++}}

//--try3 option 1
//i=0;function setup(){createCanvas(900,900)}function draw(){translate(450,450);rotate(i*0.01);for(j=0;j<5;j++){fill(i%255,100,200,50);ellipse((i+j*30)%900,(i*2+j*20)%900,i%50);i++}}

//--try4
//i=0;function setup(){createCanvas(900,900)}function draw(){translate(450,450);rotate(i*0.01);for(j=0;j<5;j++){fill(i%255,100,200,50);switch(j%3){case 0:ellipse((i+j*30)%900,(i*2+j*20)%900,i%50);break;case 1:rect((i+j*25)%900,(i*3+j*15)%900,i%40);break;case 2:triangle((i+j*20)%900,(i*2+j*30)%900,(i+j*25)%900,(i*3+j*10)%900,(i+j*15)%900,(i+j*35)%900)}}i++}

//--try5
//i=0;function setup(){createCanvas(900,900)}function draw(){translate(450,450);rotate(i*0.05);for(j=0;j<5;j++){fill(i%255,100,200,50);switch(j%3){case 0:ellipse((i+j*30)%900,(i*2+j*20)%900,i%50);break;case 1:rect((i+j*25)%900,(i*3+j*15)%900,i%40);break;case 2:triangle((i+j*20)%900,(i*2+j*30)%900,(i+j*25)%900,(i*3+j*10)%900,(i+j*15)%900,(i+j*35)%900)}}i++}

//--try6
//i=0;function setup(){createCanvas(900,900)}function draw(){background(i%255,50,150,20);translate(450,450);rotate(i*0.01);for(j=0;j<5;j++){fill(i%255,100,200,50);ellipse((i+j*30)%900,(i*2+j*20)%900,i%50);i++}}

//--try7
//i=0,s=900,t=1200;function setup(){createCanvas(t,s);noStroke()}function draw(){background(i%100,0,0,0);translate(t/2,s/2);rotate(i*0.02);fill(i%300,50,200,30);quad(i%t,i/3%s,i/4%t,i%s,i/5%t,i/4%s,i/3%t,i/2%s);i++}

//--try8
//s=900,i=j=0;function setup(){createCanvas(s,s);stroke(255,10);fill(100,5)}function draw(){ellipse(i++,j++,j*2,i,s-i,i-30,s-j,j*2);i=(i<<j%3)%1200;j=j%s}

//--try9
//s=900,i=j=0;function setup(){createCanvas(s,s);noStroke();fill(0,5)}function draw(){ellipse(i++,j++,i%50,j%50);i=(i<<j%3)%1200;j=j%s}

//--try10
//s=900,i=j=0;function setup(){createCanvas(s,s);noStroke()}function draw(){fill(i%255,j%255,(i*j)%255,50);ellipse(i++,j++,j*2,i%100,j%100);i=(i<<j%3)%1200;j=j%s}

//--try11
//s=900,i=j=0;function setup(){createCanvas(s,s);noStroke()}function draw(){fill(i%255,j%255,(i*j)%255,50);ellipse(i++,j++,j*2,i%20,j%20);i=(i<<j%3)%1200;j=j%s}

//--try12
s=900,i=j=0;function setup(){createCanvas(s,s);noStroke()}function draw(){fill(i%255,j%255,(i*j)%155,50);ellipse(i++,j++,j*2,i%15,j%15);i=(i<<j%4)%1200;j=j%s}

//--try13
//s=900,i=j=0;function setup(){createCanvas(s,s);noStroke();fill(1,10)}function draw(){ellipse(i++,j++,(j*2)%50,(i*3)%30);i=(i<<j%4)%1200;j=j%s}

//--try14
//s=900,i=j=0;function setup(){createCanvas(s,s);noStroke();fill(1,100)}function draw(){ellipse((i*3+j*7)%s,(j*5+i*2)%s,(i%40)+5,(j%30)+5);i=(i<<j%4)%1200;j=j%s;i++}

//--try15
//i=0;function setup(){createCanvas(900,900)}function draw(){translate(450,450);rotate(i*0.02);for(j=0;j<8;j++){fill((i*j)%255,100,(i*2+j*50)%255,50);ellipse((i+j*25)%900,(i*2+j*30)%900,(i%30)+10,(i%20)+10);i++}}

// option 1 iteration
//i=0;function setup(){createCanvas(900,900)}function draw(){translate(5,5);rotate(i*1);for(j=0;j<5;j++){fill(i%10,10);ellipse((i+j*50)%100,(i*2+j*20)%900,i%50);i++}}

// --try16
//i=0;function setup(){createCanvas(900)}function draw(){translate(450,450);rotate(i*.01);for(j=0;j<5;j++){fill(i%255,100,200,50);ellipse((i+j*30)%900,(i*2+j*20)%900,i%40);i++}}

//--try17
i=0;function setup(){createCanvas(1200,900)}function draw(){translate(600,450);rotate(i*2);for(j=0;j<99;)ellipse((i*2)%(1199-j++),(i*3/99|0)%(999-j),i%20,j%20);i++}
